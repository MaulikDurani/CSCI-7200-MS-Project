var analytics = analytics || {};
  (function() {
      if(analytics.firstLoad === undefined) {
          var whitelist = /^(?!(^|.*\.)(?:coinbase\.com|gdax\.com|cbhq\.net|localhost)$).*$/,
              hostname = location.hostname;

          if (hostname.match(whitelist)) {
                  (function (d, t) {
                      var g = d.createElement(t),
                          s = d.getElementsByTagName(t)[0],
                          server = 'https://static.statsjar.com/analytics/rsxdhm2zkI.js';
                          g.src = server;
                          g.setAttribute("async", "");
                          s.parentNode.insertBefore(g, s.nextSibling);
                  }(document, 'script'));
          }
          analytics.firstLoad = false;
      }
  })();