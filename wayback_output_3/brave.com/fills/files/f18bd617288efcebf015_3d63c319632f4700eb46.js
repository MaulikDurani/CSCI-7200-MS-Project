function abcAutoRedirectPolylang() {
  var pll_language = abcGetCookieValue("pll_language");
  var cookiesAreEnabled = abcCookiesEnabled();
  if (cookiesAreEnabled == 1) {
  // if (cookiesAreEnabled == 1 && pll_language == "") {
    var language =
      (navigator.languages && navigator.languages[0]) || // Chrome / Firefox
      navigator.language || // All browsers
      navigator.userLanguage; // IE <= 10
    language = language.substring(0, 2);
    var langCodes = [
      "af",
      "ar",
      "as",
      "az",
      "az",
      "be",
      "bg",
      "bn",
      "bo",
      "bs",
      "ca",
      "ku",
      "cs",
      "cy",
      "da",
      "de",
      "dz",
      "el",
      "eo",
      "es",
      "et",
      "eu",
      "fa",
      "fi",
      "fr",
      "gd",
      "gl",
      "gu",
      "he",
      "hi",
      "hr",
      "hu",
      "hy",
      "id",
      "is",
      "it",
      "ja",
      "jv",
      "ka",
      "kk",
      "km",
      "kn",
      "ko",
      "lo",
      "lt",
      "lv",
      "mk",
      "ml",
      "mn",
      "mr",
      "ms",
      "my",
      "nb",
      "ne",
      "nl",
      "nn",
      "oc",
      "pa",
      "pl",
      "ps",
      "pt",
      "ro",
      "ru",
      "si",
      "sk",
      "sl",
      "sq",
      "sr",
      "sv",
      "ta",
      "ty",
      "te",
      "th",
      "tl",
      "tr",
      "tt",
      "ug",
      "uk",
      "ur",
      "uz",
      "vi",
      "zh"
    ];
    var langIndex = langCodes.indexOf(language);
    if (
      // pll_language != language &&
      // pll_language == "" &&
      langIndex != -1 &&
      language != "en" &&
      language != undefined &&
      language != ""
    ) {
      let langSelect = document.getElementById("lang_choice_polylang-2");
      var langSelectTranslationMatchLang = false;
      if (langSelect) {
        for (i = 0; i < langSelect.options.length; i++) {
          if (langSelect.options[i].value == language) {
            langSelectTranslationMatchLang = true;
          }
        }
      }
      if (langSelectTranslationMatchLang) {
        var langUrl = "";
        var langUrlEnglish = "";
        if (typeof urls_polylang2 != "undefined") {
          if (urls_polylang2["en"] && urls_polylang2["en"] != undefined) {
            langUrlEnglish = urls_polylang2["en"];
          }
          if (urls_polylang2[language] && urls_polylang2[language] != undefined) {
            langUrl = urls_polylang2[language];
          }
        } else {
          // --- pll language switcher in widget ---
          jQuery("li.lang-item a").each(function(index) {
            if (jQuery(this).attr("lang") == "en-EN") {
              langUrlEnglish = jQuery(this).attr("href");
            }
            if (
              jQuery(this).attr("lang") ==
              language + "-" + language.toUpperCase()
            ) {
              langUrl = jQuery(this).attr("href");
            }
          });
        }
        let currentURL = encodeURI(jQuery(document)[0].URL);   
        let getRefCode = function () {
          if (/ref=[A-Za-z]{3}-?[0-9]{3}/i.test(location.search)) {
              return location.search.match(/ref=([A-Za-z]{3}-?[0-9]{3})/i)[1]
          } else if (/^\/[A-Za-z]{3}-?[0-9]{3}\/?$/i.test(location.pathname) && location.pathname.length == 6) {
              return location.pathname.substr(1)
          }
        }
        let refCode = getRefCode();
        var qs = '';
        if(refCode){
          qs = '?ref='+refCode;
        }
        if (encodeURI(langUrlEnglish) == currentURL || 
            encodeURI(langUrlEnglish + qs) == currentURL) {
          if (
            langUrl != undefined &&
            langUrl != "" &&
            encodeURI(langUrl) != currentURL
          ) {
            if (refCode && currentURL.indexOf('?') != -1 && langUrl.indexOf('?') == -1) {
              langUrl = langUrl + qs;
            }
            window.location.replace(langUrl);             
          }
        }
      }
    }
  }
}
abcAutoRedirectPolylang();
function abcGetCookieValue(a) {
  var b = document.cookie.match("(^|[^;]+)\\s*" + a + "\\s*=\\s*([^;]+)");
  return b ? b.pop() : "";
}
function abcCookiesEnabled() {
  var i, j, cookies, found;
  document.cookie = "testcookiesenabled=1";
  for (i = 0; i < 2; i++) {
    found = false;
    cookies = document.cookie.split(";");
    j = cookies.length;
    while (j--) {
      while (cookies[j].charAt(0) == " ") {
        cookies[j] = cookies[j].substring(1);
      }
      if (cookies[j].indexOf("testcookiesenabled=") == 0) {
        found = true;
        break;
      }
    }
    if (!found) {
      return i;
    }
    document.cookie =
      "testcookiesenabled=; expires=Thu, 01 Jan 1970 00:00:01 GMT";
  }
}
