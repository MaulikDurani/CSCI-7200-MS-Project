// register PAGES USABLE metric as depending on the gcwForm script executing and available
        require('gcwForm', function(gcwForm) {
            ewe_performance.markPageUsable();
            if (console && typeof console.timeStamp === 'function') {
            console.timeStamp("mark page usable");
            }
        });