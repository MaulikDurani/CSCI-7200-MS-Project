(function() {
    window.NYTG = window.NYTG || {};
    window.NYTG.VIRUS_ASSETS = "https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/7b7590ab4fe206b7e2f53d3e2b818e8e4849901e/".slice(0, -1);
    window.NYTG.ASSETS = window.NYTG.VIRUS_ASSETS; //Added this because a new component was trying to reference assets rather than virus assets
    window.NYTG.VIRUS_BIG_ASSETS = "https://static01.nyt.com/newsgraphics/2020/03/16/coronavirus-maps/assets/".slice(0, -1);

    var supports_import = false;
    var can_use_import = location.hostname.indexOf('preview.n' + 'yt.net') == -1;
    var shimport_url = window.NYTG.VIRUS_ASSETS + "/shimport@1.0.1.js";
    var shimport_promise;

    try {
      new Function("if(0)import('')")();
      supports_import = true;
    } catch(e) { }

    if (!can_use_import || !supports_import) {
      shimport_promise = new Promise(function(fulfil, reject) {
        var s = document.createElement("script");
        s.src = shimport_url;
        s.onload = function() {
          fulfil(__shimport__);
        };
        s.onerror = reject;

        document.head.appendChild(s);
      });
    }

    window.NYTG.load = function(module) {
      var url = new URL(module, location.href).href;

      if (can_use_import && supports_import) {
        return eval("import('" + url + "')");
      } else {
        return shimport_promise.then(function(shimport) {
          return shimport.load(url);
        });
      }
    };

    // for --live
    window.NYTG.subscribers = {};
    window.NYTG.watch = function(url, cb) {
      if (!window.NYTG.subscribers[url]) window.NYTG.subscribers[url] = [];
      window.NYTG.subscribers[url].push(cb);
      window.NYTG.load(url).then(cb);
    };

    var cache = new Map();
    window.NYTG.fetch = url => {
      if (!cache.has(url)) {
        cache.set(url, fetch(url).then(r => r.json().catch(err => {
          cache.delete(url);
          throw err;
        })));
      }
      return cache.get(url);
    }
  }());