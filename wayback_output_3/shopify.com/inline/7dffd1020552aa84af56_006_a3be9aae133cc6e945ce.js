window.bugsnagClient = bugsnag({
  apiKey: '60139b6e163bd4168eaeb409f6e80e98',
  beforeSend: function(report) {
    if (report.stacktrace.length) {
      var lastFrame = report.stacktrace[report.stacktrace.length - 1];
      var isGlobalCode = lastFrame.file === 'global code' || !lastFrame.file.match(/\.js$/);

      if (lastFrame.lineNumber === 1 && isGlobalCode) {
        return false;
      }
    }

    var nonShopifyDomain = /:\/\/(?![^/]*shopify)/;
    if (nonShopifyDomain.test(report.request.url)) {
      return false;
    }
  },
  notifyReleaseStages: ['production', 'staging'],
  releaseStage: 'production',
});