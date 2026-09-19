var storefrontScriptLoadingStartedTimestamp = Date.now();
            window.guid = "ef89a946-a1ad-4256-a6a7-370207880944";
            window.user = {"expUserId":-1,"tuid":-1,"userType":"ANONYMOUS"};
            window.ab25223 = 0;
            window.ab31197 = 1;
            window.mad = {};
            window.mad.abacusId = 0;
            window.mad.abacusValue = 0;
            window.locale = "en_US";
            window.siteid = "1";
            window.site_id = "1";
            window.tpid = "1";
            window.brand = "Expedia";
            window.devEnv = false;
            window.environment = "prod";
            window.isAws = true;
            window.hopscotchHeaderTestQualified = "";
            window.hopscotchHeaderTest = "";

            define("analyticsConfig", function() {
                return {
                    isUISPrimeEnabled: true,
                    storefrontDCTKCompAnalyticsCoreAndLogging: "//a.travel-assets.com/platform-analytics-prime/1/dctk-compatibility-amd.js",
                    storefrontAnalyticsPrime: "//a.travel-assets.com/platform-analytics-prime/1/platform-analytics-prime-amd.js",
                    storefrontDCTKAnalyticsCore: "//a.travel-assets.com/datacapture/2/js/dctk.js",
                    storefrontDCTKClientLogging: "//a.travel-assets.com/datacapture/2/js/cl.js"
                };
            });

            window.modRebrandingExperimentEnabledNonUS = false;
            window.memberOnlyDealsEnabled = true;
            window.modOptimisedE2eExperimentEnabled = true;
            window.modImprovedSignUpExperimentVariant = 2;
            window.modOptimisedE2eIdentifiedExpEnabled = true;
            window.controlModBannerBelowWizardEnabled = true;
            window.memberPricingOptimizedEnabled = false;


            window.isMobile = false;
            window.isTablet = false;
            window.isDesktop = true;
            window.launchPageType = "home";
            window.hasCriticalCss = true;
            window.slimWizEnabled = false;
            window.slimWizValidToLog = false;
            window.slimWizValidToLogParent = true;
            window.slimWizChildId = 26405;
            window.slimWizParentId = 26404;
            window.autoProgressionEnabled = false;
            
                window.IntentMediaProperties = {"publisher_user_id":"EF89A946-A1AD-4256-A6A7-370207880944","publisher_user_id_hashed":"d7c4b5de6920462ff9c5c141847ebd4d","signed_up_for_promo_email":"N","user_previously_searched":"N","credit_card_types":[]};
                window.exitWindowConfig = {"flight":"intentmedia","hotelCar":"intentmedia","intentMediaExitWindowEventType":"openExitUnit","dateSeparator":"-","siteEnabled":true,"flightCar":"intentmedia","backTabEnabledForMobile":true,"flightHotelCar":"intentmedia","shortTermHotelMaxDaysFromNow":14,"shortTermHotelOnly":"intentmedia","flightHotel":"intentmedia","deviceEnabled":true,"default":"","hotel":"intentmedia","showExitUnitsForHotelOnly":"Y","intentMediaUrl":"https://a.cdn.intentmedia.net/javascripts/intent_media_expedia_ads.js"};
            
            window.mesoNativeMarqueeFromADSEnabled = false;
            window.mesoNativeMarqueeEnabled = true;
            window.mesoNativeMarqueeValidToLog = false;
            window.mesoNativeMarqueeVariant = "-1"; /*used for debugging only*/
            window.mesoNativeMarqueeChildId = 0;
            window.mesoNativeMarqueeParentId = 28352;
            window.mesoNativeMarqueeValidToLogParent = false;
            window.mesoPerfTestMoveAdBlock = false;
            window.mesoPerfTestMoveExpads = false;
            window.mesoPerfTestExtractADX = false;
            
            window.xPageId = "Homepage";
            window.serverABTests = {
            ab27689:0, ab28933:0, ab27688:0, ab26437:0, ab32437:0, ab25507:0, ab25508:0, ab25509:0, ab33248:0, ab33246:0, ab30374:0, ab15783:1, ab30375:2, ab33560:0, ab33681:0, ab32472:0, ab15105:0, ab15628:0, ab12635:0, ab13727:0, ab25184:0, ab29188:0, ab27962:0, ab29587:0, ab25223:0, ab24784:0, ab25797:0, ab25676:0, ab27413:0, ab26404:0, ab27735:1, ab29833:0, ab25799:0, ab27734:1, ab26405:0, ab32569:0, ab30228:0, ab26847:1, ab24946:0, ab13295:0, ab34149:0, ab13294:0, ab33774:0, ab31197:1, ab13696:0, ab30380:0, ab13017:0, ab29031:2, ab28067:0, ab28066:0, ab26123:0, ab25870:1, ab28820:0, ab26565:1, ab24783:0, ab25688:0, ab24438:0, ab30871:2, ab16253:0, ab27828:0, ab28917:0, ab13308:1, ab13629:0, ab27220:1, ab25285:1, ab28352:1, ab26696:0, ab30329:0, ab31737:0, ab25413:0, ab26627:0, ab30005:0, ab33512:0, ab33553:0, ab31296:0, ab15496:1, ab10120:0, ab14249:0, ab15815:1, ab29690:1, ab28001:0, ab28164:0, ab29694:0, ab29771:0, ab28006:1, ab30918:1
            }
            window.banditEnabled = false;
            !function(n,e){var t,o,i,c=[],f={passive:!0,capture:!0},r=new Date,a="pointerup",u="pointercancel";function p(n,c){t||(t=c,o=n,i=new Date,w(e),s())}function s(){o>=0&&o<i-r&&(c.forEach(function(n){n(o,t)}),c=[])}function l(t){if(t.cancelable){var o=(t.timeStamp>1e12?new Date:performance.now())-t.timeStamp;"pointerdown"==t.type?function(t,o){function i(){p(t,o),r()}function c(){r()}function r(){e(a,i,f),e(u,c,f)}n(a,i,f),n(u,c,f)}(o,t):p(o,t)}}function w(n){["click","mousedown","keydown","touchstart","pointerdown"].forEach(function(e){n(e,l,f)})}w(n),self.perfMetrics=self.perfMetrics||{},self.perfMetrics.onFirstInputDelay=function(n){c.push(n),s()}}(addEventListener,removeEventListener);
            perfMetrics.onFirstInputDelay(function(delay, evt) {
                var message = {
                    delay: delay,
                    isMobile: window.isMobile,
                    isDesktop: window.isDesktop,
                    isTablet: window.isTablet
                }
                window.dctk.logging.logMessage("storefront-web FID", "info", message);
                console.log('First Input Delay', delay);
                console.log('Event details', evt);
            });
            
                window.region = "us-west-2";