if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '2acecd35078d30b929c02a888ede06f143a469c0',
            environment: 'prd',
            ignoreErrors: [/SecurityError: Blocked a frame with origin.*/],
          });
        });
      }