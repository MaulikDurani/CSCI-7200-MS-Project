(function tealiumConfig(w) {
    
    w.ux = w.ux || {};
    w.ux.data = {
      ...(w.ux.data || {}),
    }

    w.ux.privacy = w.ux.privacy || {};
    w.ux.privacy.emulateUtag = true;
    w.ux.privacy.css = 'https://img6.wsimg.com/wrhs-next/7a036ff1bdfc6424f2f86aa65af7a135/consent-main.css';
    
    w.setTimeout(function() {
      var consentEl = document.createElement('script');
      consentEl.async = false;
      consentEl.src = 'https://img6.wsimg.com/wrhs-next/1692c1a6ea52e063c0a3cea19af9d06a/consent-main.js';
      consentEl.crossOrigin = 'anonymous';
      w.document.getElementsByTagName('script')[0].parentNode.appendChild(consentEl);
    }, 0);

    w.ux.data.utagData = {
      ...(w.ux.data.utagData || {}),
      ...{"app_name":"sales","pl_id":1,"pl_ga_account_id":"","urls":{}},
      timestamp: Date.now(),
      ...w.ux.utagconfig
    };
    w.utag_data = { ...(w.utag_data || {}), ...w.ux.data.utagData };
    w._gaDataLayer = w._gaDataLayer || [];
    w._gaDataLayer.push({ 'tcc.tealiumLoaded': true });
  
  })(window);