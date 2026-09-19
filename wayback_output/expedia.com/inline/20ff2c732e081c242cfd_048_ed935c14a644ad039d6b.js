require('sfParseQueryString', function(sfParseQueryString) {
            var queryString = sfParseQueryString.parse(window.location.search);
            if(queryString.hasOwnProperty('lob') && window.posLobs.indexOf(queryString.lob) !== -1) {
              $("#wizard-tabs").attr('data-tab-state', false);
            } else {
              $("#wizard-tabs").attr('data-tab-state', true);
            }
          });