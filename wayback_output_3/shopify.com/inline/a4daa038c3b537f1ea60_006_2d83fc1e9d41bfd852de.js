window.bugsnagClient = bugsnag({
  apiKey: '60139b6e163bd4168eaeb409f6e80e98',
  beforeSend: function(report) {
    if (report.stacktrace.length === 0) {
      return false;
    }

    report.updateMetaData('debugStacktrace', {
      files: report.stacktrace.map((frame) => frame.file)
    });

    var nonAppCode = /(native|global) code/;
    var appStacktrace = report.stacktrace.filter((frame) => !nonAppCode.test(frame.file));
    if (appStacktrace.length === 0) {
      return false;
    }

    var nonShopifyDomain = /:\/\/(?![^/]*shopify)/;
    if (nonShopifyDomain.test(report.request.url)) {
      return false;
    }

    var cdnDomain = new RegExp("cdn.shopify.com/shopifycloud/brochure/assets".replace(/[\.\/]/g, '\\$&'));
    if (cdnDomain.test(appStacktrace[0].file)) {
      return true;
    }

    return false;
  },
  notifyReleaseStages: ['production', 'staging'],
  releaseStage: 'production',
  trackInlineScripts: false,
});