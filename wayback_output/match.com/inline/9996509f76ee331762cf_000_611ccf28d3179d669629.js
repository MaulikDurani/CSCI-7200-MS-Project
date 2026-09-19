$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: 'LRFeDJ5MlkTB29q1g8QH1n+f/zH09fcSQs+AasJzjaSuXJWpGBtQKleuL6hD1kQ8Kd5Z72vXq5zKbfkHiZ3Jx2iqhY2a7jYJ+ByVBc5k82q/CCoiAcKIlyjiWkDlApsh,MatchFD51DE89D449,13,47',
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
          xhr.setRequestHeader("X-M-CSRF", 'JMEpF45_nbtewnphv2mFxsEXtdC3DWyJGNJL1IhZ0ceP0TE9QeXYZQ2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });