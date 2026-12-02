if (typeof loadCheckResult === 'undefined') {
  let loadCheckResult = null;
}
loadCheckResult = (checkFnArgs =>
        document.getElementById(checkFnArgs[0]) ||
        document.getElementById(checkFnArgs[1]))(["esi-optimizely-src","esi-optimizely-src-skipped"]);
if (!loadCheckResult) {
  (fragmentPath => {
  const error = new Error(
    // eslint-disable-next-line prefer-template
    'ESI fragment ' + fragmentPath + ' requested, but not found in client',
  );
  // eslint-disable-next-line no-undef
  if (window.newrelic) {
    console.warn(error);
    // eslint-disable-next-line no-undef
    newrelic.noticeError(error, {
      type: 'ESI_LOAD_ERROR',
      fragment: fragmentPath,
    });
  } else {
    throw error; // let another monitoring system catch the error.
  }
})('optimizely')
} else if (loadCheckResult.id && loadCheckResult.id.includes && loadCheckResult.id.includes('skipped')) {
  (fragmentPath => {
  // eslint-disable-next-line no-undef
  if (window.newrelic) {
    // eslint-disable-next-line no-undef
    newrelic.addPageAction('ESI_LOAD_SKIPPED', { fragment: fragmentPath });
  }
})('optimizely')
} else {
  (fragmentPath => {
  // eslint-disable-next-line no-undef
  if (window.newrelic) {
    // eslint-disable-next-line no-undef
    newrelic.addPageAction('ESI_LOAD', { fragment: fragmentPath });
  }
})('optimizely')
}