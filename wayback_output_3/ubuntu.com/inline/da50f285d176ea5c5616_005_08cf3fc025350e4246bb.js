// detect the user's browser's language setting
      var detectLanguage = function () {
        var lang = window.navigator.languages ? window.navigator.languages[0] : null;
        lang = lang || window.navigator.language ||
        window.navigator.browserLanguage || window.navigator.userLanguage;

        if (lang && lang.length) {
          return lang;
        } else {
          return null
        }
      };