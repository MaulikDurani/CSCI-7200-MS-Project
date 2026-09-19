if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: 'c82dfca97c52e7c0b8e0f9d572821a3707102c1b',
            environment: 'prd',
            ignoreErrors: [/SecurityError: Blocked a frame with origin.*/],
          });
        });
      }