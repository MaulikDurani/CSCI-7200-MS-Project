(function() {
      var adcontext = {
        config: {
          autoInitialize: false
          , deferServiceCalls: true
          , deferGptScriptLoading: false
          , usePageSpecificTargeting: false
          , autoGenerateUserInfo: false
          , adInfoServiceUrl: "https://www.uciservice.com"
          , hooklogicUrl: "https://travelads.hlserve.com/TravelAdsService/v4/Hotels/WinningTravelAds"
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
        , slotTargeting: {"NT1":{"CMPTST":"28782.0"},"NT3":{"CMPTST":"28782.0"},"NT2":{"CMPTST":"28782.0"}}
        , isLoggedIn: undefined
        , clientIP: "10.3.132.119"
        , currencyCode: "USD"
        , brandDomain: "www.expedia.com"
      };

      if (typeof window.define === "function" && window.define.amd) {
        require(['expads'], function (expads) {
          if (expads.adtoolkit && typeof(expads.adtoolkit.initialize) === 'function') {
            expads.adtoolkit.initialize(adcontext);
          }
        });
      }

    })();