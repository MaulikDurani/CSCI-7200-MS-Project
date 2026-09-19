(function() {
      var adcontext = {
        config: {
          autoInitialize: false
          , deferServiceCalls: true
          , usePageSpecificTargeting: true
          , autoGenerateUserInfo: true
          , adInfoServiceUrl: "https://www.uciservice.com"
        }
        , siteId: 1
        , locale: "en_US"
        , pageName: "Homepage"
        , userId: "150ba927-271d-4ba2-bf19-445dfc304f2a"
        , memberId: -1
        , isBot: true
      };

      define('adtoolkit/initialize', function () {
        return adcontext;
      });
    })();
    
    (function (window, document, undefined) {
    require(['jquery', 'adtoolkit/initialize'], function($, adcontext) {
        adcontext.config = adcontext.config || {};
        var autoInitialize = (adcontext.config.autoInitialize === undefined) ? true : adcontext.config.autoInitialize,
            autoGenerateUserInfo = (adcontext.config.autoGenerateUserInfo === undefined) ? true : adcontext.config.autoGenerateUserInfo,
            deferServiceCalls = !!adcontext.config.deferServiceCalls,
            usePageSpecificTargeting = !!adcontext.config.usePageSpecificTargeting,
            adInfoServiceUrl = adcontext.config.adInfoServiceUrl,
            siteId = adcontext.siteId,
            locale = adcontext.locale,
            pageName = adcontext.pageName,
            userId = adcontext.userId,
            memberId = adcontext.memberId,
            isBot = !!adcontext.isBot,
            blueKai = [],
            tdest = [],
            pdest = [],
            deferred = new $.Deferred(),
            deferredAdInfo = new $.Deferred(),
            scriptsLoaded = false,
            slotInfoLoaded = false,
            targetingLoaded = false,
            slotInfoCallCompletedWithErrors = false,
            overallLoadingFailed = false,
            adinfoArgs = ['dest_region'];

        function defaultDFPTargetingParams(expads) {
            var defaultParams = {
                    ville: (isBot ? "BOT" : "PEOPLE"),
                    pd: pdest,
                    td: tdest,
                    pageName: pageName
                },
                referrerParams = {},
                queryParams;
            if (expads && expads.utils && expads.utils.parseQueryParams) {
                queryParams = expads.utils.parseQueryParams(window.location.search);
                referrerParams = getReferrerParams(queryParams);
                for (var key in referrerParams) {
                    defaultParams[key] = referrerParams[key];
                }
            }
            return defaultParams;
        }


        /**
         * Takes query params and returns referrer params
         * @param - queryParams{Object}
         * @return Object of the referrer code and corresponding values
         * */
        function getReferrerParams(queryParams) {
            var key,
                referrerKeys = ["mdpcid", "icmcid", "affcid", "olacid", "semcid", "emlcid"],
                normalizedParams = {},
                referrerParams = {};

            for( var paramKey in queryParams ) {
                normalizedParams[paramKey.toLowerCase()] = queryParams[paramKey];
            }

            for (var index = 0; index < referrerKeys.length; index++) {
                key = referrerKeys[index];
                if (normalizedParams[key]) {
                    referrerParams[key] = normalizedParams[key];
                }
            }
            return referrerParams;
        }

        /**
         * Spontaneously executed function determining the current running version of Internet Explorer. Returns
         * undefined if not running in Microsoft's Internet Explorer browser.
         */
        var ie = (function () {
            var v = 3,
                div = document.createElement('div'),
                all = div.getElementsByTagName('i');
            while (div.innerHTML = '<!--[if gt IE ' + (++v) + ']><i></i><![endif]-->', all[0]) {
                continue;
            }
            return v > 4 ? v : undefined;
        }());

        function onItemLoaded() {
            if (scriptsLoaded && slotInfoLoaded && targetingLoaded) {
                deferred.resolve('all components loaded');
            }
            else if (scriptsLoaded && slotInfoCallCompletedWithErrors){
                deferred.resolve("all components loaded but slotinfo failed");
            }
        }

        function onItemFailed(message) {
            logError(message);
            if (!overallLoadingFailed) {
                overallLoadingFailed = true;
                deferred.reject(message);
            }
        }

        /**
         * Adds the parametrized value to the object at the field parameterized, IFF it is not undefined,
         * null or empty.
         * @param obj
         *  the javascript object to populate.
         * @param name
         * The name of the field that will be created on the parameterized object.
         * @param value
         *  The value the field will have.
         */
        function addIfNonEmpty(obj, name, value) {
            if (value !== undefined && value !== null && value !== '') {
                obj[name] = value;
            }
        }

        function addArrayIfNonEmpty(obj, name, value) {
            if (value !== undefined && value !== null && value.length !== 0) {
                obj[name] = value.join(',');
            }
        }

        /**
         * Makes an asynchronous HTTP request given the arguments.
         *
         * @param args
         */
        function ajax(args) {
            args = args || {};
            args.done = args.done || function () {
                };
            args.fail = args.fail || function () {
                };
            args.beforeSend = args.beforeSend || function () {
                };
            args.dataType = args.dataType || '';
            args.type = args.type || 'GET';
            args.cache = args.cache || false;
            args.xhrFields = args.xhrFields || {};
            if (args.encode === undefined) {
                args.encode = true;
            }
            if (ie < 10 && window.XDomainRequest) { /* IE 8/9 */
                if(args.data && args.url) {
                    args.url = args.url + '?' + $.param(args.data);
                } else {
                    args.url = args.url || null;
                }
                var xdr = new XDomainRequest();

                if (args.encode) {
                    xdr.open(args.type, encodeURI(args.url));
                } else {
                    xdr.open(args.type, args.url);
                }
                xdr.onprogress = function () {
                };
                xdr.ontimeout = function () {
                };
                xdr.onload = function () {
                    var data = xdr.responseText;
                    if (args.dataType && args.dataType.toLowerCase() === 'json' && typeof data === 'string') {
                        try {
                            data = JSON.parse(data);
                        } catch (e) {
                            logError('cannot parse data returned from service - ad cannot be loaded as a result');
                        }
                    }
                    args.done(data, xdr);
                };
                xdr.onerror = function () {
                    args.fail(xdr);
                };
                xdr.send();
            } else { /* Mozilla, Safari, IE 10+ ... */
                $.ajax({
                    url: args.url,
                    dataType: args.dataType,
                    data: args.data,
                    timeout: 2000,
                    cache: args.cache,
                    xhrFields: args.xhrFields,
                    beforeSend: args.beforeSend,
                    success: args.done,
                    error: args.fail
                });
            }
        }

        function trim(str) {
            if(typeof String.prototype.trim !== 'function') {
                return str.replace(/^\s+|\s+$/g, '');
            } else {
                return str.trim();
            }
        }

        function loadSlotInfo() {
            var sitePath = window.expads.configuration.sitePath,
                slotConfigs = window.expads.configuration.displayAdSlots || [],
                commonPagePath,
                pagePathMismatch = false,

                determineCommonPagePath = function() {
                    var index;
                    // If there are no entries, we don't have a common page path, and there is not a mismatch
                    if (slotConfigs.length !== 0) {
                        // If there is at least one entry, set commonPagePath to the pagePath of the first slot. This may be undefined
                        commonPagePath = slotConfigs[0].pagePath;
                        for (index = 1; index < slotConfigs.length; index++) {
                            // Starting with the second slot, if any slot's pagePath doesn't match the first one, set the commonPagePath to be undefined and note the mismatch.
                            // Note that if the first one is undefined, all remaining ones have to be undefined, and if the first one is set to something, all remaining slots must be set to the same value
                            if (commonPagePath !== slotConfigs[index].pagePath) {
                                commonPagePath = undefined;
                                pagePathMismatch = true;
                                break;
                            }
                        }
                    }
                },

                configureSlotsBasedOnSpecifiedValues = function() {
                    // Note: sitePath has already been validated. At this point we just need to combine it with the pagePath for each slot.
                    // If any slot doesn't have a pagePath, that would be an error.
                    var index, combinedPath;
                    window.expads.slots = window.expads.slots || {};
                    for (index = 0; index < slotConfigs.length; index++) {
                        var slotConfig = slotConfigs[index];
                        if (slotConfig.id === undefined || slotConfig.id === '' || slotConfig.width === undefined || slotConfig.width === '' || slotConfig.height === undefined || slotConfig.height === '') {
                            logError('a displayAd tag was missing some required data and will not be rendered');
                        } else if (slotConfig.pagePath === undefined || slotConfig.pagePath === '') {
                            logError('the displayAd tag with id ' + slotConfig.id + ' did not specify a pagePath, but a sitePath was configured in the adConfiguration tag. Skipping this displayAd');
                        } else {
                            combinedPath = '/' + window.expads.configuration.networkId + '/' + sitePath + '/' + slotConfig.pagePath + '/';
                            if (slotConfig.slotIdOverride !== undefined && slotConfig.slotIdOverride !== '') {
                                combinedPath += slotConfig.slotIdOverride;
                            } else {
                                combinedPath += slotConfig.id;
                            }
                            window.expads.slots[slotConfig.id] = {
                                "name": slotConfig.id,
                                "path": combinedPath,
                                "width": slotConfig.width,
                                "height": slotConfig.height,
                                "collapseEmptyDiv": slotConfig.collapseEmptyDiv
                            };
                        }
                    }
                    slotInfoLoaded = true;
                    deferredAdInfo.resolve('eligible to make adinfo service call');
                    onItemLoaded();
                },

                loadSlotInfoFromService = function() {
                    var slotInfoData = {},
                        errorMessage,
                        startTime;

                    addIfNonEmpty(slotInfoData, 'siteId', siteId);
                    addIfNonEmpty(slotInfoData, 'locale', locale);
                    addIfNonEmpty(slotInfoData, 'pageName', pageName);

                    ajax({
                        url: adInfoServiceUrl + '/adinfo/slotinfo',
                        dataType: 'json',
                        data: slotInfoData,
                        cache: true,
                        beforeSend: function () {
                            startTime = new Date().getTime();
                        },
                        done: function (data) {
                            var latency = (new Date().getTime()) - startTime;
                            logDataPoint('adSlotsLatency', latency);
                            if (isValidData(data, 'slots')) {
                                var badAds = [];
                                for(var focalSlotIndex in data.slots) {
                                    errorMessage = 'call to slotInfo service returned invalid data - ads cannot be loaded as a result';

                                    if (data.slots.hasOwnProperty(focalSlotIndex)) {
                                        if ($('#'+focalSlotIndex).length > 0) {
                                            var focalSlot = data.slots[focalSlotIndex],
                                                width = $('#' + focalSlotIndex).data('adwidth'),
                                                height = $('#' + focalSlotIndex).data('adheight'),
                                                isNative = $('#' + focalSlotIndex).data('isnative'),
                                                fail = true;    // assume

                                            if (isNative) {
                                                fail = false;
                                            } else {
                                                for (var sizeIndex in focalSlot.size) {
                                                    if (focalSlot.size.hasOwnProperty(sizeIndex)) {
                                                        var focalSize = focalSlot.size[sizeIndex];
                                                        if (focalSize.width == width && focalSize.height == height) {
                                                            fail = false;
                                                        }
                                                    }
                                                }
                                            }

                                            if (fail) {
                                                // none of the service provided sizes match this slot. report error
                                                errorMessage = focalSlotIndex + " had an invalid size from the slotinfo service.";
                                                // mark this placement as bad
                                                badAds.push(focalSlotIndex);
                                                logError(errorMessage);
                                            } else {
                                                focalSlot.width = width;
                                                focalSlot.height = height;
                                            }
                                        }
                                    }
                                }

                                slotInfoLoaded = true;
                                deferredAdInfo.resolve('eligible to make adinfo service call');
                                // remove badAds from inbound data, and any existing window.expads.slots.
                                for(var badAdIndex in badAds){
                                    var badAd = badAds[badAdIndex];

                                    delete data.slots[badAd];

                                    if (window.expads && window.expads.slots) {
                                        delete window.expads.slots[badAd];
                                    }
                                }

                                window.expads = window.expads || {};
                                window.expads.slots = $.extend(true, {}, window.expads.slots, data.slots);

                            } else {
                                deferredAdInfo.reject("prevent adinfo targeting service call because of invalid slot info data");
                                slotInfoCallCompletedWithErrors = true;
                            }
                            onItemLoaded();
                        },
                        fail: function () {
                            slotInfoCallCompletedWithErrors = true;
                            logDataPoint('adSlotsFailure', '0');
                            onItemLoaded();
                            deferredAdInfo.reject("prevent adinfo service call since slot info failed");

                        }
                    });
                },

                loadAdzerkSlotInfo = function() {
                    window.expads.slots = window.expads.slots || {};
                    window.expads.slots.adzerk = {
                        networkId: window.expads.configuration.adzerkNetworkId,
                        siteId: window.expads.configuration.adzerkSiteId,
                        placements: []
                    };
                    window.expads.slots.adzerk.placements = window.expads.configuration.adzerkPlacements;
                };

            if (sitePath !== undefined && sitePath !== '') {
                configureSlotsBasedOnSpecifiedValues();
            } else {
                determineCommonPagePath();
                if (pagePathMismatch === true) {
                    // If the site path was not specified, then all pagePath values must match
                    onItemFailed('displayAd tags on the page specified different pagePaths - ads cannot be loaded as a result');
                } else {
                    loadSlotInfoFromService();
                }
            }
            loadAdzerkSlotInfo();
        }

        function loadAdinfo(params, pageSpecificTargeting, successCallback) {
            deferredAdInfo.done(function () {
                if (typeof pageSpecificTargeting === 'function') {
                    successCallback = pageSpecificTargeting;
                    pageSpecificTargeting = {};
                }
                pageSpecificTargeting = pageSpecificTargeting || {};
                successCallback = successCallback || onItemLoaded;

                var errorMessage = 'call to targeting service returned invalid data - ads will be loaded without targeting',
                    startTime;
                ajax({
                    url: adInfoServiceUrl + '/adinfo',
                    dataType: 'json',
                    cache: false,
                    data: params,
                    xhrFields: { withCredentials: true },
                    beforeSend: function () {
                        startTime = new Date().getTime();
                    },
                    done: function(data) {
                        var latency = (new Date().getTime()) - startTime;
                        logDataPoint('adInfoLatency', latency);
                        if (isValidData(data, 'targeting')) {
                            require('expads', function(expads){
                                targetingLoaded = true;
                                window.expads.targeting = $.extend(true, defaultDFPTargetingParams(expads), data.targeting, pageSpecificTargeting);
                                successCallback(window.expads.targeting);
                            });
                        }
                    },
                    fail: function() {
                        logDataPoint('adInfoFailure', '0');
                        targetingLoaded = true;
                        logError(errorMessage);
                        onItemLoaded();
                    }
                });
            });
        }

        function cleanTargetingArgs(targeting) {
            var args = {};
            if (targeting) {
                for (var i = 0; i < adinfoArgs.length; i++) {
                    var key = adinfoArgs[i];
                    if (targeting.hasOwnProperty(key)) {
                        args[key] = targeting[key];
                        delete targeting[key];
                    }
                }
            }
            return args;
        }

        function defaultAdinfoParams() {
            var adinfoParams = {};

            loadDataFromCookies();

            addIfNonEmpty(adinfoParams, 'siteId', siteId);
            addIfNonEmpty(adinfoParams, 'userId', userId);
            if (memberId > 0) { addIfNonEmpty(adinfoParams, 'memberId', memberId); }
            addArrayIfNonEmpty(adinfoParams, 'bkc', blueKai);

            return adinfoParams;
        }

        function loadTargeting() {
            var adinfoParams = defaultAdinfoParams();

            if (usePageSpecificTargeting === true) {
                require(['expads.targeting'], function (targeting) {
                    var adinfo = cleanTargetingArgs(targeting);
                    addIfNonEmpty(adinfoParams, 'dest', adinfo.dest_region);
                    loadAdinfo(adinfoParams, targeting);
                });
            } else {
                loadAdinfo(adinfoParams);
            }
        }

        function isValidData(data, expectedProperty) {
            return (data !== undefined && typeof data === 'object'
            && data.hasOwnProperty(expectedProperty)
            && data[expectedProperty] !== undefined);
        }

        function logError(errorMessage) {
            if (scriptsLoaded) {
                require(['expads'], function(expads) {
                    expads.logging.logMessage(errorMessage);
                });
            } else if (console !== undefined && console.error !== undefined) {
                console.error(errorMessage);
            }
        }

        function logDataPoint(dataType, dataValue) {
            if (dataType !== undefined) {
                require('dctk/clientLogging', function (clientLogging) {
                    switch (dataType) {
                        case 'adInfoLatency':
                            clientLogging.logTrxEvent('adtkAdInfoLatency', ['adtkAdInfoLatency=' + encodeURIComponent(dataValue), 'adtkAdInfoSuccess=100']);
                            break;
                        case 'adInfoFailure':
                            clientLogging.logTrxEvent('adtkAdInfoSuccess', ['adtkAdInfoSuccess=0']);
                            break;
                        case 'adSlotsLatency':
                            clientLogging.logTrxEvent('adtkAdSlotsLatency', ['adtkAdSlotsLatency=' + encodeURIComponent(dataValue), 'adtkAdSlotsSuccess=100']);
                            break;
                        case 'adSlotsFailure':
                            clientLogging.logTrxEvent('adtkAdSlotsSuccess', ['adtkAdSlotsSuccess=0']);
                            break;
                    }
                });
            }
        }

        /**
         * Sorts through data from the current document.cookie collection and organizes it
         * into specifically referenced fields.
         */
        function loadDataFromCookies() {
            var cookieArray = document.cookie.split(';'),
                processMediaCookie = function(cookieValue) {
                    var parts = cookieValue.split('|'),
                        itemValues;
                    for (var i = 0; i < parts.length; i++) {
                        if (parts[i] !== undefined && parts[i].length >= 4) {
                            itemValues = parts[i].split(',');
                            if (itemValues.length >= 4) {
                                if (itemValues[2] === 'BKC') {
                                    blueKai.push(itemValues[3]);
                                } else if (itemValues[2] === 'TDEST') {
                                    tdest.push(itemValues[3]);
                                } else if (itemValues[2] === 'PDEST') {
                                    pdest.push(itemValues[3]);
                                }
                            }
                        }
                    }
                },
                processMC1Cookie = function(cookieValue) {
                    var parts = cookieValue.split('=');
                    if (parts.length >= 2) {
                        userId = parts[1];
                    }
                };

            for (var i = 0; i < cookieArray.length; i++) {
                var cookie = trim(cookieArray[i]),
                    separatorIndex = cookie.indexOf('='),
                    name = (separatorIndex > -1) ? trim(cookie.substr(0, separatorIndex)) : undefined,
                    value = (separatorIndex > -1) ? decodeURIComponent(trim(cookie.substr(separatorIndex+1))) : undefined;

                if (name !== undefined && value !== undefined) {
                    switch(name) {
                        case 'MediaCookie':
                            processMediaCookie(value);
                            break;
                        case 'MC1':
                            processMC1Cookie(value);
                            break;
                    }
                }
            }
        }

        function initializeAds() {
            if (autoInitialize === true) {
                require('adtoolkit', function(adtk) {
                    adtk.initialize();
                });
            }
            scriptsLoaded = true;
            onItemLoaded();

            if(deferServiceCalls === false) {
                makeServiceCall();
            }
        }

        function makeServiceCall() {
            loadSlotInfo();

            // Load user targeting; if we don't auto generate user info then wait for it to be passed in
            if (autoGenerateUserInfo === true) {
                loadTargeting();
            } else {
                require('adtoolkit-user-info', function (userinfo) {
                    if (userinfo) {
                        if (userinfo.hasOwnProperty('memberId')) {
                            memberId = userinfo.memberId;
                        }
                        if (userinfo.hasOwnProperty('userId')) {
                            userId = userinfo.userId;
                        }
                        if (userinfo.hasOwnProperty('isBot')) {
                            // translate from string if string
                            isBot = (true == userinfo.isBot);
                        }
                    }
                    loadTargeting();
                });
            }
        }

        define('adtoolkit', ['expads'], function(expads) {
            return {
                initialize: function () {
                    if(deferServiceCalls === true){
                        makeServiceCall();
                    }
                    deferred.done(function () {
                        expads.initialize();
                    })
                        .fail(function (message) {
                            console.log(message);
                        });
                },
                refresh: function(targeting) {
                    if (targeting === undefined) {
                        expads.refresh();
                    } else {
                        var adinfoParams = defaultAdinfoParams(),
                            adinfo = cleanTargetingArgs(targeting);
                        addIfNonEmpty(adinfoParams, 'dest', adinfo.dest_region);
                        loadAdinfo(adinfoParams, targeting, function(updatedTargeting) {
                            expads.refresh(updatedTargeting)
                        });
                    }
                }
            }
        });

        $(document).ready(initializeAds); // TODO: should we initialize on window load or document ready?
    });
})(window, document);