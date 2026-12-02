(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','//www.google-analytics.com/analytics.js','ga');

var host = window.location.hostname,
    is_side  = 0,
    is_front = 1;

if ( is_side ) {
    ga('create', 'UA-3380909-19', 'auto');
    ga('send', 'pageview');
}
else if ( is_front ) {
    ga('create', 'UA-3380909-1', 'auto', {'allowLinker': true});
    var match                     = document.cookie.match('(?:^|;)\\s*_ga=([^;]*)'),
        raw                       = (match) ? decodeURIComponent(match[1]) : null,
        isOrganic                 = document.referrer && document.referrer.match( /^https?:\/\/(?:[^\/]*\.|)(?:yandex|google|rambler|bing|go\.mail)\./ ),
        isNewOrganicUserInSupport = isOrganic && !match && window.location.pathname.match('/support/') && !document.location.search.match( 'utm_' );
    var nameCookieGA              = 'regru_staff';
    var matches                   = document.cookie.match(new RegExp(
        "(?:^|; )" + nameCookieGA.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    var cookieGA                  = matches ? decodeURIComponent(matches[1]) : undefined;

    if ( raw ) {
        match = raw.match(/(\d+\.\d+)$/);
    }
    var gacid = match ? match[1] : null;

    ga(function(tracker) {ga('set', 'dimension5', tracker.get('clientId'));});

    ga('require', 'displayfeatures');

    if(cookieGA !== undefined) {
        ga('set', 'dimension20', 'regrustaff');
    }

    var linker_hosts = [
        'spasibo.reg.ru'
    ];

    ga('require', 'linker');
    ga('linker:autoLink', linker_hosts);

    ga('set', 'dimension1', 'Guest');
    


    if ( isOrganic && ~document.location.search.indexOf( 'rid=' ) ) {
        ga('set', 'dimension15', 'notorganic');
    }



    if ( Site.Analytics.Ecommerce ) {
        ga('require', 'ec');
        Site.Analytics.Ecommerce.send('addImpression', 'list');
    }
    if ( isNewOrganicUserInSupport ) {
        ga('set', 'dimension18', 'organic-support');
    }

    ga('require', 'GTM-KWGJ8N8');
    ga('require', 'GTM-NZSR7GF');
    ga('require', 'GTM-K856VNF');

    ga('send', 'pageview', {'hitCallback':
        function () {
            Site.Analytics.IsEnabled.google = true;
            Site.Analytics.Callbacks.google.forEach( function(item) {
                item();
            });
            Site.Analytics.IsEnabled.ecommerce = !! Site.Analytics.Ecommerce;

        }
    });
}