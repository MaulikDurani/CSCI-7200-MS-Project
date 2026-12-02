let gtm_id = '';
        if (location.hostname.indexOf('test') >= 0 || location.hostname.indexOf('localhost') >= 0) {
          if (location.hostname.indexOf('sportsbook') >= 0) {
            gtm_id = 'GTM-P6MFJW8';
            window.ET_VARS = {
              OMNOM_API_URL : 'https://api.draftkingstest.com/events/v1/stream',
              APP_ID : 'sbweb',
              ENVIRONMENT : 'test'
            };
          } else if (location.hostname.indexOf('goldennuggetcasino') >= 0) {
            gtm_id = 'GTM-WMNV9HD';
          } else if (location.hostname.indexOf('casino') >= 0) {
            gtm_id = 'GTM-55GLGBM';
          } else if (location.hostname.indexOf('marketplace') >= 0 || '/' === '/marketplace-welcome') {
            gtm_id = 'GTM-KL26TXL';
          } else {
            gtm_id = 'GTM-KQKVSN';
          }
        } else if (location.hostname.indexOf('preprod') >= 0) {
          if (location.hostname.indexOf('sportsbook') >= 0) {
            gtm_id = 'GTM-MKP8LTL';
            window.ET_VARS = {
              OMNOM_API_URL : 'https://api.draftkingspreprod.com/events/v1/stream',
              APP_ID : 'sbweb',
              ENVIRONMENT : 'preprod'
            };
          } else if (location.hostname.indexOf('goldennuggetcasino') >= 0) {
            gtm_id = 'GTM-P8TT3CV';
          } else if (location.hostname.indexOf('casino') >= 0) {
            gtm_id = 'GTM-W2Q845S';
          } else if (location.hostname.indexOf('marketplace') >= 0 || '/' === '/marketplace-welcome') {
            gtm_id = 'GTM-NVCTXDZ';
          } else {
            gtm_id = 'GTM-KTBZB8';
          }
        } else {
          if (location.hostname.indexOf('sportsbook') >= 0) {
            gtm_id = 'GTM-MBNM8KL';
            window.ET_VARS = {
              OMNOM_API_URL : 'https://api.draftkings.com/events/v1/stream',
              APP_ID : 'sbweb',
              ENVIRONMENT : 'production'
            };
          } else if (location.hostname.indexOf('goldennuggetcasino') >= 0) {
            gtm_id = 'GTM-5D7SWDB';
          } else if (location.hostname.indexOf('casino') >= 0) {
            gtm_id = 'GTM-P6JN7ML';
          } else if (location.hostname.indexOf('marketplace') >= 0 || '/' === '/marketplace-welcome') {
            gtm_id = 'GTM-52M53GM';
          } else {
            gtm_id = 'GTM-5SJK66';
          }
        };
        if (window.hasOwnProperty('ET_VARS')) {
          window.ET_VARS['MAX_TIME_IN_QUEUE_IN_MS'] = 5000;
        } else {
          window.ET_VARS = {
            MAX_TIME_IN_QUEUE_IN_MS: 5000,
          }
        }
        (function(w,d,s,l,i){
      const skipped_agents_raw = "Chrome-Lighthouse";
      const skipped_agents = skipped_agents_raw.split(",");
      let matched;
      for (let agent of skipped_agents) {
        let cleaned_agent = agent.trim();
        if (navigator.userAgent.indexOf(cleaned_agent) > -1 && !matched && window.location.search.indexOf('dk_debug') === -1) {
          matched = true;
        }
      }
      if ( matched )
        return;

      w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});w[l].push({'event': 'gatsby-landing-page'});
    var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    }
    )(window,document,'script','dataLayer', gtm_id)