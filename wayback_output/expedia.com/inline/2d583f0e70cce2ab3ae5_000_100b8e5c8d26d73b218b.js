(function _enableTarget() {
            if (location.search.match(/[?&]enableTarget=true(&|$)/)) {
                var script = document.createElement('script');
                script.src = '//a.travel-assets.com/datacapture/2/js/target.js';
                document.write(script.outerHTML); // Load the script synchronously
            }
        })();