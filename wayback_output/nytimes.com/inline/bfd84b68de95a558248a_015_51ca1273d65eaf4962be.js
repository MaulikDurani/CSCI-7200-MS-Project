window.AUTH_HOST = 'https://myaccount.nytimes.com';
    window.SWG_PUBLICATION_ID = 'nytimes.com';
    window.swgUserInfoXhrObject.checkSwgResponse = false;
    function swgAbort(reason) {
  window.console.log('aborted ' + reason);
  window.swgUserInfoXhrObject.checkSwgResponse = {};
  var event = new Event('aborted');
  window.swgUserInfoXhrObject.dispatchEvent(event);
  window.swgUserInfoXhrObject.abort();
  return false;
};
    function checkSwgOptOut() {
  if (!window.localStorage) return false;
  var opt = window.localStorage.getItem('nyt-swgOptOut');
  if (!opt) return false;
  var expiry = parseInt(opt);
  var today = new Date().getTime();
  var twentyFourHours = 1000 * 60 * 60 * 24;
  var difference = (today - expiry) / twentyFourHours;

  if (difference < 1) {
    return true;
  } else {
    window.localStorage.removeItem('nyt-swgOptOut');
  }

  return false;
};
    function swgDeferredAccount(swg, entitlements) {
  swg.completeDeferredAccountCreation({
    entitlements: entitlements,
    consent: false
  }).then(function (res) {
    // LIRE service that creates NYT account
    var url = window.AUTH_HOST + '/svc/account/auth/v1/swg-dal-web';
    var data = res.purchaseData.raw.data ? res.purchaseData.raw.data : res.purchaseData.raw;
    var subscriptionToken = JSON.parse(data);
    var payload = {
      package_name: subscriptionToken.packageName,
      product_id: subscriptionToken.productId,
      purchase_token: subscriptionToken.purchaseToken,
      google_id_token: res.userData.idToken,
      google_user_email: res.userData.email,
      google_user_id: res.userData.id,
      google_user_name: res.userData.name
    };
    xhrDeferred = new XMLHttpRequest();
    xhrDeferred.withCredentials = true;
    xhrDeferred.open('POST', url, true);
    xhrDeferred.setRequestHeader('Content-Type', 'application/json');
    xhrDeferred.send(JSON.stringify(payload));

    xhrDeferred.onload = function () {
      if (xhrDeferred.status === 200) {
        swgDataLayer({
          name: 'swg',
          context: 'Deferred',
          label: 'Seamless Signin',
          region: 'swg-modal'
        });
        res.complete().then(function () {
          window.location.reload(true);
        });
      } else {
        res.complete();
        window.location = encodeURI(window.AUTH_HOST + '/get-started/swg-link?redirect=' + window.location.href);
      }
    };
  }).catch(function (err) {
    if (!window.localStorage) return false;
    if (window.localStorage.getItem('nyt-swgOptOut')) return false;
    window.localStorage.setItem('nyt-swgOptOut', new Date().getTime());
  });
  return true;
};
    function swgDataLayer(module) {
  if (!window.dataLayer) return false;
  (window.dataLayer = window.dataLayer || []).push({
    event: 'impression',
    module: module
  });
  return true;
};
    function loginWithGoogle() {
  // this cannot be done in the server
  if (typeof window === 'undefined') return swgAbort('no window'); // check if NYT-S cookie is already set

  if (document.cookie.indexOf('NYT-S') !== -1) return swgAbort('NYT-S'); // check if they deferred opt out

  if (checkSwgOptOut() === true) return swgAbort('opt-out'); // check if the swg object is set

  if (!window.SWG) return swgAbort('swg'); // check swg entitlenments

  (window.SWG = window.SWG || []).push(function (swg) {
    swg.init(window.SWG_PUBLICATION_ID);
    swg.getEntitlements().then(function (ent) {
      if (typeof ent !== 'undefined' && ent.raw) {
        var payload = {
          entitlements_token: ent.raw
        };
        window.swgUserInfoXhrObject.withCredentials = true;
        window.swgUserInfoXhrObject.open('POST', window.AUTH_HOST + '/svc/account/auth/v1/login-swg-web', true);
        window.swgUserInfoXhrObject.setRequestHeader('Content-Type', 'application/json');
        window.swgUserInfoXhrObject.send(JSON.stringify(payload));

        window.swgUserInfoXhrObject.onload = function () {
          switch (window.swgUserInfoXhrObject.status) {
            case 200:
              // this is handled by network/getUser observerable
              swgDataLayer({
                name: 'swg',
                context: 'Seamless',
                label: 'Seamless Signin',
                region: 'login'
              });
              window.location.reload(true);
              return true;

            case 412:
              // account deferred creation
              swgAbort('412');
              return swgDeferredAccount(swg, ent);

            default:
              // don't do anything fail silently
              return swgAbort(window.swgUserInfoXhrObject.status);
          }

          ;
        };
      } else {
        return swgAbort('entitlements 1');
      }
    }).catch(function () {
      // don't do anything fail silently
      return swgAbort('entitlements 2');
    });
  });
};
    (function() {
      if (document.cookie.indexOf('NYT-S') === -1) {
        var script = document.createElement('script');
        script.src = 'https://news.google.com/swg/js/v1/swg.js';
        script.setAttribute('subscriptions-control', 'manual');
        script.setAttribute('async', true);
        script.onload = function () {
          loginWithGoogle();
        }
        script.onerror = function () {
          swgAbort('swg');
        }
        document.getElementById('swg-script').appendChild(script);
      }
    })();