/*<![CDATA[*/
var host = window.location.hostname,
    is_front = 1;

if ( true || is_front ) {
    var webvisor = false,
        webvisorUrls = [
            '/',
            '/support/help/api2',
            '/reseller/for-professionals',
            '^\/reseller',
            '^\/company\/privilegeclub',
            '^\/support',
            '^\/domain\/new',
            '^\/billing\/payment',
            '^\/choose\/domain',
            '^\/order\/',
            '^\/shopcart',
            '^\/vps\/',
            '^\/dedicated\/'
        ];

    if ( document.location.host == 'www.reg.ru' ) {

        webvisor = webvisorUrls.some(function( url ) {
            return document.location.pathname.match( new RegExp( url ) );
        });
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
                    var cid = w.yaCounter1379221.getClientID();

                    if ( cid ) {
                        setTimeout( function() {
                            $.ajax( {
                                url  : '/misc/save_metrika_data',
                                data : {
                                    client_id  : cid,
                                    counter_id : '1379221',
                                },
                            } );
                        }, 2 * 1000 );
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