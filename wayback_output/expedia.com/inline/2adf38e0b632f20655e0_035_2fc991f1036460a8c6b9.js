define('moduleSwitches', function() {
                var homepageSwitches = {"seoContentEnabled":true,"nextTripEnabled":true,"airAttachBannerEnabled":true,"isSemFlightMapEnabled":false,"fareCalendarDatePickerEnabled":true,"shortlistPlaybackEnabled":false,"tripPlanningEnabled":true,"couponBannerEnabled":false,"dealsOptimizationEnabled":false,"memberPricingEnabled":true,"isRecentlySavedEnabled":false,"memberOnlyDealsEnabled":true,"recentlyViewedEnabled":true,"featuredDestinationsEnabled":true,"travelAlertEnabled":true,"isAarpRTBandEmailFormEnabled":false,"feefoEnabled":false,"topDealsEnabled":true,"tripAttachCrossSellEnabled":false,"nativeTilesHeartingEnabled":false,"appT2DBannerEnabled":true,"cupidDestinationsEnabled":true,"moreThanHotelsEnabled":false};
                var madSwitches = {"takeoverBannerEnabled":false};
                var switches = {};
                for(var key in homepageSwitches) switches[key] = homepageSwitches[key];
                for(var key in madSwitches) switches[key] = madSwitches[key];
                return switches;
            });
            define('moduleConfigs', function() {
                return {"recentlyViewed":{"isTGSEnabled":true}};
            });
            define('travelerProfileModel', function () {
                return {};
            });
            define('airportDetailsModel', function () {
                return {};
            });
            define('watsonHomeCityDetailsModel', function () {
                return {};
            });
            define('kycBucketsModel', function () {
                return {"kycOriginAirportBucket":0,"kycHomeCityWeekendGatewaysBucket":2,"kycPopDestinationsPoOriginBucket":1,"kycBusinessTravelIndicatorBucket":0};
            });