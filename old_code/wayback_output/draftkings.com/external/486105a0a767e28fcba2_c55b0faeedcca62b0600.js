(function () {

    window.DK = window.DK || {};

    /*
    ** LOGGING
    */

    function clog(str) {
        window.console && console.debug && console.debug(str) // eslint-disable-line no-console
    }

    var namespaceLog = {
        clog: clog
    };

    window.DK.Util = $.extend({}, window.DK.Util, { Log: namespaceLog });

    /*
    ** SESSION
    */

    function isLoggedIn() {
        return $.cookie('uk') != null && $.cookie('uk').length;
    }

    function getCookieDomain() {
        if (typeof vs !== 'undefined' && vs.hasOwnProperty('cookieDomain')) {
            return vs.cookieDomain;
        }
        clog('Cookie domain not defined on page - defaulting to prod domain');
        return ".draftkings.com";
    }

    var namespaceSession = {
        isLoggedIn: isLoggedIn,
        getCookieDomain: getCookieDomain
    };

    window.DK.Util = $.extend({}, window.DK.Util, { Session: namespaceSession });

    function getSportDisplayName(sport) {
        var sportDisplayName = sport;
        if (vs.locale.UK) {
            if (sport === 'PGA') {
                sportDisplayName = vs.locale.GolfName;
            } else if (sport === 'SOC') {
                sportDisplayName = vs.locale.SoccerAbbreviation;
            }
        }
        return sportDisplayName;
    }

    var locale = {
        getSportDisplayName: getSportDisplayName
    };

    window.DK.Util = $.extend({}, window.DK.Util, { Locale: locale });

    function formatSiteRegionConfigUrl(url) {
            var domainKey = '{DRAFTKINGS_HOST}';
            return url.replace(domainKey, '');
    }

    var siteRegionConfig = {
        formatSiteRegionConfigUrl: formatSiteRegionConfigUrl
    };

    window.DK.Util = $.extend({}, window.DK.Util, { SiteRegionConfig: siteRegionConfig });

    /*
    ** URL
    */

    function getURLParameter(name) {
        var m = RegExp(name + '=' + '(.+?)(&|$)').exec(location.search);
        if (m) {
            return decodeURI(m[1]);
        }
        return null;
    }

    function smartReturnUrl() {
        var returnUrl = (getURLParameter("returnUrl") || "");
        if ($.trim(returnUrl) == "" && location.href.match(/\/account\/sitelogin/)) return "/";
        return returnUrl;
    }

    function addCacheBuster(url) {
        var newURL = "",
            today = new Date(),
            cachebuster = Math.round(Math.random() * 1000);
        
        cachebuster = cachebuster.toString().concat(today.getMilliseconds().toString());

        if (url.indexOf("?") >= 0) {
            newURL = url + "&cb=" + cachebuster;
        }
        else {
            newURL = url + "?cb=" + cachebuster;
        }

        return newURL;
    }

    function getParameterByName(name) {
        var regexS = "[\\?&]" + name + "=([^&#]*)",
            regex = new RegExp(regexS),
            results = regex.exec(window.location.search);

        name = name.replace(/[[]/, "\\[").replace(/[\]]/, "\\]");

        if (results == null) {
            return "";
        } else {
            return decodeURIComponent(results[1].replace(/\+/g, " "));
        }
    }

    function getLinkHash(linkElem) {
        // we should really use element.prop for valid HTML but this is a hack to get around
        // LPs that have buttons with HREFs which is invalid HTML syntax
        var href = linkElem.attr('href');

        if (href !== undefined && href.length) {
            var parts = href.split('#');
            if (parts.length == 2) {
                return parts[1];
            }
        }
        return "";
    }

    function queryParser(query) {
        var _query = query || window.location.search;
        var pairs;
        var pairsCount = 0;
        var output = {};
        if (!_query) return false;

        _query = /^\?/.test(_query) ? _query.substr(1) : _query;
        _query = _query.split('#')[0];
        pairs = _query.split('&');

        pairs = pairs.map(function(pair) {
            var item = pair.split('=');
            var key = item[0];
            var value = item[1];
            if (!isNaN(value)) {
                value = parseFloat(value);
            }
            return {
                key: key,
                value: value
            };
        });

        pairsCount = pairs.length;

        pairs.forEach(function(pair) {
            if (pair.key in output) {
                if (Array.isArray(output[pair.key])) {
                    output[pair.key].push(pair.value);
                } else {
                    var _initialValue = output[pair.key];
                    output[pair.key] = [_initialValue];
                    output[pair.key].push(pair.value);
                }
            } else {
                output[pair.key] = pair.value;
            }
        });

        function findArrays() {
            var paramArr = [];
            for (var param in output) {
                if (Array.isArray(output[param])) {
                    paramArr.push(param);
                }
            }
            return paramArr;
        }

        this.result = output;
        this.originalQuery = _query;
        this.queryCharacterCount = this.originalQuery.length;
        this.paramterCount = pairsCount;
        this.parametersThatAreArrays = findArrays();

        return this;
    }

    var namespaceUrl = {
        getURLParameter: getURLParameter,
        smartReturnUrl: smartReturnUrl,
        addCacheBuster: addCacheBuster,
        getParameterByName: getParameterByName,
        getLinkHash: getLinkHash,
        queryParser: queryParser
    };

    window.DK.Util = $.extend({}, window.DK.Util, { Url: namespaceUrl });   

    /*
    ** BROWSER
    */

    function isBrowserIE() {
        if (navigator.userAgent.match(/msie|trident/i)) {
            return true;
        }
        return false;
    }

    function isBrowserFirefox() {
        return $.browser.mozilla || false;
    }

    // Firefox only (known issue) fix to set the site's favicon when there is a manipulation to the window.location.hash
    // https://bugzilla.mozilla.org/show_bug.cgi?id=519028
    function firefoxFaviconFix() {
        if (isBrowserFirefox()) {
            $('link[rel*=shortcut]').detach().appendTo('head');
        }
    }

    var namespaceBrowser = {
        isBrowserIE: isBrowserIE,
        isBrowserFirefox: isBrowserFirefox,
        firefoxFaviconFix: firefoxFaviconFix
    };

    window.DK.Util = $.extend({}, window.DK.Util, { Browser: namespaceBrowser });

    /*
    ** ANALYTICS
    */

    function isFullyLoaded() {
        return window.pixel.isFullyLoaded();
    }

    function loadAnalytics(writeKey) {
        window.pixel.loadAnalytics(writeKey);
    }

    function loadGUA(universalKey) { // eslint-disable-line no-unused-vars
        window.pixel.loadGUA(universalKey);
    }

    // GTM's Segment is set up to call this
    function trackPage() {
        window.pixel.trackPage();
    }

    function trackEvent(eventName, properties, options, callback, allowSyncCallbackExec) {
        window.pixel.trackEvent(eventName, properties, options, callback, allowSyncCallbackExec);
    }

    function trackIdentity() {
        window.pixel.trackIdentity();
    }

    function getAnalyticsTraits() {
        if (typeof window.pixel !== 'undefined')
            window.pixel.getAnalyticsTraits();
    }

    function getCookieValueByKey(key) {
        window.pixel.getCookieValueByKey(key);
    }

    function getUserId() {
        window.pixel.getUserId();
    }

    function getUserName() {
        window.pixel.getUserName();
    }

    function setUserId(userId) {
        window.pixel.setUserId(userId);
    }

    function setUserName(userName) {
        window.pixel.setUserName(userName);
    }

    var namespaceAnalytics = {
        loadAnalytics: loadAnalytics,
        trackPage: trackPage,
        trackEvent: trackEvent,
        trackIdentity: trackIdentity,
        getAnalyticsTraits: getAnalyticsTraits,
        getCookieValueByKey: getCookieValueByKey,
        getUserId: getUserId,
        getUserName: getUserName,
        setUserId: setUserId,
        setUserName: setUserName,
        isFullyLoaded: isFullyLoaded
    };

    window.DK.Util = $.extend({}, window.DK.Util, { Analytics: namespaceAnalytics });

    /*
    ** dk-verification
    */

    (function () {
        var _callback = $.noop;
        var verificationTimeout;

        function requireVerify(callback) {
            if (typeof callback === 'function') {
                _callback = callback;
            }
            
            verificationTimeout = setTimeout(function () {
                if (window.newrelic && typeof window.newrelic.noticeError === 'function') {
                    var e = new Error('dk-verification unresponsive');
                    newrelic.noticeError(e);
                }
                continueFlow();
            }, 0);

            var verificationEvent = document.createEvent('Event');
            verificationEvent.initEvent('dk-verification.startVerification', true, true);
            window.dispatchEvent(verificationEvent);
        }

        function continueFlow() {
            _callback();
            _callback = $.noop;
        }

        function confirmVerificationInit() {
            clearTimeout(verificationTimeout);
        }

        function enableDraftTeamButtons() {
            $('.draft-team-controls').find('[data-submit-team="1"]').removeAttr('disabled');
            $('.draft-team-controls').find('[data-reserve-entry="1"]').removeClass('disabled');
        }

        function switchPaypalRadio() {
           $('#paymentTypeRadio').trigger('click');
        }

        var namespaceVerification = {
            requireVerify: requireVerify,
            continueFlow: continueFlow,
            confirmVerificationInit: confirmVerificationInit,
            enableDraftTeamButtons: enableDraftTeamButtons,
            switchPaypalRadio: switchPaypalRadio
        };

        window.DK.Util = $.extend({}, window.DK.Util, { Verification: namespaceVerification });

    }());
})();

jQuery.browser = $.extend({}, jQuery.browser, { msie: DK.Util.Browser.isBrowserIE() });