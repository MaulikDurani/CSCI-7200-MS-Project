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

    var messageArr = error.errorMessage.split('Error completing request. A network failure may have prevented the request from completing. Error: TypeError: ');
    if (messageArr.length > 1) {
      var nextErrorWord = messageArr[messageArr.length - 1].split(' ')[0];
      var cancelledTranslationArr = ['cancelled', 'annulé', 'geannuleerd', 'Abgebrochen', 'cancelado', '已取消', 'annullato', 'キャンセルしました'];
      var networkTranslationArr = ['NetworkError'];
      if (cancelledTranslationArr.indexOf(nextErrorWord) !== -1 || networkTranslationArr.indexOf(nextErrorWord) !== -1) {
        return false;
      }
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
  appVersion: '9152810ddbc0b601b71ef91da261550e1b361948',
});