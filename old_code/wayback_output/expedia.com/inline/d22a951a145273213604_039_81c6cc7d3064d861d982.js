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
        , adtkVersion: "unknown"
        , adtkConfigVersions: {"refresh.json":"c28ba39d4c7a36e076deb95c815bc7b101658949","environments.json":"c28ba39d4c7a36e076deb95c815bc7b101658949","experiments.json":"c28ba39d4c7a36e076deb95c815bc7b101658949","features.json":"c28ba39d4c7a36e076deb95c815bc7b101658949","intentMediaConfig.json":"c28ba39d4c7a36e076deb95c815bc7b101658949"}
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