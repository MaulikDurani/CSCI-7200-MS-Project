(function () {
    function getDomain() {
      var host = window.location.hostname;
      var hostParts = host.split('.');
      if (hostParts && hostParts.length > 1) {
        return hostParts[hostParts.length - 2] + '.' + hostParts[hostParts.length - 1];
      }

      return '';
    }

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

    function getHydraData() {
      window.ux = window.ux || {};
      window.ux.eldorado = window.ux.eldorado || {};
      window.ux.eldorado.page = window.ux.eldorado.page || {};

      return window.ux.eldorado.page;
    }

    var hydraData = getHydraData();
    hydraData.currency = window.cms.readCookie('currency');
    hydraData.shopperId = window.cms.shopperData.info_shopperId || '';
    hydraData.privateLabelId = 1;
    hydraData.domain = getDomain();
    hydraData.urlArgs = getUrlArgs();
    hydraData.currentPage = window.location.pathname.replace('/sc_preview/', '/').replace(/^\/[a-z]{2}\//i, '/').replace(/^\/[a-z]{2}$/i, '/').trim('/');
    hydraData.server = '';

  })();