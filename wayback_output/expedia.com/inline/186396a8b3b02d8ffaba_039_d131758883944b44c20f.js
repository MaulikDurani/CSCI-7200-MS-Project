(function() {
      var args = {
        environment: "prod"
        , advertisementTitle: "Advertisement"
        , sitePath: "expedia.us_en"
        , collapseEmptyDivs: true
        , networkId: "23171577"
        , breakPoints: []
        , collectorWebUrl: "https://collector.prod.expedia.com/renderedAds.json?stream=true"
        , collectorWebBaseUrl: "https://collector.prod.expedia.com"
        , adtkVersion: "3.1.10"
        , adtkConfigVersions: {"refresh.json":"4ce578fde4f8c5926ebf39d89b4901d40289630d","environments.json":"4ce578fde4f8c5926ebf39d89b4901d40289630d","experiments.json":"4ce578fde4f8c5926ebf39d89b4901d40289630d","features.json":"4ce578fde4f8c5926ebf39d89b4901d40289630d","intentMediaConfig.json":"4ce578fde4f8c5926ebf39d89b4901d40289630d"}
        , refreshAdModel: {}
        , localizationMap: {"advertisement.title":"Advertisement","native.flight.filter.label":"Filter","native.tiles.title":"Inspiration For Your Next Trip","native.image.links.title":"Sponsored","travel.ad.title":"More Great Choices"}
        , isHoldout: false
      };
      if (typeof window.define === "function" && window.define.amd) {
        require(['expads'], function (expads) {
          if (expads.adtoolkit && typeof(expads.adtoolkit.configure) === 'function') {
            expads.adtoolkit.configure(args);
          }
        });
      }
    })();