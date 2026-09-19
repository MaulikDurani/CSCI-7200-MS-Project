define('moduleSwitches', function() {
                var homepageSwitches = {"seoContentEnabled":true,"nextTripEnabled":true,"airAttachBannerEnabled":true,"rewardsBannerEnabled":true,"fareCalendarDatePickerEnabled":true,"shortlistPlaybackEnabled":false,"couponBannerEnabled":false,"dealsOptimizationEnabled":false,"memberPricingEnabled":true,"isRecentlySavedEnabled":false,"memberOnlyDealsEnabled":true,"recentlyViewedEnabled":true,"featuredDestinationsEnabled":true,"travelAlertEnabled":true,"isAarpRTBandEmailFormEnabled":false,"feefoEnabled":false,"topDealsEnabled":true,"b2pAdBannerEnabled":false,"nativeTilesHeartingEnabled":false,"appT2DBannerEnabled":true,"cupidDestinationsEnabled":false};
                var madSwitches = {"gcHeaderMobileAppBannerEnabled":false,"takeoverBannerEnabled":false};
                var switches = {};
                for(var key in homepageSwitches) switches[key] = homepageSwitches[key];
                for(var key in madSwitches) switches[key] = madSwitches[key];
                return switches;
            });
            define('moduleConfigs', function() {
                return {};
            });
            define('travelerProfileModel', function () {
              return {};
            });
            define('airportDetailsModel', function () {
                return {};
            });