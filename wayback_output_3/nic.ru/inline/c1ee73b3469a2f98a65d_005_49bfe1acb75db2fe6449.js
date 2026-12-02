(function(d, w, nav) {
      function serialize(obj) {
        return Object.keys(obj)
          .map(function(key) {
            return [key, obj[key]].join('=');
          })
          .join('&');
      }

      var s = w && w.sessionStorage ? w.sessionStorage : {};
      var query = {
        u: encodeURIComponent(document.URL),
        r: encodeURIComponent(document.referrer)
      };

      try {
        var e = d.documentElement;
        query.w = w.top === w ? 1 : 0;
        query.h = d.hidden ? 1 : 0;
        query.gW = Math.max(e.clientWidth, w.innerWidth || 0);
        query.gH = Math.max(e.clientHeight, w.innerHeight || 0);
        query.gDH = Math.max(
          d.body.scrollHeight,
          e.scrollHeight,
          d.body.offsetHeight,
          e.offsetHeight,
          d.body.clientHeight,
          e.clientHeight,
        );
        query.gDW = Math.max(
          d.body.scrollWidth,
          e.scrollWidth,
          d.body.offsetWidth,
          e.offsetWidth,
          d.body.clientWidth,
          e.clientWidth
        );
        query.c = (function() {
          var conn = '';
          if (nav && nav.connection) {
            if (nav.connection.type) conn = nav.connection.type;
            else if (nav.connection.effectiveType) conn = 'eff:' + nav.connection.effectiveType;
          }
          return conn;
        })();
        query.t = s && s._tid ? s._tid : (s._tid = Date.now());
      } catch (e) {}

      var path = '//statad.ru/pixel.gif';
      var qs = serialize(query);
      new Image().src = [path, '?', qs].join('');
    })(document, window, navigator);