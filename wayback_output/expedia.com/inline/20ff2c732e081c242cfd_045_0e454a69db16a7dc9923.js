(function() {
      var adcontext = {
        config: {
          autoInitialize: false
          , deferServiceCalls: true
          , usePageSpecificTargeting: false
          , autoGenerateUserInfo: false
          , adInfoServiceUrl: "https://www.uciservice.com"
        }
        , siteId: 1
        , locale: "en_US"
        , pageName: "Homepage"
        , userId: undefined
        , memberId: undefined
        , kruxBrand: "expedia"
        , isBot: undefined
        , isMobile: undefined
        , isTablet: undefined
        , displayAdsDisabled: false
        , slotInfo: {"slots":{},"errors":["Server side slot info call is disabled"]}
        , slotTargeting: {"CM3":{"CMPTST":"10322.0"},"CM2":{"CMPTST":"10322.0"},"CM5":{"CMPTST":"10322.0"},"CM4":{"CMPTST":"10322.0"}}
      };

      if (typeof window.define === "function" && window.define.amd) {
        require(['expads'], function (expads) {
          if (expads.adtoolkit && typeof(expads.adtoolkit.initialize) === 'function') {
            expads.adtoolkit.initialize(adcontext);
          }
        });
      }

    })();