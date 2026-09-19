$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: 'jo4XtSyp+xv+UhKHpu7zTCzrYDBrNECKlA0KRoxsGJH98Wikxm2tDDc4t7WMvoa7Jp5IhyJy2QhXimFuCvH9XbsuCF5NsjbWdOVG43+EiLn4wa/pmy6rk9nUk3Xy0FV8,MatchFD51DE89D449,13,47',
        resolveUrl: function (url) {
            return url.replace('~/', '/');
        },
        resolveToSecureUrl: function (url) {
            return url.replace('~/', MatchCore.Application.SecureApplicationPath);
        },
        resolveImageUrl: function (url) {
            if (url != null && url != undefined) {
                return MatchCore.Application.ImageRoot + url;
            }

            return '';
        },
        resolveMediaUrl: function (url) {
            if (url != null && url != undefined) {
                return MatchCore.Application.MediaRoot + url;
            }

            return '';
        }
    };

    $jq.ajaxPrefilter(function (options, oOptions, xhr) {
        //only for relative requests
      if (options.url.indexOf('://') < 0) {
          xhr.setRequestHeader("X-M-CSRF", 'tiOSo_UoT8x30EJZyd5GkVy0V2imP6FdzRloSAVOM81Z9H99EVF-hg2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });