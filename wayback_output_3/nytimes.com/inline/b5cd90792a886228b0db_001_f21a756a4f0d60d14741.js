if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '1dfc6062dae5039ea5117d5ecef48532223fe01a',
            environment: 'prd',
            ignoreErrors: [/SecurityError: Blocked a frame with origin.*/],
          });
        });
      }