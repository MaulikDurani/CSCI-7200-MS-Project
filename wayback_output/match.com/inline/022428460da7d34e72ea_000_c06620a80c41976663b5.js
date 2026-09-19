$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: '386zVytFvLF9f63G5rCm4CGSFLU3DbRGRutIuuFpGNyePKVcJizwwwhTxgwZFlrUvG0lmG0rZ+8GUNvT6tnLEn/+dzY2xVmZHNPUsRxFC93u+7I5tNGwdFdCt51LT3zy,MatchFD51DE89D449,13,47',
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
          xhr.setRequestHeader("X-M-CSRF", 'fciydznv0ZlAkPtx83fM4PgGa5C7joH0aKh3i9yc-cpuZle3mRe-xg2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });