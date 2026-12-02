window.bugsnagClient = Bugsnag.start({
  apiKey: '60139b6e163bd4168eaeb409f6e80e98',
  onError: function(event) {
    var error = event.errors[0];
    var nonShopifyDomain = /:\/\/(?![^/]*shopify)/;

    if (error.stacktrace.length === 0 || nonShopifyDomain.test(event.request.url)) {
      return false;
    }

    var nonAppCode = /(native|global) code/;
    var appStacktrace = error.stacktrace.filter((frame) => !nonAppCode.test(frame.file));
    if (appStacktrace.length === 0) {
      return false;
    }

    var cdnDomain = new RegExp("cdn.shopify.com/shopifycloud/brochure".replace(/[\.\/]/g, '\\$&'));
    if (!cdnDomain.test(appStacktrace[0].file)) {
      return false;
    }

    event.updateMetadata('debugStacktrace', {
      files: error.stacktrace.map(
        (frame) => frame.file + ":" + frame.lineNumber + ":" + frame.columnNumber
      )
    });

    return true;
  },
  enabledReleaseStages: ['production', 'staging'],
  releaseStage: 'production',
  trackInlineScripts: false,
  appVersion: 'ddb63bc22824e5f01b106d642a46cc07273a4698',
});