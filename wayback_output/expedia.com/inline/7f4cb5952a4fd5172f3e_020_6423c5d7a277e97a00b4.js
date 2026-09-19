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
    };

      define('adtoolkit/configuration', function () {
        return args;
      });
    })();
    
    (function(window, undefined) {
    require('adtoolkit/configuration', function(config) {
        var advertisementTitle = config.advertisementTitle,
            collapseEmptyDivs = config.collapseEmptyDivs,
            breakPoints = config.breakPoints,
            networkId = config.networkId,
            sitePath = config.sitePath,
            adzerkSiteId = config.adzerkSiteId,
            adzerkNetworkId = config.adzerkNetworkId,
            collectorWebUrl = config.collectorWebUrl;

        window.expads = window.expads || {};
        window.expads.configuration = window.expads.configuration || {};
        window.expads.configuration.isExpAdsToDownloadGpt = window.expads.configuration.isExpAdsToDownloadGpt || false;
        window.expads.configuration.mediaQueries = window.expads.configuration.mediaQueries || [];
        window.expads.configuration.collapseEmptyDivs = collapseEmptyDivs;
        window.expads.configuration.networkId = networkId;
        window.expads.configuration.adzerkSiteId = adzerkSiteId;
        window.expads.configuration.adzerkNetworkId = adzerkNetworkId;
        window.expads.configuration.collectorWebURL = collectorWebUrl;
        if (advertisementTitle !== '') {
            window.expads.configuration.title = advertisementTitle;
        }
        if (sitePath !== '') {
            window.expads.configuration.sitePath = sitePath;
        }

        for (var i = 0; i < breakPoints.length; i++) {
            if (breakPoints[i] !== '') {
                window.expads.configuration.mediaQueries.push(breakPoints[i]);
            }
        }

        // Register uitk media queries if uitk is defined
        // expads will not use above native mediaqueries if uitk is detected on page
        require('uitk', function (uitk) {
            if (uitk !== undefined && uitk.mediaquery !== undefined && typeof uitk.mediaquery.register === "function") {
                for (var i = 0; i < breakPoints.length; i++) {
                    var breakpoint = breakPoints[i];

                    // Created to prevent registration of 'empty' breakpoints.
                    if (breakpoint) {
                        uitk.mediaquery.register(breakpoint, breakpoint);
                    }
                }
            }
        });
    });
})(window);