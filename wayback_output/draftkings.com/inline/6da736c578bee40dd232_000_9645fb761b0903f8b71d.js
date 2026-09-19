const is_test = location.hostname.indexOf('test') >= 0 || location.hostname.indexOf('localhost') >= 0;
        const gtm_id = '/' === '/sportsbook' || location.hostname.indexOf('sportsbook') >= 0 ?
        is_test ? 'GTM-P6MFJW8' : 'GTM-MBNM8KL' :
        (location.hostname.indexOf('casino') >= 0 ?
        is_test ? 'GTM-55GLGBM' : 'GTM-P6JN7ML' :
        is_test ? 'GTM-KQKVSN' : 'GTM-5SJK66');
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