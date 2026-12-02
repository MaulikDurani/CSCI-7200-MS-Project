if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '904fa524584c12e6141c7fa5ffb791bbc95f2eb6',
            environment: 'prd',
            beforeSend: function(e, v) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(v.originalException && v.originalException.stack || '')) return null;
              return e;
            }  
          });
        });
      }