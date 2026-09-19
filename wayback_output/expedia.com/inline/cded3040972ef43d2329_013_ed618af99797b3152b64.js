/* Minimal DCTK interface before it's fully loaded */
    var dctk = window.dctk || {};
    if (!dctk.enabled) {
        dctk.enabled = true;
        dctk._createOnQueueStrategy = function () {
            var strategy = function (callback) { strategy._queue.push(callback); };
            strategy._queue = [];
            return strategy;
        };
        dctk.onReady = dctk._createOnQueueStrategy();
    }