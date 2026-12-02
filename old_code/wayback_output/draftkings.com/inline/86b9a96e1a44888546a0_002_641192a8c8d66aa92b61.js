$(document).ready(function (){
        //if the user is logged in
        if(vs.userId !== null){
            $('.promo-code').remove();
            //and on desktop
            if(!vs.isMobile){
                $('#top-right-sign-in').attr({
                    "href": "/lobby",
                    "data-newlp-nav": 0
                });
                
                $('#sign-me-button').unbind().on('click', function() {
                    window.location.assign('/contest/getsinglecontestbytemplateset/1434');
                });
                
                $('.bottom-button').unbind().on('click', function() {
                    window.location.assign('/contest/getsinglecontestbytemplateset/1434');
                });
            }
            //and on mobile
            else{
                $('#top-right-sign-in').attr({
                    "href": "/home/contestlist",
                    "data-newlp-nav": 0
                });
            }
        }
        //if the user is not logged in and is on mobile
        else{
            if(vs.isMobile){
                $('#top-right-sign-in').attr({
                    "href": "/account/sitelogin/true",
                    "data-newlp-nav": 0
                });
                $('.promo-code').attr({
                    "href": "/account/sitelogin/true?#promos",
                    "data-lp-reg-promo": 0
                });
                $('#sign-me-button').attr({
                    "href": "/account/sitelogin/true",
                    "data-lp-reg-promo": 0
                });
                $('.bottom-button').attr({
                    "href": "/account/sitelogin/true",
                    "data-lp-reg-promo": 0
                });
            }else{
                $("#top-right-sign-in").unbind().on('click', function() {
                    var mountElement = document.querySelector('#dkjs-dkauth-modal');
                    var properties = {
                       captchaKey: window.vs.recaptchaSiteKey,
                       gbosConfig:{
                        reverseDOBInput: window.mvcVars.siteRegionConfig.reverseDOBInput,
                        showPromoCode: window.mvcVars.siteRegionConfig.allowPromoCode,
                      },
                      showPromo: false,
                      showFacebook: window.vs.showFacebookLogin,
                      modal: true,
                      geoCheck: function(onComplete) {
                          window.GC.verifyLocation(null, onComplete);
                      },
                      onRequestClose: function() {
                          dkjs.DKAuth.unmountDKAuth(mountElement);
                      },
                      trackEvent: (window.trackEvent ? window.trackEvent : null),
                      trackSource: 'DKAuth_Modal_DTI_2016_top_right',
                      defaultView: 'SIGNIN',
                      host: window.mvcVars.apiHost,
                      tldHost: window.vs.locale.UK ? window.vs.usSiteUrl : window.vs.ukSiteUrl,
                      returnUrl: '/lobby',
                      autoFocus: true
                    };
                    dkjs.DKAuth.DKAuthStandalone({mountElement:mountElement, properties: properties});
                });
                $("#sign-me-button").unbind().on('click', function() {
                    var mountElement = document.querySelector('#dkjs-dkauth-modal');
                    var properties = {
                       captchaKey: window.vs.recaptchaSiteKey,
                       gbosConfig:{
                        reverseDOBInput: window.mvcVars.siteRegionConfig.reverseDOBInput,
                        showPromoCode: window.mvcVars.siteRegionConfig.allowPromoCode,
                      },
                      showPromo: false,
                      showFacebook: window.vs.showFacebookLogin,
                      modal: true,
                      geoCheck: function(onComplete) {
                          window.GC.verifyLocation(null, onComplete);
                      },
                      onRequestClose: function() {
                          dkjs.DKAuth.unmountDKAuth(mountElement);
                      },
                      trackEvent: (window.trackEvent ? window.trackEvent : null),
                      trackSource: 'DKAuth_Modal_DTI_2016_CTA',
                      defaultView: 'REGISTRATION',
                      host: window.mvcVars.apiHost,
                      tldHost: window.vs.locale.UK ? window.vs.usSiteUrl : window.vs.ukSiteUrl,
                      autoFocus: true,
                      successfulRegistration: function() {
                          window.GC.verifyLocation(null, function() {
                             window.location.assign('/account/depositnewvisitorinterstitial'); 
                          });
                      },
                      successfulLogin: function() {
                          window.GC.verifyLocation(null, function() {
                             window.location.assign('/lobby'); 
                          });
                      },
                      returnUrl: null
                    };
                    dkjs.DKAuth.DKAuthStandalone({mountElement:mountElement, properties: properties});
                });
                $(".bottom-button").unbind().on('click', function() {
                    var mountElement = document.querySelector('#dkjs-dkauth-modal');
                    var properties = {
                       captchaKey: window.vs.recaptchaSiteKey,
                       showFacebook: window.vs.showFacebookLogin,
                       gbosConfig:{
                        reverseDOBInput: window.mvcVars.siteRegionConfig.reverseDOBInput,
                        showPromoCode: window.mvcVars.siteRegionConfig.allowPromoCode,
                      },
                      showPromo: false,
                      modal: true,
                      geoCheck: function(onComplete) {
                          window.GC.verifyLocation(null, onComplete);
                      },
                      onRequestClose: function() {
                          dkjs.DKAuth.unmountDKAuth(mountElement);
                      },
                      trackEvent: (window.trackEvent ? window.trackEvent : null),
                      trackSource: 'DKAuth_Modal_DTI_2016_CTA_bottom',
                      defaultView: 'REGISTRATION',
                      host: window.mvcVars.apiHost,
                      tldHost: window.vs.locale.UK ? window.vs.usSiteUrl : window.vs.ukSiteUrl,
                      autoFocus: true,
                      successfulRegistration: function() {
                          window.GC.verifyLocation(null, function() {
                             window.location.assign('/account/depositnewvisitorinterstitial'); 
                          });
                      },
                      successfulLogin: function() {
                          window.GC.verifyLocation(null, function() {
                             window.location.assign('/lobby'); 
                          });
                      },
                      returnUrl: null
                    };
                    dkjs.DKAuth.DKAuthStandalone({mountElement:mountElement, properties: properties});
                });
                $("#promo-code-button").unbind().on('click', function() {
                    var mountElement = document.querySelector('#dkjs-dkauth-modal');
                    var properties = {
                       captchaKey: window.vs.recaptchaSiteKey,
                       showFacebook: window.vs.showFacebookLogin,
                       gbosConfig:{
                        reverseDOBInput: window.mvcVars.siteRegionConfig.reverseDOBInput,
                        allowPromoCode: window.mvcVars.siteRegionConfig.allowPromoCode,
                      },
                      showPromo: true,
                      modal: true,
                      geoCheck: function(onComplete) {
                          window.GC.verifyLocation(null, onComplete);
                      },
                      onRequestClose: function() {
                          dkjs.DKAuth.unmountDKAuth(mountElement);
                      },
                      trackEvent: (window.trackEvent ? window.trackEvent : null),
                      trackSource: 'DKAuth_Modal_DTI_2016_promo',
                      defaultView: 'REGISTRATION',
                      host: window.mvcVars.apiHost,
                      tldHost: window.vs.locale.UK ? window.vs.usSiteUrl : window.vs.ukSiteUrl,
                      autoFocus: true,
                      successfulRegistration: function() {
                          window.GC.verifyLocation(null, function() {
                             window.location.assign('/account/depositnewvisitorinterstitial'); 
                          });
                      },
                      successfulLogin: function() {
                          window.GC.verifyLocation(null, function() {
                             window.location.assign('/lobby'); 
                          });
                      },
                      returnUrl: null
                    };
                    dkjs.DKAuth.DKAuthStandalone({mountElement:mountElement, properties: properties});
                });
            }
        }
    });