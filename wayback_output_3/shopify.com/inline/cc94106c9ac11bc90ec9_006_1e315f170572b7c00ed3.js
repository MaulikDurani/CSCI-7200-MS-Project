(function() {
    var match = document.cookie && document.cookie.match('rodeo_token=([^; ]+)');
    if (match && window.analytics) {
      if (match[1] == '00000000-0000-0000-0000-000000000000') {
        window.analytics.track('redirect_rodeo_experiment', { redirect_rodeo_experiment: false });
      } else {
        window.analytics.track('redirect_rodeo_experiment', { redirect_rodeo_experiment: true });
      }
    }
  })();