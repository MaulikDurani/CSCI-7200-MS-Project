
/* eslint-disable no-sequences */
/* eslint-disable no-unused-expressions */
//@ts-nocheck
const vars = document.currentScript.dataset.var.split(',');
if (vars[1] === 'sportsbook') {
  window.ET_VARS = {
    OMNOM_API_URL: 'https://api.draftkings' + vars[2] === 'prod' ? '' : vars[2] + '.com/events/v1/stream',
    APP_ID: 'sbweb',
    ENVIRONMENT: `${vars[2]}`,
  };
}
try {
  const a = localStorage.override_gtm_id;
  !(function (e, t, a, n, o) {
    (e[n] = e[n] || []),
      e[n].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' }),
      (n = t.getElementsByTagName(a)[0]),
      ((a = t.createElement(a)).async = !0),
      (a.src = 'https://www.googletagmanager.com/gtm.js?id=' + o),
      a.setAttribute('crossOrigin', 'anonymous'),
      n.parentNode.insertBefore(a, n);
  })(window, document, 'script', 'dataLayer', a || `${vars[0]}`);
} catch (e) {
  console.warn('Storage Disabled');
}