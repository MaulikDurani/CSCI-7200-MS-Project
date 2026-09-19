$jq.namespace('MatchCore');

    MatchCore.Application = {
        ApplicationPath: '/',
        SecureApplicationPath: 'https://www.match.com/',
        ImageRoot: 'https://secureimages.match.com/match/',
        MediaRoot: 'https://av1.match.com/match/',
        FBAppID: '114828211898596',
        CpServer: 'https://securecp.match.com/',
        CultureCode: 'en-US',
        AnonToken: 'JUzyCJTZZ81SCOqEQfxj7cja9/yc3RqaNgFUb2PDJ0bjfsAVxwTKPqWGxjqYhSL044x9b+kHii1zgp9ii+59Q4sPnI2jvT/T8tkE0YO9Tz/zJjAvmhnK24pANdbsVM0I,MatchFD51DE89D449,13,47',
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
          xhr.setRequestHeader("X-M-CSRF", 'Zoh9GGC3lZ2UjjPqqeIbkLYl1ke1tQhMdkYkpG4JQQkTbA87QVt3bA2');
        xhr.setRequestHeader("X-Requested-By", "legacy");
      }
    });