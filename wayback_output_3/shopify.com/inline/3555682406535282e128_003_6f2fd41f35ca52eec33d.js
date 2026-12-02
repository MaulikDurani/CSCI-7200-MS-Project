(function(){
    var config = {
      'Trekkie': {
        'appName': 'brochure'
      },
      'Multitrack': {},
      'Optimizely': {},
      'Performance': {
        'navigationTimingApiMeasurementsEnabled': true,
        'navigationTimingApiMeasurementsSampleRate': 0.01
      }
    };
    var trekkie_version = '2016.08.11.1';
    var analytics = window.analytics = window.analytics || [];
    if (analytics.initialize) {
      return;
    }
    analytics.methods = [
      'trackSubmit',
      'trackClick',
      'trackLink',
      'trackForm',
      'pageview',
      'identify',
      'initialize',
      'group',
      'track',
      'ready',
      'alias',
      'page',
      'once',
      'off',
      'on'
    ];
    analytics.factory = function(method){
      return function(){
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
    analytics.load = function(config){
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = '//cdn.shopify.com/s/javascripts/trekkie.' + config.Trekkie.appName + '.min.js' + '?v=' + trekkie_version;
      var first = document.getElementsByTagName('script')[0];
      first.parentNode.insertBefore(script, first);
      analytics.initialize(config);
    };
    analytics.SNIPPET_VERSION = '3.0.1';
    analytics.load(config);
    analytics.page();
  })();