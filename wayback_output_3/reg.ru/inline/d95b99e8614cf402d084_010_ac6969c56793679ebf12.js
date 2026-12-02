/*<![CDATA[*/
var host = window.location.hostname,
    is_front = 1;

if ( is_front ) {
    var webvisor = false;
        if ( document.location.host == 'www.reg.ru' && (
            document.location.pathname == '/' ||
            document.location.pathname == '/support/help/api2' ||
            document.location.pathname == '/domain/service/for_professionals' ||
            document.location.pathname.match( /^\/reseller/ ) ||
            document.location.pathname.match( /^\/company\/privilegeclub/ ) ||
            document.location.pathname.match( /^\/support/ )
        ) ) {
        webvisor = true;
    }

    (function (d, w, c) {
        (w[c] = w[c] || []).push(function() {
            try {
                w.yaCounter1379221 = new Ya.Metrika({
                        id:1379221,
                        webvisor:webvisor,
                        clickmap:true,
                        trackLinks:true,
                        accurateTrackBounce:true,
                        trackHash:true,
                        ecommerce:"dataLayer",
                        ut: 'noindex'
                });
                if ( typeof w.yaCounter1379221 !== 'undefined' ) {
                }
            } catch(e) { }
        });
        (w[c] = w[c] || []).push(function() {
            try {
                w.yaCounter4919539 = new Ya.Metrika({id:4919539});
            } catch(e) { }
        });
        var n = d.getElementsByTagName("script")[0],
            s = d.createElement("script"),
            f = function () { n.parentNode.insertBefore(s, n); };
        s.type = "text/javascript";
        s.async = true;
        s.src = (d.location.protocol == "https:" ? "https:" : "http:") + "//mc.yandex.ru/metrika/watch.js";

        if (w.opera == "[object Opera]") {
            d.addEventListener("DOMContentLoaded", f, false);
        } else { f(); }
    })(document, window, "yandex_metrika_callbacks");

}
/* ]]> */