if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: 'f4241831ca56f67c2a15ae65e734fffa01a5f86a',
            environment: 'prd',
            beforeSend: function(evt, hint) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(hint.originalException && hint.originalException.stack || '')) return null;
              return evt;
            },

            initialScope: (scope) => {
              scope.setTags({ 'nyt.route': 'homepage' });

              // Set user info into scope - get the id from nyt-a cookie
              const id = /nyt-a=(.*?)(;|$)/.exec(document.cookie);
              if (id !== null) scope.setUser({ id: id[1] });

              return scope;
            },

            integrations: [
              window.Sentry.browserTracingIntegration({
                
                enableInp: true,
              }),
            ],
          });
        });
      }