(function() {
            var s = document.getElementsByTagName("script")[0];
            var mediaDotNet = 'https://contextual.media.net/bidexchange.js?cid=8CU2553YN&amp;https=1';
            var indexBid = 'https://js-sec.indexww.com/ht/p/183760-203795517182556.js';
            var timeout = 300;

            function loadScript(tagSrc) {
                if (tagSrc.substr(0, 4) !== 'http') {
                    var isSSL = 'https:' == document.location.protocol;
                    tagSrc = (isSSL ? 'https:' : '') + tagSrc;
                }
                var scriptTag = document.createElement('script'),
                    placeTag = document.getElementsByTagName("script")[0];
                scriptTag.type = 'text/javascript';
                scriptTag.async = true;
                scriptTag.src = tagSrc;
                s.parentNode.insertBefore(scriptTag, s);
            }

            function loadGPT() {
                if (!window.advBidxc.isAdServerLoaded) {
                    loadScript('//www.googletagservices.com/tag/js/gpt.js');
                    window.advBidxc.isAdServerLoaded = true;
                }
            }

            window.advBidxc = window.advBidxc || {};
            window.advBidxc.renderAd = function () {};
            window.advBidxc.startTime = new Date().getTime();
            window.advBidxc.customerId = "8CU2553YN"; //Media.net Customer ID
            window.advBidxc.timeout = 300;
            window.advBidxc.loadGPT = setTimeout(loadGPT, window.advBidxc.timeout);

            // append index
            var a = document.createElement("script");
            a.type = "text/javascript";
            a.async = true;
            a.src = indexBid;
            s.parentNode.insertBefore(a, s);

            // append media.net
            var b = document.createElement("script");
            b.type = "text/javascript";
            b.async = true;
            b.src = mediaDotNet;
            s.parentNode.insertBefore(b, s);
        })();