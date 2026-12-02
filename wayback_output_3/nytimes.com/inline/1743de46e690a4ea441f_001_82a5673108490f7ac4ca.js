if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '1e98dad5965173b9f1f3050b4f1ef79283943ceb',
            environment: 'prd',
            ignoreErrors: [/SecurityError: Blocked a frame with origin.*/],
          });
        });
      }