(function() {
      var args = {
        advertisementTitle: "Advertisement"
        , sitePath: "expedia.us_en"
        , collapseEmptyDivs: true
        , networkId: "23171577"
        , adzerkSiteId: "421282"
        , adzerkNetworkId: "9857"
        , breakPoints: []
        , collectorWebUrl: "https://collector.prod.expedia.com/renderedAds.json?stream=true&persist=true"
        , adtkVersion: "unknown"
        , adtkConfigVersions: {"refresh.json":"5820375f9621817f7d0d45ab8bad45ef77d6cb3b","environments.json":"5820375f9621817f7d0d45ab8bad45ef77d6cb3b","experiments.json":"5820375f9621817f7d0d45ab8bad45ef77d6cb3b","features.json":"5820375f9621817f7d0d45ab8bad45ef77d6cb3b","intentMediaConfig.json":"5820375f9621817f7d0d45ab8bad45ef77d6cb3b"}
        , refreshAdModel: {}
      };
      if (typeof window.define === "function" && window.define.amd) {
        require(['expads'], function (expads) {
          if (expads.adtoolkit && typeof(expads.adtoolkit.configure) === 'function') {
            expads.adtoolkit.configure(args);
          }
        });
      }
    })();