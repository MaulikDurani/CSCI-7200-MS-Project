var PAYPAL = PAYPAL || {};PAYPAL.opinionLabVars={"isPaymentFlow":false,"isSiteRedirect":false,"languageCode":"en","countryCode":"US","serverName":"www.paypal.com","miniBrowser":false,"sitefb_plus_icon":"https://www.paypalobjects.com/en_US/i/scr/sm_333_oo.gif","rLogId":"rZJvnqaaQhLn%252FnmWT8cSUmR1G%252FXOGzg1b29TMfAlTtZlkM0gxB8F10Z7ydTBZzQh%252FE%252FajTRATAg_178e5dd24f2","showSitefbIcon":false};
          PAYPAL.opinionLabVars.guid = (function () {
              var c = decodeURIComponent(document.cookie).split("ts_c=");
              if(c.length > 1) {
                  var ca = c[1].split('vr=');
                  return (ca.length > 1) ? ca[1].split('&')[0]:'';
              }
          })()