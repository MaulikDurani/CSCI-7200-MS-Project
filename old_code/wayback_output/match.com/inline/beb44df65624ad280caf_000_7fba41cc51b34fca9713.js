$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: 'FoNoN9wyFTicNIotSx3tPXPCqFzhZRxAU7uFgwzqIP/nCI4eg/5hWefjfUq7DkjFtMHv0YKTGCJpCMELs+3RVoxYGqcN1HGtGxCp5qd0jUaIZyNN9JF1eJVDWwi1upOJ,MatchFD51DE89D449,13,47',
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
          xhr.setRequestHeader("X-M-CSRF", 'kNDpGjwY37hG3i0RH0xxznyru6LQ45ds6goKTuxmqaW5riyLdUiZzQ2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });