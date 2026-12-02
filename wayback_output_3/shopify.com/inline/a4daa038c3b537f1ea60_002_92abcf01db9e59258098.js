(function(){
    function getCookie(cookieName) {
      var regexp = new RegExp('(?:^|; )' + cookieName + '=([^;]*)(?:$|; )');
      var match = document.cookie.match(regexp);
      return match ? decodeURIComponent(match[1]) : "";
    }

    var config = {
      'Trekkie': {
        'appName': 'brochure',
        'defaultAttributes': {
          'locale': 'en',
          'page_purpose': 'Shopify Overview',
          'http_code': '200',
          'page_english_url': 'https://www.shopify.com/',
          'env_name': 'production',
          'user_language': navigator.language,
          'page_name': 'shopify:home',
          'env_currency': 'USD',
          'experiment_variation_id': '',
          'page_topic': 'homepage',
          'page_subtopic': '',
          'affiliate': getCookie('source'),
          'page_owner': 'all'
        }
      }
    };

    var trekkie_version = '2019.08.08';
    var analytics = window.analytics = window.analytics || [];

    if (analytics.integrations) {
      return;
    }

    analytics.methods = [
      'identify',
      'page',
      'ready',
      'track',
    ];
    analytics.factory = function(method) {
      return function() {
        var args = Array.prototype.slice.call(arguments);
        args.unshift(method);
        analytics.push(args);
        return analytics;
      };
    };
    for (var i = 0; i < analytics.methods.length; i++) {
      var key = analytics.methods[i];
      analytics[key] = analytics.factory(key);
    }
    analytics.load = function(config) {
      analytics.config = config;
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.onerror = function(e) { (new Image()).src = 'https://v.shopify.com/internal_errors/track?error=trekkie_load'; };
      script.async = true;
      script.src = 'https://cdn.shopify.com/s/javascripts/tricorder/trekkie.' + config.Trekkie.appName + '.min.js?v=' + trekkie_version;
      var first = document.getElementsByTagName('script')[0];
      first.parentNode.insertBefore(script, first);
    };

    analytics.ready(function(){
      var $msidLinks = document.querySelectorAll("[data-msid=true]");
      var msidParam = window.analytics.trekkie.defaultAttributes.microSessionId;

      if ($msidLinks.length === 0) return;

      for (var j = 0; j < $msidLinks.length; j++) {
        $msidLinks[j].addEventListener('click', appendMSID);
      }

      function appendMSID(event) {
        $link = event.currentTarget;
        var urlParts = new URL($link.href);
        urlParts.searchParams.set('shpxid', msidParam);
        $link.setAttribute('href', urlParts.toString());
      }

    });

    analytics.load(config);
    analytics.page();
  })();