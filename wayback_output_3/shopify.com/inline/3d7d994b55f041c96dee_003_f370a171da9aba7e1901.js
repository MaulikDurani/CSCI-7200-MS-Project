function isNotShopifyDomain(report) {
  var shopifyTest = /:\/\/(?![^\/]*shopify)/;

  return shopifyTest.test(report.stacktrace || '');
}

window.bugsnagClient = bugsnag({
  apiKey: '60139b6e163bd4168eaeb409f6e80e98',
  beforeSend: function (report) {
    return isNotShopifyDomain(report) ? false : report;
  },
  notifyReleaseStages: ['production', 'staging'],
  releaseStage: 'production',
});