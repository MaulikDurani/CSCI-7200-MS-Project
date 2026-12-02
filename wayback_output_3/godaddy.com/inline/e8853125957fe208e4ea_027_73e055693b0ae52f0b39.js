(function () {
      function getUrlArgs() {
          var urlArgs = '';
          var cleanHref = window.location.href.replace(/#.*$/, '');

          if (cleanHref.indexOf('isc') === -1) {
              var iscCookie = window.cms.readCookie('isc');
              if (iscCookie && iscCookie.length > 0) {
                  if (cleanHref.indexOf('?') === -1) {
                      cleanHref += '?isc=' + iscCookie;
                  } else {
                      cleanHref = '&isc=' + iscCookie;
                  }
              }
          }

          var hrefParts = cleanHref.split('?');

          if (hrefParts.length < 2) {

              return urlArgs;
          }

          var excludeList = ['countryview', 'subCategory'];

          urlArgs = hrefParts[1].split('&').filter(s => !excludeList.includes(s.split('=')[0])).join('&');

          return urlArgs;
      }

    function updateLinks() {
      var data = getUxData();
      var replaceVal = data.urlArgs.length > 0 ? '?pc=urlargs' : 'pc=urlargs&';

      var pcQueries = document.querySelectorAll("a[data-pc-qry]");
      for (var i = 0; i < pcQueries.length; i++) {
        var value = pcQueries[i].dataset['pcQry'];
        var newValue = value.replace(replaceVal, data.urlArgs);
        pcQueries[i].dataset['pcQry'] = newValue;
      }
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