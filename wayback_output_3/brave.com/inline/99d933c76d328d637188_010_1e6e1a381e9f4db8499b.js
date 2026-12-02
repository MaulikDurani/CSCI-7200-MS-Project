(function () {
  
      let exceptions = [
          /^\/[a-z]{3}\d{3}\/?$/i,
          /^\/dowjones-(barrons|marketwatch)\/?$/,
          /^\/download-(nightly|dev|beta)\/?$/,
          /^\/tips\/?$/,
          /^\/djmg\/?$/,
          /^\/sliver\/?$/,
          /^\/rogan\/?$/,
          /^\/farnam\/?$/,
          /^\/brain\/?$/,
          /^\/ltb\/?$/,
          /^\/fool\/?$/,
          /^\/take\/?$/,
          /^\/realvision\/?$/,
          /^\/strangeparts\/?$/,
          /^\/sysk\/?$/,
          /^\/twit\/?$/,
          /^\/tim\/?$/,
          /^\/built\/?$/,
          /^\/gmdl\/?$/,
          /^\/realvision\/?$/,
          /^\/burr\/?$/,
          /^\/strangeparts\/?$/,
		  /^\/outerheaven\/?$/,
		  /^\/gigz\/?$/,
		  /^\/starsnipe\/?$/,
		  /^\/disrupt\/?$/,
		  /^\/stevemould\/?$/,
		  /^\/de\/chip\/?$/,
		  /^\/r\/[a-z]{3}\d{3}\/?$/i,
      ]
  
      let isException = function (exception) {
          return exception.test(location.pathname)
      }
  
      let matches = function (element, selector) {
          if (element.matches) {
              return element.matches(selector)
          } else if (element.msMatchesSelector) {
              return element.msMatchesSelector(selector)
          }
          return false
      }
  
      let getRefCode = function () {
            if (/ref=[A-Za-z]{3}-?[0-9]{3}/i.test(location.search)) {
                return location.search.match(/ref=([A-Za-z]{3}-?[0-9]{3})/i)[1]
            } else if (/^\/[A-Za-z]{3}-?[0-9]{3}\/?$/i.test(location.pathname) && location.pathname.length == 6) {
                return location.pathname.substr(1)
            }
        }
  
      let refCode = getRefCode();
  
      if (refCode) {
          localStorage.setItem('ref', refCode.toUpperCase())
          localStorage.setItem('refDate', Date.now())
      }
  
      if (!exceptions.some(isException)) {
            let refCode = localStorage.getItem('ref')
            let refDate = localStorage.getItem('refDate')
            if (refDate && (( Date.now() - refDate ) / 86400000 <= 7 )) {
                let links2 = document.querySelectorAll("[href^='//geo.itunes.apple.com/us/app/brave-web-browser']");
                //console.log('ios links: '+links2);
              for (let n = 0; n < links2.length; n++) {
                  //console.log('ios link: '+links2[n]);
                  links2[n].href = 'https://laptop-updates.brave.com/download/' + refCode
              }
              let links3 = document.querySelectorAll("[href^='https://play.google.com/store/apps/details?id=com.brave.browser']")
              for (let j = 0; j < links3.length; j++) {
                  links3[j].href = 'https://laptop-updates.brave.com/download/' + refCode
              }
              let links = document.querySelectorAll("[href^='https://laptop-updates.brave.com']")
              for (let i = 0; i < links.length; i++) {
                  if (matches(links[i], '.code-buttons a')) {
                      //return;
                      //console.log('skip code button links');
                  } else {
                      links[i].href = 'https://laptop-updates.brave.com/download/' + refCode;
                  }
              }
            } else {
                localStorage.removeItem('ref')
                localStorage.removeItem('refDate')
            }
        }
  
  }())