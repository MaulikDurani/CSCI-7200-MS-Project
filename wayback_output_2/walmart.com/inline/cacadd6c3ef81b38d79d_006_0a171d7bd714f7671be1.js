(function() {
  function a(a, b, c, d) {
    return { duration: a, entryType: b, name: c, startTime: d };
  }
  function b(a, b, c) {
    var d = [],
      e = 0;
    c = isNaN(c) ? j.length : c;
    for (var f = 0; f < j.length && c > e; f++)
      j[f][a] === b && (d.push(j[f]), e++);
    return d;
  }
  function c(a, c) {
    return b("name", a, c);
  }
  function d(a, c) {
    return b("entryType", a, c);
  }
  function e(a) {
    return (
      a.mark &&
      a.measure &&
      a.getEntries &&
      a.getEntriesByType &&
      a.getEntriesByName &&
      a
    );
  }
  var f,
    g,
    h = window.performance || {},
    i = (window._wml = window._wml || {}),
    j = [];
  h.now
    ? (
        (i.hasPerfNow = function() {
          return !0;
        }),
        (f = h.now()),
        (g = h.now.bind(h))
      )
    : (
        (i.hasPerfNow = function() {
          return !1;
        }),
        (f = new Date().getTime()),
        (g = function() {
          return new Date().getTime() - f;
        })
      ), (i.perf = e(h) || {
    entries: j,
    start: f,
    now: g,
    mark: function(b) {
      j.push(a(0, "mark", b, g()));
    },
    measure: function(b, d, e) {
      if (b && d && e) {
        var f = c(d, 1)[0],
          g = c(e, 1)[0];
        f &&
          g &&
          j.push(a(g.startTime - f.startTime, "measure", b, f.startTime));
      }
    },
    getEntries: function() {
      return j;
    },
    getEntriesByType: function(a) {
      return d(a);
    },
    getEntriesByName: function(a) {
      return c(a);
    },
    _feN: c,
    _feT: d
  }), i.perf.mark("index-start");
})();