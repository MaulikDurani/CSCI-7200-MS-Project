if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '8fd59bf58c4b56948160ee2bfb20832cb969e0bd',
            environment: 'prd',
            ignoreErrors: [/SecurityError: Blocked a frame with origin.*/],
          });
        });
      }