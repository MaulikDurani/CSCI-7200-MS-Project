/*<![CDATA[*/
    $(function() {
        if ( window.Ya && window.Ya.share )
            if ( typeof window.Ya.share == 'function' )
                return;

        if ( window.currentClient && window.currentClient.browser == 'ie' && window.currentClient.version <= 9 ) {
            return;
        }

        if ( window.ifshare == undefined ) {
            window.ifshare = 1;
            var d = document, s = d.createElement('script'), g = 'getElementsByTagName';
            s.type = 'text/javascript'; s.charset='UTF-8'; s.async = false; s.defer = true;
            s.src = ('https:' == window.location.protocol ? 'https' : 'http')  + '://yandex.st/share/share.js';
            var h=d[g]('body')[0];
            h.appendChild(s);
        }
    });

    $(window).on('load', function(){
        $('.b-share__link').attr('rel', 'nofollow noreferrer noopener');
    });
/*]]>*/