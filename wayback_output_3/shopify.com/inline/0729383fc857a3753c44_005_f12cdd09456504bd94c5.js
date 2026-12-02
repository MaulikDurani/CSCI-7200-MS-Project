var optimizelyBuckets = (function () {
      var key = 'optimizelyBuckets';
      var splat = document.cookie.split(/;\s*/);
      for (var i = 0; i < splat.length; i++) {
        var ps = splat[i].split('=');
        var k = decodeURIComponent(ps[0]);
        if (k === key) {
          return decodeURIComponent(ps[1]);
        }
      }
      return undefined;
    })();

    if (typeof(optimizelyBuckets) !== 'undefined') {
      _gaq.push(['_setCustomVar', 4, 'Optimizely Experiment', optimizelyBuckets, 2]);
    }