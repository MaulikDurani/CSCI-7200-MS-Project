(function(window, undefined) {
    var experiments = {}

    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.experiments = window.expads.configuration.experiments || {};
    window.expads.configuration.experiments = experiments;

    define('adtoolkit/experiments', function() {
      return window.expads.configuration.experiments;
    });
  })(window);