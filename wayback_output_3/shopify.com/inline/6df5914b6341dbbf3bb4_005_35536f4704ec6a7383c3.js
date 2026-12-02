function getCookie(cookieName) {
    var regexp = new RegExp('(?:^|; )' + cookieName + '=([^;]*)(?:$|; )');
    var match = document.cookie.match(regexp);
    return match ? decodeURIComponent(match[1]) : "";
  }

  function getUrlParams(key){
    var match = window.location.href.match('[?&]' + key + '=([^&]+)');
    return match ? match[1] : "";
  }

  function checkMobile() {
    testString = navigator.userAgent || navigator.vendor || window.opera;
    regex = /(android|iphone|ipad|mobile|phone|mobi|blackberry)/i;
    return regex.test(testString) ? "mobile" : "desktop";
  }

  var utag_data = {
      "affiliate"                : "",
      "blog_id"                  : "",
      "blog_category"            : "",
      "canonical_url"            : "https://www.shopify.com",
      "compliance_zone"          : "ccpa",
      "continent_code"           : "NA",
      "country_code"             : "US",
      "currency_code"            : "USD",
      "display_cookies_notice"   : "false",
      "environment"              : "production",
      "experiment_variation_id"  : "signup_code_red_holdout:exposure",
      "http_code"                : "200",
      "is_new_user"              : "",
      "itcat"                    : getUrlParams('itcat'),
      "itterm"                   : getUrlParams('itterm'),
      "language"                 : "en",
      "last_shop_domain"         : getCookie('last_shop'),
      "last_shop_id"             : "",
      "opt_in"                   : "",
      "page_category"            : "Shopify Overview",
      "page_group"               : "all",
      "page_language"            : "en",
      "page_name"                : location.pathname,
      "page_subtopic"            : "",
      "page_title"               : document.title,
      "page_topic"               : "homepage",
      "page_url"                 : location.toString(),
      "page_variation"           : getUrlParams('dest'),
      "project"                  : "Shopify",
      "site_country_code"        : "US",
      "site_domain"              : "www.shopify.com",
      "site_display_format"      : checkMobile(),
      "tealium_event"            : "page_view",
      "user_language"            : navigator.language,
      "user_token"               : getCookie('_shopify_y'),
      "utm_campaign"             : getUrlParams('utm_campaign'),
      "utm_content"              : getUrlParams('utm_content'),
      "utm_medium"               : getUrlParams('utm_medium'),
      "utm_source"               : getUrlParams('utm_source'),
      "utm_term"                 : getUrlParams('utm_term'),
      "path_prefix"              : ""
  };

  (function(a,b,c,d){
    a='//tags.tiqcdn.com/utag/shopify/main/prod/utag.js';
    b=document;c='script';d=b.createElement(c);d.src=a;d.type='text/java'+c;d.async=true;
    a=b.getElementsByTagName(c)[0];a.parentNode.insertBefore(d,a);
  })();