if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '9d495c2e674d3c649f4a98af12a11ed313388696',
            environment: 'prd',
            beforeSend: function(e, v) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(v.originalException && v.originalException.stack || '')) return null;
              return e;
            }  
          });
        });
      }