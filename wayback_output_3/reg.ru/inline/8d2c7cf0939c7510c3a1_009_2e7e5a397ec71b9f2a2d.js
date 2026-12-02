var host = window.location.hostname,
    is_front_ru = 1;

if ( is_front_ru ) {
    function SetCookieMS(cookieName,cookieValue,nMS) {
    var today = new Date();
    var expire = new Date();
    if (nMS==null || nMS==0) nMS=1;
        expire.setTime(today.getTime() + nMS);
        document.cookie = cookieName+"="+escape(cookieValue)+";expires="+expire.toGMTString()+";path=/;domain=.reg.ru";
        return true;
    }
    function ReadCookieMS(cookieName) {
        var re = new RegExp('[; ]'+cookieName+'=([^\\s;]*)');
        var sMatch = (' '+document.cookie).match(re);
        if (cookieName && sMatch) return unescape(sMatch[1]);
        return '';
    }
    if (ReadCookieMS('CIDMetrika')!='Yes'){
        setTimeout(function () {
            ga(function (tracker) {
            var clientId = tracker.get('clientId');
            var yaParams = {"clientid": clientId};
            try {
                yaCounter1379221.params(yaParams);
                if ( Site.Analytics.IsEnabled.google ) {
                    ga('send', 'event', 'Metrika', 'CID', {
                        'nonInteraction': 1,
                        'dimension12': clientId,
                        'dimension13': '(not set)'
                    });
                }
                SetCookieMS('CIDMetrika','Yes',1799000);
            } catch(e) {
                if ( Site.Analytics.IsEnabled.google ) {
                    ga('send', 'event', 'Metrika', 'CID-error', {'nonInteraction': 1});
                }
            }
        });
        }, 1900);
    } else {
        SetCookieMS('CIDMetrika','Yes',1800000);
    }
}