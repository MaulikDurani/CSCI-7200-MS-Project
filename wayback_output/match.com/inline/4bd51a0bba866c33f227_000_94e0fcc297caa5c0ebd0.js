$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: '1jSR2O7733ix+nh7JhpXg2AUx0f5ksRU2kV131NntXW9nXQulWcsLTRu9ewWOf7w1tOcLmwyYghxI01BvTyGRtmtDr0uRQMMLhOQERwMWt7TNQJXtuoLuNm1HuAmRREG,MatchFD51DE89D449,13,47',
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
          xhr.setRequestHeader("X-M-CSRF", 'mJpxkQEOiGeDJQCh51-AAEbyMGePe9arE-D6PhG3xgC2JYmLfha9Ww2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });