(function (w, d, fontManifest, needed, rest) {
  var supportsWoff2 = function() {
    if (!('FontFace' in w)) return false;
    var f = new FontFace('t', 'url("data:application/font-woff2;base64,d09GMgABAAAAAADcAAoAAAAAAggAAACWAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABk4ALAoUNAE2AiQDCAsGAAQgBSAHIBtvAcieB3aD8wURQ+TZazbRE9HvF5vde4KCYGhiCgq/NKPF0i6UIsZynbP+Xi9Ng+XLbNlmNz/xIBBqq61FIQRJhC/+QA/08PJQJ3sK5TZFMlWzC/iK5GUN40psgqvxwBjBOg6JUSJ7ewyKE2AAaXZrfUB4v+hze37ugJ9d+DeYqiDwVgCawviwVFGnuttkLqIMGivmDg") format("woff2")', {});
    f.load()['catch'](function() {});
    return f.status == 'loading' || f.status == 'loaded';
  }

  var addFontFace = function(fontFace) {
    var style = d.createElement('style');
    style.appendChild(d.createTextNode(fontFace));
    d.querySelector('head').appendChild(style);
  };

  var fetchFontFace = function(url, format, hash, hashName, fontName) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4 && xhr.status === 200) {
        addFontFace(xhr.responseText);
        try {
          localStorage.setItem('nyt-fontFormat', format);
          localStorage.setItem(hashName, hash);
        } catch(e) { return; }
        localStorage.setItem(fontName, xhr.responseText);
      }
      return true;
    };
    xhr.send(null);
  };

  var loadFonts = function(bundles, now) {
    var fontFormat;
    try {
      fontFormat = localStorage.getItem('nyt-fontFormat');
    } catch(e) {}
    if (!fontFormat) fontFormat = supportsWoff2() ? 'woff2' : 'woff';

    for (var i = 0; i < bundles.length; i++) {
      var bundle = bundles[i];
      var ext = bundle !== 'shared' ? '-' + bundle : '';
      var hashName = 'nyt-fontHash' + ext;
      var fontName = 'nyt-fontFace' + ext;
      var font = fontManifest[bundle][fontFormat];
      var oldHash = localStorage.getItem(hashName);
      var fontFace = localStorage.getItem(fontName);
      if (oldHash === font.hash && fontFace) {
        addFontFace(fontFace);
      } else {
        var load = function(url, format, hash, hashName, fontName) {
          return function() {
            fetchFontFace(url, format, hash, hashName, fontName);
          }
        }(font.url, fontFormat, font.hash, hashName, fontName);
        if (now) load();
        else document.addEventListener('DOMContentLoaded', load);
      }
    }
  };
  loadFonts(needed);
  window.addEventListener('load', function() { loadFonts(rest, true); });
})(window, document, {"shared":{"woff":{"hash":"f2adc73415c5bbb437e993c14559e70e","url":"/vi-assets/static-assets/shared-woff.fonts-f2adc73415c5bbb437e993c14559e70e.css"},"woff2":{"hash":"22b34a6a6fd840943496b658184afdd3","url":"/vi-assets/static-assets/shared-woff2.fonts-22b34a6a6fd840943496b658184afdd3.css"}},"story":{"woff":{"hash":"d5c4f7d33f59d401af5121eb86eade0d","url":"/vi-assets/static-assets/story-woff.fonts-d5c4f7d33f59d401af5121eb86eade0d.css"},"woff2":{"hash":"8cda51537d027e0df92bea96a094bfe3","url":"/vi-assets/static-assets/story-woff2.fonts-8cda51537d027e0df92bea96a094bfe3.css"}},"opinion":{"woff":{"hash":"dfc5106c9c0aaa76688687e664474b04","url":"/vi-assets/static-assets/opinion-woff.fonts-dfc5106c9c0aaa76688687e664474b04.css"},"woff2":{"hash":"e2b27ff317927dfd77bdd429409627e0","url":"/vi-assets/static-assets/opinion-woff2.fonts-e2b27ff317927dfd77bdd429409627e0.css"}},"tmag":{"woff":{"hash":"4634f3c7ddebb9113b69d4578d9a0ba0","url":"/vi-assets/static-assets/tmag-woff.fonts-4634f3c7ddebb9113b69d4578d9a0ba0.css"},"woff2":{"hash":"8622c93c260fa93b229b7249df708fb1","url":"/vi-assets/static-assets/tmag-woff2.fonts-8622c93c260fa93b229b7249df708fb1.css"}},"mag":{"woff":{"hash":"109e6d301ed49c8078086b5892696adf","url":"/vi-assets/static-assets/mag-woff.fonts-109e6d301ed49c8078086b5892696adf.css"},"woff2":{"hash":"fb42c728dc70cc4ef6010a60cb10b0bd","url":"/vi-assets/static-assets/mag-woff2.fonts-fb42c728dc70cc4ef6010a60cb10b0bd.css"}},"well":{"woff":{"hash":"f0e613b89006e99b4622d88aa5563a81","url":"/vi-assets/static-assets/well-woff.fonts-f0e613b89006e99b4622d88aa5563a81.css"},"woff2":{"hash":"77806b85de524283fe742b916c9d0ee4","url":"/vi-assets/static-assets/well-woff2.fonts-77806b85de524283fe742b916c9d0ee4.css"}}}, ["shared"], ["story","opinion","tmag","mag","well"]);

      (function() {
  var thisHour = (new Date()).getHours();
  var styles = '[data-timezone][data-timezone~="' + thisHour +'"] { display: block }';
  var s = document.createElement('style');
  s.innerHTML = styles;
  document.head.appendChild(s);
})();
      
    !function(){if('PerformanceLongTaskTiming' in window){var g=window.__tti={e:[]};
    g.o=new PerformanceObserver(function(l){g.e=g.e.concat(l.getEntries())});
    g.o.observe({entryTypes:['longtask']})}}();

      
	!function(n,e){var t,o,i,c=[],f={passive:!0,capture:!0},r=new Date,a="pointerup",u="pointercancel";function p(n,c){t||(t=c,o=n,i=new Date,w(e),s())}function s(){o>=0&&o<i-r&&(c.forEach(function(n){n(o,t)}),c=[])}function l(t){if(t.cancelable){var o=(t.timeStamp>1e12?new Date:performance.now())-t.timeStamp;"pointerdown"==t.type?function(t,o){function i(){p(t,o),r()}function c(){r()}function r(){e(a,i,f),e(u,c,f)}n(a,i,f),n(u,c,f)}(o,t):p(o,t)}}function w(n){["click","mousedown","keydown","touchstart","pointerdown"].forEach(function(e){n(e,l,f)})}w(n),self.perfMetrics=self.perfMetrics||{},self.perfMetrics.onFirstInputDelay=function(n){c.push(n),s()}}(addEventListener,removeEventListener);

      try {
  var observer = new window.PerformanceObserver(function (list) {
    var entries = list.getEntries();

    for (var i = 0; i < entries.length; i += 1) {
      var entry = entries[i];
      var performance = {};

      performance[entry.name] = Math.round(entry.startTime + entry.duration);
      (window.dataLayer = window.dataLayer || []).push({
        event: "performance",
        pageview: {
          performance: performance
        }
      });
    }
  });
  observer.observe({
    entryTypes: ["paint"]
  });
} catch (e) {}