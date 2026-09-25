function getCookieValue(cookieName) {
        let value = '; ' + document.cookie;
        let parts = value.split('; ' + cookieName + '=');
        if (parts.length === 2) return parts.pop().split(';').shift();
      }
      var PC_1_0Cookie = getCookieValue('PC_1_0');

      var cookieExists = PC_1_0Cookie ? PC_1_0Cookie : null;
      var localeExists = decodeURIComponent(cookieExists).match('(^||)\s*locale\s*=\s*([^|]+)');

      var language = localeExists ? localeExists.pop().substring(0,2).toLowerCase() : null;

      var pageLanguageAttribute = document.querySelector('html').getAttribute('lang')
      var pageLanguage = pageLanguageAttribute ? pageLanguageAttribute.substring(0,2).toLowerCase() : null

      if('https://www.chase.com/espanol' && pageLanguage && (pageLanguage === "en" || pageLanguage === "es") && language && (language === "en" || language === "es") && language !== pageLanguage) {
        window.location.href = 'https://www.chase.com/espanol';
      }