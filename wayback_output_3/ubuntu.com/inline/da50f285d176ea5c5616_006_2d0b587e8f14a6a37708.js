if (window.localStorage && window.sessionStorage) {
        var takeovers = document.getElementsByClassName('js-takeover');
        for (t = 0; t < takeovers.length; ++t) {
            // hide all takeovers
            takeovers[t].classList.add('u-hide');
        }
        // get the users language and remove any extra detail suffix (e.g. -gb)
        var browserLanguage = detectLanguage();
        var languageClass = browserLanguage || 'en';
        languageClass = languageClass.split('-')[0];

        // set the default takeover or if use the first one
        var defaultTakeovers = document.querySelectorAll(
          '.js-takeover[data-default="true"]'
        );
        if (!defaultTakeovers) {
          defaultTakeovers = takeovers[0];
        }

        // find any takeovers that match the users language
        var queryLang = ".js-takeover[data-lang*='"+languageClass+"']";
        var queryAll = ".js-takeover[data-lang*='all']";
        var takeoversFiltered = (document.querySelectorAll([queryLang,queryAll].join(',')));

        takeoversFiltered = (takeoversFiltered.length) ? takeoversFiltered : defaultTakeovers;

        if (!localStorage.getItem('TAKEOVER')) {
          var i = Math.floor(Math.random() * takeoversFiltered.length);
          localStorage.setItem('TAKEOVER', i);
        } else {
          var i = parseInt(localStorage.getItem('TAKEOVER')) + 1;
          if (i >= takeoversFiltered.length) {
            i = 0;
          }
        }
        localStorage.setItem('TAKEOVER', i);
        takeoversFiltered[i].classList.remove('u-hide');
      }