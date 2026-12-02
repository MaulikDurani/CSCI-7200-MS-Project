(function () {
    function getUrlArgs() {
      var urlArgs = '';
      var indexQuery = window.location.href.indexOf('?');

      if (indexQuery !== -1) {
        urlArgs = window.location.href.substring(indexQuery);
      }

      if (urlArgs.indexOf('isc') === -1) {
        var iscCookie = window.cms.readCookie('isc');
        if (iscCookie && iscCookie.length > 0) {
          if (urlArgs.length > 0) {
            urlArgs += '&isc=' + iscCookie;
          } else {
            urlArgs = '?isc=' + iscCookie;
          }
        }
      }
      return urlArgs;
    }

    function updateLinks() {
      var data = getUxData();
      var replaceVal = data.urlArgs.length > 0 ? '?pc=urlargs' : 'pc=urlargs&';

      $('a[data-pc-qry]').each(function (index, link) {
          var $link = $(link);
          var value = $link.data('pc-qry');
          var newValue = value.replace(replaceVal, data.urlArgs);
          $link.attr('data-pc-qry', newValue);
          $link.data('pc-qry', newValue);
      });
    }

    function getUxData() {
      var uxel = ux.eldorado || {};
      return uxel.data || {};
    }

    var uxData = getUxData();
    uxData.currency = window.cms.readCookie('currency');
    uxData.shopperId = window.cms.shopperData.info_shopperId || '';
    uxData.urlArgs = getUrlArgs();
    ux.eldorado.ready(updateLinks);
  })();