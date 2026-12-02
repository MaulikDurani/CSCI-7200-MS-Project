(function () {
  function loadTealium() {
    if (!window.utag_data) { window.utag_data = {}; };
    window.utag_data.app_name = "sales";
    window.utag_data.pl_id = 1;
    window.utag_data.urls = {
      "privacy": 'https://www.godaddy.com/legal/agreements/privacy-policy?target=_blank',
    };

    window._gaDataLayer = window._gaDataLayer || [];
    window._gaDataLayer.push({ 'tcc.tealiumLoaded': true });

    var el = document.createElement('script');
    el.async = true;
    el.src = 'https://tags.tiqcdn.com/utag/godaddy/godaddy/prod/utag.js';
    document.body.appendChild(el);
  }

  function waitFortcc() {
    var tid = window.setTimeout(function () {
      if (tid) {
        window.clearTimeout(tid);
      }
      if (typeof window._tccInternal !== 'undefined') {
        loadTealium();
      }
      else {
        waitFortcc();
      }
    }, 20);
  }

  // ensure this lowest priority script is lazily loaded last (and also properly initialized)
  window.addEventListener("load", (event) => {
    waitFortcc();
  });
})();