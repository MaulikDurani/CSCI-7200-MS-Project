(function(){
    function getParam(key){
      var match = window.location.href.match('[?&]' + key + '=([^&]+)');
      return match ? match[1] : "";
    }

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
          'http_code': '200',
          'is_adwords': !!getParam('gclid'),
          'itcat': getParam('itcat'),
          'itterm': getParam('itterm'),
          'utm_campaign': getParam('utm_campaign'),
          'utm_content': getParam('utm_content'),
          'utm_medium': getParam('utm_medium'),
          'utm_source': getParam('utm_source'),
          'utm_term': getParam('utm_term'),
          'canonical_url': 'https://www.shopify.com',
          'environment': 'production',
          'experiment_variation_id': '17592031605:17613091486',
          'page_language': 'en',
          'user_language': navigator.language,
          'page_category': 'Shopify Overview',
          'page_group': 'all',
          'page_subtopic': '',
          'page_topic': 'homepage',
          'page_variation': getParam('dest'),
          'affiliate': getCookie('source')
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
    analytics.load(config);
    analytics.page();
  })();