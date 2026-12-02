
    (function(exports) {
        'use strict';

        exports.getRealNow = (function(p, ts) {
            var start = (p && p.timing && p.timing.responseStart) || Date.now();
            function getRealNow() {
                return ts + (Date.now() - start);
            };
            getRealNow.startedAt = (new Date()).getTime();
            getRealNow.realStartedAt = getRealNow();
            return getRealNow;
        })(window.performance, 1635912105000);
    })(window.Tumblr || (window.Tumblr = {}));
