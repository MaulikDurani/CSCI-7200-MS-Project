(function() {
  var embed = document.createElement('script');
  embed.id = 'tm-identity-script';
  embed.setAttribute('src', 'https://identity.ticketmaster.com/static/sdk.js');
  embed.onload = function() {
    TMIdentity.init({
      sdkDebug: '' === 'true',
      serverUrl: 'https://identity.ticketmaster.com',
      theme: 'TMNEW',
      locale: 'en-US',
      flags: {"social":false,"disableClose":false,"showLanding":false,"overlayStyle":"inline","sideLayout":false,"twoFactorAuth":false,"twoFactorAuthSignin":false,"hideTwoFactorAuthEmail":true,"ipcode":"2N7E2OQP","realm":"TM","2FABands":["Red"],"enable2FA":true,"enableCaptcha":true,"enableFullstoryPercentage":0,"enableKTPL":true,"enableMonetate":true,"enableNudetect":true,"enablePerimeterx":true,"enableTimer":true,"hideVoice2FA":false,"enableCollectPhoneOnSignUp":false,"domainOverrideFlags":[{"domain":"ticketmaster.com","flags":{"enableCollectPhoneOnSignUp":false}}],"placeholderId":"identity-inline-widget","countryCode":"US"}
    }).then(function(res) {
      if(window.tmIdentityOnLoad) {
        tmIdentityOnLoad(res);
      }
    }).catch(function(res) {
      if(window.tmIdentityOnFail) {
        tmIdentityOnFail(res);
      }
    });
  };
  document.head.appendChild(embed);
})();
