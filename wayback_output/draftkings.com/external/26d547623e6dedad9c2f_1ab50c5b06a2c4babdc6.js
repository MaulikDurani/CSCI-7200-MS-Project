(function () {

    // Pass in the objects to merge as arguments.
    // For a deep extend, set the first argument to `true`.
    var nativeExtend = function () {

        // Variables
        var extended = {};
        var deep = false;
        var i = 0;
        var length = arguments.length;

        // Check if a deep merge
        if (Object.prototype.toString.call(arguments[0]) === '[object Boolean]') {
            deep = arguments[0];
            i++;
        }

        // Merge the object into the extended object
        var merge = function (obj) {
            for (var prop in obj) {
                if (Object.prototype.hasOwnProperty.call(obj, prop)) {
                    // If deep merge and property is an object, merge properties
                    if (deep && Object.prototype.toString.call(obj[prop]) === '[object Object]') {
                        extended[prop] = extend(true, extended[prop], obj[prop]);
                    } else {
                        extended[prop] = obj[prop];
                    }
                }
            }
        };

        // Loop through each object and conduct a merge
        for (; i < length; i++) {
            var obj = arguments[i];
            merge(obj);
        }

        return extended;

    };


    window.pixel = window.pixel || {};

    /*
    * GTM Pixels
    */
    window.pixel.initializeDataLayer = function (value) {
        window.dataLayer = [];
        window.dataLayer.push(value);
    }

    window.pixel.pushDataLayerEvent = function (eventName) {
        window.dataLayer.push({ 'event': eventName });
    }

    window.pixel.fireFirstTimeDeposit = function (transactionId, transactionAmountCents, transactionAmountDollars) {
        window.dataLayer.push({
            'transactionId': transactionId,
            'transactionAmountCents': transactionAmountCents,
            'transactionAmountDollars': transactionAmountDollars,
            'event': 'Firstorder'
        });
    }

    window.pixel.fireEveryDeposit = function (transactionId, transactionAmountCents, transactionAmountDollars, isFirstTimeDeposit) {
        window.dataLayer.push({
            'transactionId': transactionId,
            'transactionAmountCents': transactionAmountCents,
            'transactionAmountDollars': transactionAmountDollars,
            'isFirstTimeDeposit': isFirstTimeDeposit || false,
            'event': 'Everyorder'
        });
    }

    window.pixel.fireRegistration = function () {
        window.pixel.pushDataLayerEvent('Registration');
    }

    window.pixel.fireContestPop = function (contestId, contestSport, contestEntryAmount) {
        console.debug('Posting pixels for Contest ' + contestId + ' by sport ' + contestSport + ' with amount ' + contestEntryAmount);
        window.dataLayer.push({
            'contestId': contestId,
            'contestSport': contestSport,
            'contestEntryAmountCents': contestEntryAmount * 100, // contest entry amount is passed in as decimal
            'contestEntryAmountDollars' : contestEntryAmount,
            'event': 'ContestPop'
        });
    }

    window.pixel.fireContestPostEntry = function (contestId, contestSport, contestEntryAmount) {
        console.debug('Posting pixels for Contest ' + contestId + ' by sport ' + contestSport + ' with amount ' + contestEntryAmount);
        window.dataLayer.push({
            'contestId': contestId,
            'contestSport': contestSport,
            'contestEntryAmountCents': contestEntryAmount * 100,
            'contestEntryAmountDollars' : contestEntryAmount,
            'event': 'ContestPostEntry'
        });
    }

    window.pixel.fireContestPostEntryBulkEntry = function (contest) {
        // bulk entry amounts are in decimal, leave amounts as they are
        window.pixel.fireContestPostEntry(contest.id, getSport(contest.s), (!isNaN(contest.a)) ? contest.a : 0);
    }

    ///////////////
    // Segment  //
    //////////////

    // Verifies that Segment has loaded properly
    window.pixel.isFullyLoaded = function () {
        if (typeof analytics !== 'undefined') {
            return !analytics.hasOwnProperty('factory') ||
                (analytics.hasOwnProperty('track') &&
                analytics.track.toString() !== analytics.factory('track').toString());
        }
        return false;
    }
    
    // Load Segment
    window.pixel.loadAnalytics = function (writeKey) {
        if (typeof analytics !== 'undefined' && writeKey) {
            analytics.load(writeKey);
        }
    }

    ////////////////////////////////
    // Google Universal Analytics //
    ////////////////////////////////

    // Load Google Universal Analytics
    window.pixel.loadGUA = function (universalKey)
    {
        if (typeof ga_u !== 'undefined' &&
            typeof ga_u == 'function') {
            ga_u('create', universalKey, 'auto');
        }
    }

    window.pixel.trackTransaction = function(transactionId, transactionAmount)
    {
        // currently only implemented for GA
        if (typeof ga_u !== 'undefined' &&
            typeof ga_u == 'function') {
            try {
                ga_u('require', 'ecommerce');
                ga_u('ecommerce:addTransaction', {
                    'id': transactionId,
                    'affiliation' : 'Site Deposit Entry',
                    'revenue': transactionAmount
                }); 
                ga_u('ecommerce:send');
                ga_u('ecommerce:clear');
            }
            catch (e) { }
        }
    }

    window.pixel.trackPageGUA = function (pageName) {
        if (typeof ga_u !== 'undefined' &&
            typeof ga_u == 'function') {
            try {
                if (typeof pageName !== 'undefined')
                    ga_u('send', 'pageview', pageName);
                else
                    ga_u('send', 'pageview');
            }
            catch (e) { }
        }
    }

    window.pixel.trackPageSegment = function (pageName) {
        if (typeof analytics !== 'undefined') {
            properties = window.pixel.getAnalyticsTraits();
            properties.isAndroidView = document.cookie.lastIndexOf('isNativeAndroid') !== -1;
            // we don't currently label Segment page views under category or name, therefore set first two params as undefined
            analytics.page(undefined, undefined, properties);
        }
    }

    window.pixel.trackPage = function (pageName) {
        window.pixel.trackPageGUA(pageName);
        window.pixel.trackPageSegment(pageName);
    }

    window.pixel.trackEvent = function (eventName, properties, options, callback, allowSyncCallbackExec) {
        // Google Analytics
        if (typeof ga_u !== 'undefined' &&
            typeof ga_u == 'function') {
            try {
                var ga_category = eventName;
                var ga_action = properties.hasOwnProperty('action') ? properties['action'] : '';
                var ga_label = properties.hasOwnProperty('label') ? properties['label'] : '';
                // use: ga_u('send', 'event', category, action, label);
                ga_u('send', 'event', ga_category, ga_action, ga_label);
            }
            catch (e) { }
        }

        // allowSyncCallbackExec (default is false): if true, this will allow the callback
        // function to be executed immediately and the analytics track callback set to a
        // no-op in the case that segment is not allowed to load. this can happen when
        // certain browser plugins (avira, ghostery, etc.) are enabled. this param should
        // be set to true when the callback *must* be executed, even if the tracking can
        // be lost.
        // *** see DK-10129 for details ***

        if (typeof callback === 'undefined') {
            callback = function () { }; // noop
        } else if (typeof callback !== 'function') {
            throw "trackEvent callback is provided but is not a function";
        }

        // Segment
        var eventCallback = callback,
            isAnalyticsPresent = typeof analytics !== 'undefined',
            isAnalyticsFullyLoaded = window.pixel.isFullyLoaded(),
            execCallbackSync = ((allowSyncCallbackExec || false) === true && !isAnalyticsFullyLoaded);

        if (isAnalyticsPresent) {
            if (execCallbackSync) {
                eventCallback = function () { };
            }
            properties = nativeExtend(window.pixel.getAnalyticsTraits(), properties || {});
            analytics.track(eventName, properties, options, eventCallback);
        } else {
            callback();
            return;
        }
        if (execCallbackSync) {
            callback();
        }
    }

    window.pixel.trackIdentity = function () {
        if (typeof analytics !== 'undefined') {
            properties = window.pixel.getAnalyticsTraits();
            analytics.identify(properties.id, properties);
            window.pixel.setUserId(properties.id);
            window.pixel.setUserName(properties.username);
        }
    }

    window.pixel.getAnalyticsTraits = function () {
        var populatedTraits = {},
            propMap = {
                'sessionId': 'SIDN',
                'subsessionId': 'SSIDN',
                'visitorId': 'VIDN',
                'campaignId': 'SN'
            };

        for (var prop in propMap) {
            populatedTraits[prop] = window.pixel.getCookieValueByKey(propMap[prop]);
        }

        populatedTraits['id'] = window.pixel.getUserId();
        populatedTraits['username'] = window.pixel.getUserName();

        return populatedTraits;
    }

    window.pixel.getCookieValueByKey = function (key) {
        var val = document.cookie.match('(^|;)\\s*' + key + '\\s*=\\s*([^;]+)');
        return val ? val.pop() : null;
    }

    window.pixel.getUserId = function () {
        var userId = null;

        if (typeof vs !== 'undefined') {
            if ((vs.userId || 0) > 0) {
                userId = vs.userId;
            }
        }

        return userId;
    }

    window.pixel.getUserName = function () {
        var userName = null;

        if (typeof vs !== 'undefined') {
            if ((vs.userName || '').length) {
                userName = vs.userName;
            }
        }

        return userName;
    }

    window.pixel.setUserId = function (userId) {
        if (typeof vs !== 'undefined' && !isNaN(parseInt(userId, 10))) {
            var userIdAsInt = parseInt(userId, 10);
            if (userIdAsInt > 0) {
                vs.userId = userIdAsInt;
            }
        }
    }

    window.pixel.setUserName = function (userName) {
        if (typeof vs !== 'undefined' &&
            typeof userName !== 'undefined' &&
            (userName || '').length) {
            vs.userName = userName;
        }
    }
})();
