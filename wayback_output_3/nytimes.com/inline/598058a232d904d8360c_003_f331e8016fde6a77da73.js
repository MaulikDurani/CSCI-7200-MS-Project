if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: 'e75f5eceb6142e8ccc3e43fc79878bf33708817e',
            environment: 'prd',
            beforeSend: function(evt, hint) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(hint.originalException && hint.originalException.stack || '')) return null;
              return evt;
            },
            
            beforeSendTransaction(evt) {
              evt.transaction = 'homepage';
              return evt;
            },
          });
        });
      }