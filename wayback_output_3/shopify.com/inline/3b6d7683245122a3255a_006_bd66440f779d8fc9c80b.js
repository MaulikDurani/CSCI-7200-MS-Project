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
          'page_owner': 'all',
          'path_prefix': ''
        },
        'isServerSideCookieWritingEnabled': true
      },
      'CrossDomainTracking': {},
    };

    var trekkie_version = '2020.10.21';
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
      script.onerror = function() {
        if (window.bugsnagClient) {
          window.bugsnagClient.notify('Failed to load Trekkie.');
        }
      };
      script.async = true;
      script.src = 'https://cdn.shopify.com/s/javascripts/tricorder/trekkie.' + config.Trekkie.appName + '.min.js?v=' + trekkie_version;
      var first = document.getElementsByTagName('script')[0];
      first.parentNode.insertBefore(script, first);
    };

    analytics.ready(function(){
      const logExperimentAssignment = (experiment, variant, start_date) => {
        if (window.analytics.trekkie.defaultAttributes.microSessionId) {
          window.analytics.track('monorail://experiments_dotcom_assign/3.0', {
            uniqToken: window.analytics.trekkie.defaultAttributes.uniqToken,
            visitToken: window.analytics.trekkie.defaultAttributes.visitToken,
            microSessionId: window.analytics.trekkie.defaultAttributes.microSessionId,
            page_url: window.location.href,
            source_app: 'brochure2',
            experiment_handle: experiment,
            variation_name: variant,
            experiment_start_at: start_date,
          });
        }
      }

    });

    analytics.load(config);
    analytics.page();
  })();