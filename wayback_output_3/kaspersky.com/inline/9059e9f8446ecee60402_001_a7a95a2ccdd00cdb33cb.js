var url = window.location.href;
    var path = window.location.pathname;
    document.querySelector('link[rel=canonical]').setAttribute('href', url);
    for (var i = 0; i < document.querySelectorAll('link[hreflang]').length; i++) {
        var curHref = document.querySelectorAll('link[hreflang]')[i].getAttribute('href');
        document.querySelectorAll('link[hreflang]')[i].setAttribute('href', curHref + path);
    }