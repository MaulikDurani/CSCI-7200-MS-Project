var exitWindowConfig = {"flight":"intentmedia","hotelCar":"intentmedia","intentMediaExitWindowEventType":"redirectToExitUnit","dateSeparator":"-","siteEnabled":true,"flightCar":"intentmedia","backTabEnabledForMobile":true,"flightHotelCar":"intentmedia","shortTermHotelMaxDaysFromNow":14,"shortTermHotelOnly":"hotwire","flightHotel":"intentmedia","deviceEnabled":true,"default":"","hotel":"hotwire","showExitUnitsForHotelOnly":"Y","intentMediaUrl":"https://a.cdn.intentmedia.net/javascripts/intent_media_expedia_ads.js"};
    require(['uitk','storefrontPageModel','jquery'], function(uitk, storefrontPageModel, $) {
        "use strict";
        var mobileSuppress = function() {
            var isiPad = navigator.userAgent.match(/iPad/i) != null;
            var isMobile = navigator.userAgent.match(/Mobile|Android|BlackBerry/i) != null;
            return (isMobile && !isiPad);
        };
        var overrideForBacktab = function () {
            //overriding the condition for mobile devices only.
            if (exitWindowConfig.backTabEnabledForMobile && mobileSuppress()) {
                $.each(exitWindowConfig, function (key, value) {
                    if (key === "hotel" || key === "shortTermHotelOnly") {
                        exitWindowConfig[key] = "intentmedia";
                    }
                });
            }
        };
        overrideForBacktab();
        if (mobileSuppress()) {
            exitWindowConfig.deviceEnabled = false;
        }
        if ((conditionizr.ie8 || conditionizr.ie9|| conditionizr.ie10|| conditionizr.ie11 ||
                conditionizr.safari || conditionizr.firefox)) {
            exitWindowConfig.browserEnabled = true;
        }
        var removeObjectProperties = function(obj, props) {
            for (var i = 0; i < props.length; i++) {
                if (obj.hasOwnProperty(props[i])) {
                    delete obj[props[i]];
                }
            }
        };
        if (exitWindowConfig.siteEnabled) {
            exitWindowConfig.enabled = (exitWindowConfig.deviceEnabled && exitWindowConfig.browserEnabled);
              if (conditionizr.ie8 || conditionizr.ie9|| conditionizr.ie10|| conditionizr.ie11) {
               $.each(exitWindowConfig, function(key, value){
                   if (value === "popunder") {
                       exitWindowConfig[key] = "";
                    }
                   if (key === "hotel" && value === "hotwire" && window.locale !== "en_US") {
                       exitWindowConfig[key] = "";
                   } else if (key === "shortTermHotelOnly" && value === "hotwire" && window.locale !== "en_US") {
                       exitWindowConfig[key] = "";
                   }
               });
            }
            conditionizr.on('safari', function () {
                $.each(exitWindowConfig, function(key, value){
                    if (value === "popunder") {
                        exitWindowConfig[key] = value + "UnfocusedTab";
                    } else if ((key === "hotel" || key === "shortTermHotelOnly") && value === "hotwire") {
                        exitWindowConfig[key] = "";
                    }
                });
            });
            conditionizr.on('firefox', function () {
                $.each(exitWindowConfig, function(key, value){
                    if (key === "hotel" && (value !== "hotwire" && value !== "intentmedia")) {
                        exitWindowConfig[key] = "";
                    }
                });
            });
            conditionizr.on('chrome', function () {
                $.each(exitWindowConfig, function(key, value){
                    if (value === "popunder") {
                        exitWindowConfig[key] = value + "UnfocusedTab";
                    } else if (value === "hotwire") {
                          if (key === "hotel") {
                              exitWindowConfig[key] = "popunderUnfocusedTab";
                          } else if (key === "shortTermHotelOnly") {
                              exitWindowConfig[key] = "";
                          }
                    }
                });
            });
            removeObjectProperties(exitWindowConfig, ["deviceEnabled", "browserEnabled"]);
        } else {
            exitWindowConfig = undefined;
        }
    });
    if (exitWindowConfig) {
        define('exitWindowConfig', [], function() { return exitWindowConfig; });
    }