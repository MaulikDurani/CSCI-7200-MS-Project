function doDomainSearchFormSubmit() {
       if ('DOMAIN SEARCH RESULTS' === 'WHOIS') {
         return doWhoIsSearchFormSubmit();
       }

       return true;
     }

    function doWhoIsSearchFormSubmit()
    {
      var sld = document.getElementById('domain-name-input');
      var tld = document.getElementById('domain-search-tld');

      if (sld == null)
      {
        return false;
      }

      if (tld != null && sld.value.indexOf(tld.value) < 0)
      {
        sld.value = sld.value + tld.value;
      } else if (sld.value.indexOf('.') < 0)
      {
        sld.value = sld.value + '.com';
      }

      return true;
    }