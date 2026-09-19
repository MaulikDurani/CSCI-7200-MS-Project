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

    
    !function(){var e=document.cookie.match(/AMCV_[^=]*=([^;]*)/)&&RegExp.$1,t=(e&&decodeURIComponent(e)||"").match(/MCMID\|([^|]*)/)&&RegExp.$1;if(!t){var a=document.createElement("script");a.src="//a.travel-assets.com/datacapture/2/js/visitor-id.js",document.getElementsByTagName("script")[0].appendChild(a)}}();