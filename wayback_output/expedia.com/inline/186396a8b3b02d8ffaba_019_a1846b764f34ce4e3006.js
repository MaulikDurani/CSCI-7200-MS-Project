define('marqueeAds', ['expads', 'jquery'], function (expads, $) {
        expads.mapRouteToAd = function(route) {
            var marqueeAdMap = {
                'home': 'DEFAULT-MARQUEE',
                'package': 'PACKAGES-MARQUEE',
                'flight': 'FLIGHTS-MARQUEE',
                'hotel': 'HOTELS-MARQUEE',
                'car': 'CARS-MARQUEE',
                'cruise': 'CRUISES-MARQUEE',
                'activity': 'ACTIVITIES-MARQUEE',
                'rail': 'RAILS-MARQUEE',
                'domestic': 'HOTELS-MARQUEE',
                'threepp': 'THREEPP-MARQUEE'
            };
            return marqueeAdMap[(route === '') ? 'home' : route];
        };
        require([ 'uitk' ], function(uitk) {
            uitk.mediaquery.register("(min-width: 310px)", "ads-minimum");
            uitk.mediaquery.register("(min-width: 310px) and (max-width: 533px)", "ads-CT4");
            uitk.mediaquery.register("(min-width: 534px) and (max-width: 789px)", "ads-CT3");
            uitk.mediaquery.register("(min-width: 790px) and (max-width: 1033px)", "ads-CT2");
            uitk.mediaquery.register("(min-width: 1034px)", "ads-CT1");
            uitk.mediaquery.register("(max-width: 924px)", "ads-CM5");
            uitk.mediaquery.register("(min-width: 925px)", "ads-CM4");
            uitk.mediaquery.register("(max-width: 320px)", "ads-NM");
            uitk.mediaquery.register("(min-width: 321px) and (max-width: 600px)", "ads-NM");
            uitk.mediaquery.register("(max-width: 600px)", "ads-NM");
            uitk.mediaquery.register("(min-width: 601px)", "ads-NM");
            uitk.mediaquery.register("(max-width: 725px)", "ads-NM");
            uitk.mediaquery.register("(min-width: 726px)", "ads-NM");
            uitk.mediaquery.register("(min-width: 601px) and (max-width: 725px)", "ads-COREW5, ads-NM");
            uitk.mediaquery.register("(min-width: 726px) and (max-width: 959px)", "ads-COREW4");
            uitk.mediaquery.register("(min-width: 960px) and (max-width: 1279px)", "ads-COREW3");
            uitk.mediaquery.register("(min-width: 1280px) and (max-width: 1659px)", "ads-COREW2");
            uitk.mediaquery.register("(min-width: 1660px)", "ads-COREW1");
        });
        try {
            var marqueeAdConfig = {"adDefault":{"adCalls":{"ACTIVITIES-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"HOTELS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"FLIGHTS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"PACKAGES-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"RAILS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"CRUISES-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"CARS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}},"DEFAULT-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughUrl":false,"url":"","altText":"Advertisement"},"SKIN":{"focalPoint":"center","selector":"#hero-banner","useClickThroughUrl":false,"url":"https://thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw\u003d/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg","altText":"Advertisement"}}}}},"adCalls":{"ACTIVITIES-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/activities/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/activities/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"HOTELS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/hotels/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/hotels/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"FLIGHTS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/flights/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/flights/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"PACKAGES-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/packages/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/packages/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"RAILS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/rail/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/rail/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"CRUISES-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/cruises/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/cruises/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"CARS-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/cars/search/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/cars/search/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"},"DEFAULT-MARQUEE":{"slots":{"LOGO":{"SCRIM":{"tablet":{"selector":"#hero-copy-tablet","useClickThroughURL":false},"desktop":{"selector":"#hero-copy-desktop","useClickThroughURL":false},"phone":{"selector":"#hero-copy-mobile","useClickThroughURL":false},"action":{"selector":"#hero-copy-action","useClickThroughURL":true}},"selector":"#hero-logo","useClickThroughURL":false,"rendered":false},"SKIN":{"devices":{"tablet":{"selector":"#hero-banner"},"desktop":{"selector":"#hero-banner"},"phone":{"selector":"#native-marquee-image-wrapper"}},"selector":"#hero-banner","useClickThroughURL":false,"rendered":false}},"path":"/23171577/expedia.us_en/home/all/NM","url":"//pubads.g.doubleclick.net/gampad/adx?iu\u003d/23171577/expedia.us_en/home/all/NM\u0026sz\u003d1320x742\u0026c\u003d1544916390580\u0026m\u003dtext/javascript\u0026t\u003d"}},"initialized":false};
            var initialLaunchView = window.initialLaunchView;
            marqueeAdConfig.adToLoad = expads.mapRouteToAd(initialLaunchView);
            function ABTest(childId, validToLog, useControl, controlValues) {
                this.child = childId;
                this.validToLog = validToLog;
                this.value = parseInt(window.serverABTests['ab' + this.child], 10);
                if(isNaN(this.value)){
                    this.value = -1;
                }
                this.useControlMarquee = useControl === true && ( controlValues.length === 0 || controlValues.indexOf(this.value) >= 0 );
                this.cmptst = this.child + '.' + this.value;
            }
            var tests = [];
            var marqueeVNextChildId = 24784;
            var marqueeVNextParentId = 24783;
            var imageHostingChildId = 27689;
            var imageHostingThrottledOn = (serverABTests['ab27688'/* parent experiment */] === 1);
            /* add parent child tests below: */
            tests.push(new ABTest(window.mesoNativeMarqueeChildId, window.mesoNativeMarqueeValidToLog, true, [0]));
            tests.push(new ABTest(marqueeVNextChildId, (serverABTests['ab' + marqueeVNextParentId] === 1), true, [0,1]));
            tests.push(new ABTest(imageHostingChildId, imageHostingThrottledOn, true, [0]));

            marqueeAdConfig.updatedTargeting = marqueeAdConfig.updatedTargeting || {};
            var CMPTSTs = [];
            if (marqueeAdConfig.updatedTargeting.CMPTST) {
                CMPTSTs.push(marqueeAdConfig.updatedTargeting.CMPTST);
            }
            for (var t in tests) {
                if (tests[t].validToLog === true && CMPTSTs.indexOf(tests[t].cmptst) < 0) {
                    CMPTSTs.push(tests[t].cmptst);
                    /* TODO: Remove below if-block after AbTests have run */
                    if (tests[t].useControlMarquee && marqueeAdConfig.adCalls && marqueeAdConfig.adCalls[marqueeAdConfig.adToLoad]) {
                        var OLDPATH = 'MARQUEE';
                        var NEWPATH = 'MARQUEECONTROL';
                        var adPage = marqueeAdConfig.adToLoad;
                        var url = marqueeAdConfig.adCalls[adPage].url;
                        var path = marqueeAdConfig.adCalls[adPage].path;
                        if (url) {
                            marqueeAdConfig.adCalls[adPage].url = url.replace(OLDPATH, NEWPATH);
                        }
                        if (path) {
                            marqueeAdConfig.adCalls[adPage].path = path.replace(OLDPATH, NEWPATH);
                        }
                    }
                    /* END TEST CODE */
                }
            }
            if (CMPTSTs.length > 0) {
                marqueeAdConfig.updatedTargeting.CMPTST = CMPTSTs.join(',');
            }
            //Post the resource timings for the marquee image
            if (imageHostingThrottledOn && expads.analytics && expads.analytics.postPerformanceEntry && expads.events
              && expads.events.postMarqueeImageLoaded && expads.events.postMarqueeImageLoaded.attachHandler) {
                expads.events.postMarqueeImageLoaded.attachHandler(function (x) {
                    if (x.selector === "#hero-banner") {
                        expads.analytics.postPerformanceEntry(x.url);
                    }
                });
            }
            return marqueeAdConfig;
        } catch (e) {
          window.logError('sfError', e, { notes: 'marquee/setCMPTST' });
        }
    });