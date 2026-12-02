document.addEventListener('DOMContentLoaded', function () {

  let isPlatform = function (userAgent) {
    return window.navigator.userAgent.match && window.navigator.userAgent.match(userAgent)
  }

  let platforms = [
    { name: 'Linux x64, Ubuntu', userAgent: 'Linux|Ubuntu', url: 'https://github.com/brave/browser-laptop/blob/master/docs/linuxInstall.md' },
    { name: 'macOS 10.9', userAgent: 'Macintosh', url: 'https://laptop-updates.brave.com/latest/osx' },
    { name: 'Windows 7', userAgent: '(?!.*Win64.*)Windows', url: 'https://laptop-updates.brave.com/latest/winia32' },
    { name: 'Windows 7 x64', userAgent: 'WOW64|Win64', url: 'https://laptop-updates.brave.com/latest/winx64' },
    { name: 'iOS 8', userAgent: 'iPhone|iPod|iPad', url: 'https://itunes.apple.com/us/app/brave-web-browser/id1052879175' },
    { name: 'Android 4.1', userAgent: 'Android', url: 'https://play.google.com/store/apps/details?id=com.brave.browser&hl=en' }
  ]

  let download = [].slice.call(document.querySelectorAll('body.home a.et_pb_button_one'))

  if (download) {
    platforms.forEach(function (platform) {
        if (isPlatform(platform.userAgent)) {
            download.forEach(function(button){
              button.href = platform.url;
              button.addEventListener("click", function () {
                _paq.push(['trackEvent', 'Research', 'Download Button', 'Homepage/Primary']);
              });
            })
            return
        }
    })
  }

  var navbar_download = document.querySelector("#menu-item-1584 a");

  if (navbar_download) {
    navbar_download.addEventListener("click", function () {
      _paq.push(['trackEvent', 'Research', 'Download Button', 'Sticky Navigation']);
    });
  }

  var newhome_download = document.querySelector('body.page-id-1125 .download-button a');

  if (newhome_download) {
    newhome_download.addEventListener("click", function () {
      _paq.push(['trackEvent', 'Research', 'Download Button', 'New Home Download']);
    });
  }


  /* Add page IDs to opt pages into logo-inversion */
  var logo_inversion = ['page-id-4178', 'page-id-5078']

  var logo = document.querySelector('#logo')
  var inverted = 'https://brave.com/fonts/brave_logo_white_reversed.svg'

  logo && logo_inversion.forEach(function(classname) {
    if (document.body.className.indexOf(classname) > -1) {
      logo.src = inverted
      return
    }
  })

})