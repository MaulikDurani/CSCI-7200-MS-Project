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
        , adtkVersion: "2.3.6"
        , adtkConfigVersions: {"refresh.json":"4dd49f852333d7477c884b38052e9fa5f31f4410","environments.json":"4dd49f852333d7477c884b38052e9fa5f31f4410","experiments.json":"4dd49f852333d7477c884b38052e9fa5f31f4410","features.json":"4dd49f852333d7477c884b38052e9fa5f31f4410","intentMediaConfig.json":"4dd49f852333d7477c884b38052e9fa5f31f4410"}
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