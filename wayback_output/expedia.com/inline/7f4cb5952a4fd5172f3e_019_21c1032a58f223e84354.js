(function (window) {
    if (!window.isAdblockerDisabled) {
        define('expads', [], function () {
            var displayFallbackImage = function (slotConfig) {
                    var element = document.querySelector(slotConfig.selector);
                    if (element !== null) {
                        if (typeof slotConfig.url === 'undefined' || slotConfig.url.length === 0) {
                            element.removeAttribute('data-src');
                            element.style.backgroundImage = '';
                        } else if (typeof(element.style.backgroundImage) === 'undefined' || element.style.backgroundImage.indexOf(slotConfig.url) === -1) {
                            element.setAttribute('data-src', slotConfig.url);
                            element.style.backgroundImage = 'url(' + slotConfig.url + ')';
                            element.style.backgroundRepeat = 'no-repeat';
                            element.style.backgroundSize = 'cover';
                            element.setAttribute('alt', slotConfig.altText);
                        }
                    }
                },
                loadActiveMarquee = function () {
                    var slots = window.expads.slots.MARQUEE.adDefault.adCalls[expads.slots.MARQUEE.adToLoad].slots,
                        slotKey;
                    for (slotKey in slots) {
                        if (slots.hasOwnProperty(slotKey)) {
                            displayFallbackImage(slots[slotKey]);
                        }
                    }
                };
            window.expads = window.expads || {};
            window.expads.initialize = window.expads.initialize || loadActiveMarquee;
            window.expads.refresh = window.expads.refresh || function (targetingObject, adToLoad) {
                    window.expads.slots.MARQUEE.adToLoad = adToLoad;
                    loadActiveMarquee();
                };
            return window.expads;
        });
    }
})(window);