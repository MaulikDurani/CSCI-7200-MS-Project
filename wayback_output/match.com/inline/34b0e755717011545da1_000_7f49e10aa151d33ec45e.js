$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: 'VHmiEVBFL21qPBGqAcq9sJdst1/7PNywpBkxm0Sa2/AJLQviz4+7Ols5Mlj/2IIIX9eZ8eNSjj8Y6VCvSFCQTPrl9mBBPzPWAs542h74Agm8HH4ahTke21jWkMRR65E2,MatchFD51DE89D449,13,47',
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
        xhr.setRequestHeader("M_CSRF", 'FHM_c3Rqq0cThVSHmfXFp5pZ-O9UzYql6MTeS46K_qORi2fHGcez0w2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });