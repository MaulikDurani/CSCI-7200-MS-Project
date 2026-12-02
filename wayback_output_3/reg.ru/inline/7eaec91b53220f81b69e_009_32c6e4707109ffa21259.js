/*<![CDATA[*/

    (function(cc){
        var ymIdCounter = 1379221;
        var gaCID = getGaCid();
        var ymCID = getYmCid();
        var isWebvisorOn = true;

        

        function getGaCid() {
            var match = document.cookie.match('(?:^|;)\\s*_ga=([^;]*)');
            var raw = match ? decodeURIComponent( match[1] ) : null;

            if ( raw ) {
                match = raw.match( /(\d+\.\d+)$/ );
            }
            var gacid = match ? match[1] : null;

            if ( gacid ) {
                return gacid;
            }
        }

        function getYmCid() {
            var match = document.cookie.match('(?:^|;)\\s*_ym_uid=([^;]*)');

            return match ? decodeURIComponent( match[1] ) : false;
        }
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
            (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

            try {
                ym(ymIdCounter, "init", {
                    id:ymIdCounter,
                    clickmap:true,
                    trackLinks:true,
                    accurateTrackBounce:true,
                    webvisor:isWebvisorOn,
                    trackHash:true,
                    ecommerce:"dataLayer",
                    triggerEvent: true,
                });

                

                document.addEventListener('yacounter' + ymIdCounter + 'inited', function() {
                })
            } catch (e) { }    })(window.currentClient);
/* ]]> */