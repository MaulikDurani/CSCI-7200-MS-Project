#!/usr/bin/env node
/*
 * instrument.js -- source-to-source rewrite that makes a script's data flow visible to taint_runtime.js.
 *
 * Every operation that can move a value is routed through the runtime object `$$t`:
 *     a + b          -> $$t.b("+", a, b)           arithmetic, string concat, comparison, in, instanceof
 *     o.p            -> $$t.get(o, "p")            property read   (labels of a labelled object reach what is read from it)
 *     o.p = v        -> $$t.set(o, "p", v)         property write  (sinks such as img.src = ... are seen here)
 *     f(x)           -> $$t.call(f, void 0, [x])   call            (native callee: arguments unboxed, result labelled)
 *     o.m(x)         -> $$t.mc(o, "m", [x])        method call
 *     new C(x)       -> $$t.nw(C, [x])
 *     `a${x}`        -> $$t.tpl(["a",""], [x])
 *     await x        -> await $$t.aw(x)
 *     if (t) {..}    -> if (tcb(t)) {..}           the labels of the test reach what the branch assigns/pushes (known implicit
 *                                                  patterns only: the runtime keeps just font-probe and feature-test labels)
 * Direct eval, optional chains, update expressions (x++), destructuring and loops' heads are left as they are.
 *
 * Library:   const {instrument} = require('./instrument');  instrument(code, {kind:'script'|'module'|'inline'})
 *            -> {code} or {error}
 * Worker:    node instrument.js --serve      reads JSON lines {id, code, kind} on stdin, writes {id, code|error} on stdout
 * File:      node instrument.js in.js out.js
 */
'use strict';
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const t = require('@babel/types');
const generate = require('@babel/generator').default;

// The shim is the first statement of every instrumented script. In a context where the runtime is absent (a Worker; the
// init script does not run there) $$t becomes a pass-through with the original semantics, so the page still works.
const SHIM = `if(typeof $$t==="undefined"){var __g=typeof self!=="undefined"?self:globalThis;Object.defineProperty(__g,"$$t",{value:{
b:function(o,l,r){switch(o){case"+":return l+r;case"-":return l-r;case"*":return l*r;case"/":return l/r;case"%":return l%r;case"**":return l**r;
case"==":return l==r;case"!=":return l!=r;case"===":return l===r;case"!==":return l!==r;case"<":return l<r;case">":return l>r;case"<=":return l<=r;
case">=":return l>=r;case"&":return l&r;case"|":return l|r;case"^":return l^r;case"<<":return l<<r;case">>":return l>>r;case">>>":return l>>>r;
case"in":return l in r;case"instanceof":return l instanceof r}},
un:function(o,v){return o==="-"?-v:o==="+"?+v:~v},ty:function(v){return typeof v},
tym:function(o,k){return typeof o[k]},get:function(o,k){return o[k]},set:function(o,k,v){return o[k]=v},
call:function(f,th,a){return f.apply(th,a)},mc:function(o,k,a){return o[k].apply(o,a)},nw:function(C,a){return Reflect.construct(C,a)},
tpl:function(q,e){var s=q[0];for(var i=0;i<e.length;i++)s+=\`\${e[i]}\`+q[i+1];return s},aw:function(x){return x},u:function(x){return x},
tr:function(x){return !!x},tc:function(x){return !!x},tcb:function(x){return !!x},p0:function(){},C:null,lb:function(v){return v},ev:function(){},
nn:function(x){return x==null}},configurable:true})}`;

const COMPARE = new Set(['==', '!=', '===', '!==', '<', '>', '<=', '>=', 'in', 'instanceof']);
const PUSHERS = new Set(['push', 'unshift', 'add', 'set', 'concat', 'append']);
const GEN = Symbol('generated');

function rt(name, args) {            // $$t.<name>(...args), marked so the traversal never rewrites it again
  const callee = t.memberExpression(t.identifier('$$t'), t.identifier(name));
  callee[GEN] = true;
  const c = t.callExpression(callee, args);
  c[GEN] = true;
  return c;
}
const key = (n) => (n.computed ? n.property : t.stringLiteral(n.property.name));
const isGen = (n) => n && n[GEN];

function instrument(code, opts) {
  opts = opts || {};
  let ast;
  try {
    ast = parser.parse(code, {
      sourceType: opts.kind === 'module' ? 'module' : 'unambiguous',
      allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true, allowSuperOutsideMethod: true,
      allowNewTargetOutsideFunction: true, allowUndeclaredExports: true, errorRecovery: false,
      plugins: ['importAssertions'],
    });
  } catch (e) {
    // some pages ship HTML-comment-wrapped or "var x = {...}" JSON-with-trailing-junk code; sloppy scripts only
    return { error: 'parse: ' + String(e.message).slice(0, 160) };
  }

  const stats = { get: 0, set: 0, call: 0, mc: 0, nw: 0, bin: 0, tpl: 0, cond: 0, aw: 0, evalCalls: 0 };
  // enclosing if-statement condition temps, innermost last, so assignments in a branch can be given the condition's labels
  const condStack = [];

  const tmp = (path) => {
    const id = path.scope.generateUidIdentifier('t');
    path.scope.push({ id });
    return id;
  };
  const inParamsOrField = (path) => !!path.findParent((p) =>
    p.listKey === 'params' || p.isClassProperty() || p.isClassPrivateProperty() || p.isStaticBlock());
  const isPlainTarget = (path) => {      // is this member expression written to / deleted / updated rather than read?
    const p = path.parentPath, k = path.key;
    if (p.isAssignmentExpression() && k === 'left') return true;
    if (p.isUpdateExpression()) return true;
    if (p.isUnaryExpression({ operator: 'delete' })) return true;
    if (p.isForXStatement() && k === 'left') return true;
    if ((p.isArrayPattern() || p.isObjectProperty() && p.parentPath.isObjectPattern() && k === 'value' || p.isRestElement()) && k !== 'key') return true;
    if (p.isTaggedTemplateExpression() && k === 'tag') return true;
    if (p.isAssignmentPattern() && k === 'left') return true;
    return false;
  };
  // if-branches: wrap the values a branch stores with the condition labels (only the probe-class labels survive in the runtime)
  const wrapStored = (expr) => {
    let out = expr;
    for (let i = condStack.length - 1; i >= 0; i--) out = rt('lb', [out, condStack[i]]);
    return out;
  };

  const visitor = {
    BinaryExpression: { exit(path) {
      const n = path.node;
      if (isGen(n) || n.left.type === 'PrivateName') return;
      stats.bin++;
      path.replaceWith(rt('b', [t.stringLiteral(n.operator), n.left, n.right])); path.skip();
    } },

    LogicalExpression: { exit(path) {
      const n = path.node;
      if (isGen(n) || inParamsOrField(path)) return;
      const id = tmp(path);
      let r;
      if (n.operator === '&&') r = t.conditionalExpression(rt('tr', [id]), n.right, id);
      else if (n.operator === '||') r = t.conditionalExpression(rt('tr', [id]), id, n.right);
      else r = t.conditionalExpression(rt('nn', [id]), n.right, id);
      const seq = t.sequenceExpression([t.assignmentExpression('=', id, n.left), r]);
      seq[GEN] = true;
      path.replaceWith(seq); path.skip();
    } },

    ConditionalExpression: { exit(path) {
      const n = path.node;
      if (isGen(n) || inParamsOrField(path)) return;
      stats.cond++;
      const b = tmp(path), cl = tmp(path);
      const seq = t.sequenceExpression([
        t.assignmentExpression('=', b, rt('tcb', [t.sequenceExpression([rt('p0', []), n.test])])),
        t.assignmentExpression('=', cl, t.memberExpression(t.identifier('$$t'), t.identifier('C'))),
        t.conditionalExpression(b, rt('lb', [n.consequent, cl]), rt('lb', [n.alternate, cl])),
      ]);
      seq[GEN] = true;
      path.replaceWith(seq); path.skip();
    } },

    UnaryExpression: { exit(path) {
      const n = path.node;
      if (isGen(n)) return;
      if (n.operator === '!') { path.replaceWith(t.unaryExpression('!', rt('tr', [n.argument]))); path.node[GEN] = true; path.skip(); return; }
      if (n.operator === '-' || n.operator === '+' || n.operator === '~') {
        path.replaceWith(rt('un', [t.stringLiteral(n.operator), n.argument])); path.skip(); return;
      }
      if (n.operator === 'typeof') {
        const a = n.argument;
        if (t.isIdentifier(a)) {
          if (!path.scope.hasBinding(a.name)) return;          // typeof undeclared must not throw
          path.replaceWith(rt('ty', [a])); path.skip();
        } else if (t.isMemberExpression(a) && !t.isSuper(a.object) && !t.isPrivateName(a.property) && !isGen(a)) {
          path.replaceWith(rt('tym', [a.object, key(a)])); path.skip();
        } else if (!t.isMemberExpression(a)) {
          path.replaceWith(rt('ty', [a])); path.skip();
        }
      }
    } },

    MemberExpression: { exit(path) {
      const n = path.node;
      if (isGen(n) || t.isSuper(n.object) || t.isPrivateName(n.property)) return;
      if (isPlainTarget(path)) return;
      if (path.key === 'argument' && path.parentPath.isUnaryExpression({ operator: 'typeof' })) return;   // typeof a.b: the typeof visitor builds $$t.tym(a, "b") (v1 rewrote the member first, so tym never ran)
      if (path.parentPath.isOptionalMemberExpression() || path.parentPath.isOptionalCallExpression() && path.key === 'callee') return;
      if (path.parentPath.isCallExpression() && path.key === 'callee') return;   // handled by CallExpression
      stats.get++;
      path.replaceWith(rt('get', [n.object, key(n)])); path.skip();
    } },

    AssignmentExpression: { exit(path) {
      const n = path.node;
      if (isGen(n)) return;
      const L = n.left, op = n.operator;
      const logical = op === '&&=' || op === '||=' || op === '??=';
      if (t.isMemberExpression(L) && !t.isSuper(L.object) && !t.isPrivateName(L.property)) {
        if (logical) return;
        stats.set++;
        if (op === '=') { path.replaceWith(rt('set', [L.object, key(L), wrapStored(n.right)])); path.skip(); return; }
        const o = tmp(path), k = tmp(path);
        const bop = op.slice(0, -1);
        const seq = t.sequenceExpression([
          t.assignmentExpression('=', o, L.object), t.assignmentExpression('=', k, key(L)),
          rt('set', [o, k, rt('b', [t.stringLiteral(bop), rt('get', [o, k]), n.right])]),
        ]);
        seq[GEN] = true;
        path.replaceWith(seq); path.skip(); return;
      }
      if (t.isIdentifier(L)) {
        if (op === '=' && L.name === 'location' && !path.scope.hasBinding('location')) {
          stats.set++;
          path.replaceWith(rt('set', [t.identifier('window'), t.stringLiteral('location'), n.right])); path.skip(); return;
        }
        if (op === '=') { if (condStack.length) { n.right = wrapStored(n.right); } return; }
        if (logical) return;
        n.operator = '=';
        n.right = rt('b', [t.stringLiteral(op.slice(0, -1)), t.identifier(L.name), n.right]);
        if (condStack.length) n.right = wrapStored(n.right);
      }
    } },

    VariableDeclarator: { exit(path) {
      if (condStack.length && path.node.init && t.isIdentifier(path.node.id)) path.node.init = wrapStored(path.node.init);
    } },

    ReturnStatement: { exit(path) {
      if (condStack.length && path.node.argument) path.node.argument = wrapStored(path.node.argument);
    } },

    CallExpression: { exit(path) {
      const n = path.node;
      if (isGen(n)) return;
      const c = n.callee;
      if (t.isSuper(c) || t.isImport(c)) return;
      if (t.isIdentifier(c, { name: 'eval' }) && !path.scope.hasBinding('eval')) {   // direct eval keeps its scope; just count it
        stats.evalCalls++;
        path.replaceWith(t.sequenceExpression([rt('ev', []), n])); path.skip(); return;
      }
      if (t.isMemberExpression(c) && !t.isSuper(c.object) && !t.isPrivateName(c.property)) {
        stats.mc++;
        let args = n.arguments;
        if (PUSHERS.has(!c.computed && c.property.name) && condStack.length) args = args.map((a) => (t.isSpreadElement(a) ? a : wrapStored(a)));
        path.replaceWith(rt('mc', [c.object, key(c), t.arrayExpression(args)])); path.skip(); return;
      }
      if (t.isPrivateName(c.property)) return;
      stats.call++;
      path.replaceWith(rt('call', [c, t.unaryExpression('void', t.numericLiteral(0)), t.arrayExpression(n.arguments)])); path.skip();
    } },

    NewExpression: { exit(path) {
      const n = path.node;
      if (isGen(n) || t.isSuper(n.callee)) return;
      stats.nw++;
      path.replaceWith(rt('nw', [n.callee, t.arrayExpression(n.arguments)])); path.skip();
    } },

    TemplateLiteral: { exit(path) {
      const n = path.node;
      if (isGen(n) || !n.expressions.length || path.parentPath.isTaggedTemplateExpression()) return;
      stats.tpl++;
      path.replaceWith(rt('tpl', [t.arrayExpression(n.quasis.map((q) => t.stringLiteral(q.value.cooked == null ? q.value.raw : q.value.cooked))),
        t.arrayExpression(n.expressions)])); path.skip();
    } },

    AwaitExpression: { exit(path) {
      const n = path.node;
      if (isGen(n)) return;
      stats.aw++;
      n.argument = rt('aw', [n.argument]);
      n[GEN] = true;
    } },

    SwitchStatement: { exit(path) {
      const n = path.node;
      n.discriminant = rt('u', [n.discriminant]);
      n.cases.forEach((c) => { if (c.test) c.test = rt('u', [c.test]); });
    } },

    IfStatement: {
      enter(path) {
        if (isGen(path.node)) return;
        const cl = tmp(path);
        path.node._cl = cl;
        condStack.push(cl);            // active for the whole statement, including a nested else branch
      },
      exit(path) {
        const n = path.node;
        if (!n._cl) return;
        condStack.pop();
        // tcb returns the truthiness and leaves the test's labels in $$t.C; copy them into this statement's temp right away
        const b = tmp(path);
        const seq = t.sequenceExpression([
          t.assignmentExpression('=', b, rt('tcb', [t.sequenceExpression([rt('p0', []), n.test])])),
          t.assignmentExpression('=', n._cl, t.memberExpression(t.identifier('$$t'), t.identifier('C'))),
          b,
        ]);
        seq[GEN] = true;
        n.test = seq;
        n._cl = null;
      },
    },

    // loops: the tests only need their truthiness (a boxed "" or 0 is an object and would always be true)
    WhileStatement: { exit(path) { path.node.test = rt('tr', [path.node.test]); } },
    DoWhileStatement: { exit(path) { path.node.test = rt('tr', [path.node.test]); } },
    ForStatement: { exit(path) { if (path.node.test) path.node.test = rt('tr', [path.node.test]); } },
  };

  try {
    traverse(ast, visitor);
  } catch (e) {
    return { error: 'rewrite: ' + String(e.message).slice(0, 160) };
  }

  const shim = parser.parseExpression('0');            // placeholder to get the node factory happy
  void shim;
  const shimAst = parser.parse(SHIM, { sourceType: 'script' }).program.body;
  ast.program.body.unshift(...shimAst);
  let out;
  try {
    out = generate(ast, { comments: false, compact: false, retainLines: false, jsescOption: { minimal: true } }).code;
  } catch (e) {
    return { error: 'generate: ' + String(e.message).slice(0, 160) };
  }
  return { code: out, stats };
}

module.exports = { instrument, SHIM };

if (require.main === module) {
  const fs = require('fs');
  if (process.argv[2] === '--serve') {
    const rl = require('readline').createInterface({ input: process.stdin, crlfDelay: Infinity });
    rl.on('line', (line) => {
      let m;
      try { m = JSON.parse(line); } catch (e) { return; }
      let r;
      try { r = instrument(m.code, { kind: m.kind }); } catch (e) { r = { error: 'crash: ' + String(e.message).slice(0, 160) }; }
      process.stdout.write(JSON.stringify(Object.assign({ id: m.id }, r)) + '\n');
    });
  } else {
    const r = instrument(fs.readFileSync(process.argv[2], 'utf8'));
    if (r.error) { console.error(r.error); process.exit(1); }
    fs.writeFileSync(process.argv[3], r.code);
    console.error(JSON.stringify(r.stats));
  }
}
