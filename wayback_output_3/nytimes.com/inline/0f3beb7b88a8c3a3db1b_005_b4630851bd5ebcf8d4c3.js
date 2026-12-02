(function() {
        var s = document.getElementsByTagName('script')[0];
        var mediaDotNet = 'https://contextual.media.net/bidexchange.js?cid=8CU2553YN&amp;https=1';
        var indexBid = 'https://js-sec.indexww.com/ht/p/183760-203795517182556.js';
        var gptScript = '//www.googletagservices.com/tag/js/gpt.js';
        var timeout = 300;

        function loadScript(tagSrc) {
            if (tagSrc.substr(0, 4) !== 'http') {
                var isSSL = 'https:' == document.location.protocol;
                tagSrc = (isSSL ? 'https:' : '') + tagSrc;
            }
            var scriptTag = document.createElement('script');
            scriptTag.type = 'text/javascript';
            scriptTag.async = true;
            scriptTag.src = tagSrc;
            s.parentNode.insertBefore(scriptTag, s);
        }

        function loadGPT() {
            if (!window.advBidxc.isAdServerLoaded) {
                loadScript(gptScript);
                window.advBidxc.isAdServerLoaded = true;
            }
        }

                    function testCookie(name) {
                var match = document.cookie.match(new RegExp(name + '=([^;]+)'));
                if (match) return match[1];
            }

                        if (testCookie('nyt-gdpr') === '1') {
                if (testCookie('NYT-T') !== 'out') {
                    loadScript(gptScript);
                }
                return;
            }
        
        window.advBidxc = window.advBidxc || {};
        window.advBidxc.renderAd = function () {};
        window.advBidxc.startTime = new Date().getTime();
        window.advBidxc.customerId = '8CU2553YN'; //Media.net Customer ID
        window.advBidxc.timeout = timeout;
        window.advBidxc.loadGPT = setTimeout(loadGPT, window.advBidxc.timeout);

                    // append index
            var a = document.createElement('script');
            a.type = 'text/javascript';
            a.async = true;
            a.src = indexBid;
            s.parentNode.insertBefore(a, s);
        
        // append media.net
        var b = document.createElement('script');
        b.type = 'text/javascript';
        b.async = true;
        b.src = mediaDotNet;
        s.parentNode.insertBefore(b, s);

                    // Load the ApsTag JavaScript Library
            !function(a9,a,p,s,t,A,g){if(a[a9])return;function q(c,r){a[a9]._Q.push([c,r])}a[a9]={init:function(){q('i',arguments)},fetchBids:function(){q('f',arguments)},setDisplayBids:function(){},targetingKeys:function(){return[]},_Q:[]};A=p.createElement(s);A.async=!0;A.src=t;g=p.getElementsByTagName(s)[0];g.parentNode.insertBefore(A,g)}('apstag',window,document,'script','//c.amazon-adsystem.com/aax2/apstag.js');

            window.apstag.init({
                pubID: '3030',
                adServer: 'googletag'
            });
        
            })();