(function(){/*

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/
'use strict';var b=this||self;/*

 Copyright 2011 Google LLC.
 SPDX-License-Identifier: Apache-2.0
*/
/*

 Copyright 2013 Google LLC.
 SPDX-License-Identifier: Apache-2.0
*/
var d={};function aa(c,e){if(null===e)return!1;if("contains"in c&&1==e.nodeType)return c.contains(e);if("compareDocumentPosition"in c)return c==e||!!(c.compareDocumentPosition(e)&16);for(;e&&c!=e;)e=e.parentNode;return e==c};function ba(c,e){return function(g){g||(g=window.event);return e.call(c,g)}}function t(c){c=c.target||c.srcElement;!c.getAttribute&&c.parentNode&&(c=c.parentNode);return c}var x="undefined"!=typeof navigator&&/Macintosh/.test(navigator.userAgent),ca="undefined"!=typeof navigator&&!/Opera/.test(navigator.userAgent)&&/WebKit/.test(navigator.userAgent),ea={A:1,INPUT:1,TEXTAREA:1,SELECT:1,BUTTON:1};function fa(){this._mouseEventsPrevented=!0}
var y={A:13,BUTTON:0,CHECKBOX:32,COMBOBOX:13,FILE:0,GRIDCELL:13,LINK:13,LISTBOX:13,MENU:0,MENUBAR:0,MENUITEM:0,MENUITEMCHECKBOX:0,MENUITEMRADIO:0,OPTION:0,RADIO:32,RADIOGROUP:32,RESET:0,SUBMIT:0,SWITCH:32,TAB:0,TREE:13,TREEITEM:13},z={CHECKBOX:!0,FILE:!0,OPTION:!0,RADIO:!0},ha={COLOR:!0,DATE:!0,DATETIME:!0,"DATETIME-LOCAL":!0,EMAIL:!0,MONTH:!0,NUMBER:!0,PASSWORD:!0,RANGE:!0,SEARCH:!0,TEL:!0,TEXT:!0,TEXTAREA:!0,TIME:!0,URL:!0,WEEK:!0},ia={A:!0,AREA:!0,BUTTON:!0,DIALOG:!0,IMG:!0,INPUT:!0,LINK:!0,MENU:!0,
OPTGROUP:!0,OPTION:!0,PROGRESS:!0,SELECT:!0,TEXTAREA:!0};/*

 Copyright 2020 Google LLC.
 SPDX-License-Identifier: Apache-2.0
*/
var B=b._jsa||{};B._cfc=void 0;B._aeh=void 0;/*

 Copyright 2005 Google LLC.
 SPDX-License-Identifier: Apache-2.0
*/
function ja(){this.o=[];this.g=[];this.j=[];this.m={};this.h=null;this.l=[]}function ka(c){return String.prototype.trim?c.trim():c.replace(/^\s+/,"").replace(/\s+$/,"")}
function la(c,e){return function w(a,m){m=void 0===m?!0:m;var n=e;if("click"==n&&(x&&a.metaKey||!x&&a.ctrlKey||2==a.which||null==a.which&&4==a.button||a.shiftKey))n="clickmod";else{var h=a.which||a.keyCode;ca&&3==h&&(h=13);if(13!=h&&32!=h)h=!1;else{var f=t(a),k;(k="keydown"!=a.type||!!(!("getAttribute"in f)||(f.getAttribute("type")||f.tagName).toUpperCase()in ha||"BUTTON"==f.tagName.toUpperCase()||f.type&&"FILE"==f.type.toUpperCase()||f.isContentEditable)||a.ctrlKey||a.shiftKey||a.altKey||a.metaKey||
(f.getAttribute("type")||f.tagName).toUpperCase()in z&&32==h)||((k=f.tagName in ea)||(k=f.getAttributeNode("tabindex"),k=null!=k&&k.specified),k=!(k&&!f.disabled));if(k)h=!1;else{k=(f.getAttribute("role")||f.type||f.tagName).toUpperCase();var v=!(k in y)&&13==h;f="INPUT"!=f.tagName.toUpperCase()||!!f.type;h=(0==y[k]%h||v)&&f}}h&&(n="clickkey")}f=a.srcElement||a.target;h=C(n,a,f,"",null);for(k=f;k&&k!=this;k=k.__owner||k.parentNode){var l=k;var q=void 0;v=l;var r=n,ta=a;var p=v.__jsaction;if(!p){var D;
p=null;"getAttribute"in v&&(p=v.getAttribute("jsaction"));if(D=p){p=d[D];if(!p){p={};for(var J=D.split(ma),va=J?J.length:0,K=0;K<va;K++){var A=J[K];if(A){var L=A.indexOf(":"),da=-1!=L;p[da?ka(A.substr(0,L)):na]=da?ka(A.substr(L+1)):A}}d[D]=p}v.__jsaction=p}else p=oa,v.__jsaction=p}"maybe_click"==r&&p.click?(q=r,r="click"):"clickkey"==r?r="click":"click"!=r||p.click||(r="clickonly");q=B._cfc&&p.click?B._cfc(v,ta,p,r,q):{eventType:q?q:r,action:p[r]||"",event:null,ignore:!1};if(q.ignore||q.action)break}q&&
(h=C(q.eventType,q.event||a,f,q.action||"",l,h.timeStamp));h&&"touchend"==h.eventType&&(h.event._preventMouseEvents=fa);if(q&&q.action){if(f="clickkey"==n)f=t(a),f=(f.type||f.tagName).toUpperCase(),(f=32==(a.which||a.keyCode)&&"CHECKBOX"!=f)||(f=t(a),k=f.tagName.toUpperCase(),q=(f.getAttribute("role")||"").toUpperCase(),f="BUTTON"===k||"BUTTON"===q?!0:!(f.tagName.toUpperCase()in ia)||"A"===k||"SELECT"===k||(f.getAttribute("type")||f.tagName).toUpperCase()in z||(f.getAttribute("type")||f.tagName).toUpperCase()in
ha?!1:!0);f&&(a.preventDefault?a.preventDefault():a.returnValue=!1);if("mouseenter"==n||"mouseleave"==n)if(f=a.relatedTarget,!("mouseover"==a.type&&"mouseenter"==n||"mouseout"==a.type&&"mouseleave"==n)||f&&(f===l||aa(l,f)))h.action="",h.actionElement=null;else{n={};for(var u in a)"function"!==typeof a[u]&&"srcElement"!==u&&"target"!==u&&(n[u]=a[u]);n.type="mouseover"==a.type?"mouseenter":"mouseleave";n.target=n.srcElement=l;n.bubbles=!1;h.event=n;h.targetElement=l}}else h.action="",h.actionElement=
null;l=h;c.h&&!l.event.a11ysgd&&(u=C(l.eventType,l.event,l.targetElement,l.action,l.actionElement,l.timeStamp),"clickonly"==u.eventType&&(u.eventType="click"),c.h(u,!0));if(l.actionElement){if(c.h){if(!l.actionElement||"A"!=l.actionElement.tagName||"click"!=l.eventType&&"clickmod"!=l.eventType||(a.preventDefault?a.preventDefault():a.returnValue=!1),(a=c.h(l))&&m){w.call(this,a,!1);return}}else{if((m=b.document)&&!m.createEvent&&m.createEventObject)try{var M=m.createEventObject(a)}catch(Ba){M=a}else M=
a;l.event=M;c.l.push(l)}B._aeh&&B._aeh(l)}}}function C(c,e,g,a,m,w){return{eventType:c,event:e,targetElement:g,action:a,actionElement:m,timeStamp:w||Date.now()}}
function pa(c,e){return function(g){var a=c,m=e,w=!1;"mouseenter"==a?a="mouseover":"mouseleave"==a&&(a="mouseout");if(g.addEventListener){if("focus"==a||"blur"==a||"error"==a||"load"==a)w=!0;g.addEventListener(a,m,w)}else g.attachEvent&&("focus"==a?a="focusin":"blur"==a&&(a="focusout"),m=ba(g,m),g.attachEvent("on"+a,m));return{eventType:a,i:m,capture:w}}}
function E(c,e,g){if(!c.m.hasOwnProperty(e)){var a=la(c,e);g=pa(g||e,a);c.m[e]=a;c.o.push(g);for(a=0;a<c.g.length;++a){var m=c.g[a];m.h.push(g.call(null,m.g))}"click"==e&&E(c,"keydown")}}ja.prototype.i=function(c){return this.m[c]};function qa(c){var e=F,g=c.g;ra&&(g.style.cursor="pointer");for(g=0;g<e.o.length;++g)c.h.push(e.o[g].call(null,c.g))}function sa(c){for(var e=ua,g=0;g<e.length;++g)if(e[g].g!=c.g&&wa(e[g].g,c.g))return!0;return!1}
function wa(c,e){for(;c!=e&&e.parentNode;)e=e.parentNode;return c==e}var ra="undefined"!=typeof navigator&&/iPhone|iPad|iPod/.test(navigator.userAgent),ma=/\s*;\s*/,na="click",oa={};var G=window,F=new ja;var xa=G.document.documentElement,H=new function(c){this.g=c;this.h=[]}(xa),I;b:{for(var N=0;N<F.g.length;N++)if(wa(F.g[N].g,xa)){I=!0;break b}I=!1}
if(I)F.j.push(H);else{qa(H);F.g.push(H);for(var ua=F.j.concat(F.g),O=[],P=[],Q=0;Q<F.g.length;++Q){var R=F.g[Q];if(sa(R)){O.push(R);for(var S=0;S<R.h.length;++S){var T=R.g,U=R.h[S];T.removeEventListener?T.removeEventListener(U.eventType,U.i,U.capture):T.detachEvent&&T.detachEvent("on"+U.eventType,U.i)}R.h=[]}else P.push(R)}for(var V=0;V<F.j.length;++V){var W=F.j[V];sa(W)?O.push(W):(P.push(W),qa(W))}F.g=P;F.j=O}E(F,"click");E(F,"dblclick");E(F,"focus");E(F,"focusin");E(F,"blur");E(F,"error");E(F,"focusout");
E(F,"keydown");E(F,"keyup");E(F,"keypress");E(F,"load");E(F,"mouseover");E(F,"mouseout");E(F,"mouseenter");E(F,"mouseleave");E(F,"submit");E(F,"touchstart");E(F,"touchend");E(F,"touchmove");E(F,"auxclick");E(F,"change");E(F,"compositionstart");E(F,"compositionupdate");E(F,"compositionend");E(F,"beforeinput");E(F,"input");E(F,"textinput");E(F,"copy");E(F,"cut");E(F,"paste");E(F,"mousedown");E(F,"mouseup");E(F,"wheel");E(F,"contextmenu");E(F,"dragover");E(F,"dragenter");E(F,"dragleave");E(F,"drop");
E(F,"dragstart");E(F,"dragend");E(F,"pointerdown");E(F,"pointerup");E(F,"ended");E(F,"loadedmetadata");E(F,"pagehide");E(F,"pageshow");E(F,"visibilitychange");var ya,za;"onwebkitanimationend"in G&&(ya="webkitAnimationEnd");E(F,"animationend",ya);"onwebkittransitionend"in G&&(za="webkitTransitionEnd");E(F,"transitionend",za);
var Aa=function(c){return{trigger:function(e){var g=c.i(e.type);g||(E(c,e.type),g=c.i(e.type));var a=e.target||e.srcElement;g&&g.call(a.ownerDocument.documentElement,e)},bind:function(e){c.h=e;c.l&&(0<c.l.length&&e(c.l),c.l=null)}}}(F),X=["BOQ_wizbind"],Y=window||b;X[0]in Y||"undefined"==typeof Y.execScript||Y.execScript("var "+X[0]);for(var Z;X.length&&(Z=X.shift());)X.length||void 0===Aa?Y[Z]&&Y[Z]!==Object.prototype[Z]?Y=Y[Z]:Y=Y[Z]={}:Y[Z]=Aa;}).call(this);
