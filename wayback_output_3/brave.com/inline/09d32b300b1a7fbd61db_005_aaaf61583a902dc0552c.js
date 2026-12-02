document.addEventListener('DOMContentLoaded', function () {

  let isPlatform = function (userAgent) {
    return window.navigator.userAgent.match && window.navigator.userAgent.match(userAgent)
  }

  let platforms = [
    { name: 'Android 4.1', userAgent: 'Android', url: 'https://play.google.com/store/apps/details?id=com.brave.browser&hl=en' },
    { name: 'Linux x64, Ubuntu', userAgent: 'Linux|Ubuntu', url: 'https://github.com/brave/browser-laptop/blob/master/docs/linuxInstall.md' },
    { name: 'macOS 10.9', userAgent: 'Macintosh', url: 'https://laptop-updates.brave.com/latest/osx' },
    { name: 'Windows 7', userAgent: '(?!.*Win64.*)Windows', url: 'https://laptop-updates.brave.com/latest/winia32' },
    { name: 'Windows 7 x64', userAgent: 'WOW64|Win64', url: 'https://laptop-updates.brave.com/latest/winx64' },
    { name: 'iOS 8', userAgent: 'iPhone|iPod|iPad', url: 'https://itunes.apple.com/us/app/brave-web-browser/id1052879175' }
  ]

    var download_buttons = [
        [
            ".page-id-10662 [href*='Brave-Browser-Dev.dmg']",
            ['trackEvent', 'Brave Core', 'Download Button', 'macOS (Dev)']
        ],
        [
            ".page-id-10662 [href*='BraveBrowserDevSetup.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win64 (Dev)']
        ],
        [
            ".page-id-10662 [href*='BraveBrowserDevSetup32.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win32 (Dev)']
        ],
        [
            ".page-id-10662 [href*='installing-brave.html#linux']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Linux Instructions (Dev)']
        ],
		[
            ".page-id-11871 [href*='Brave-Browser-Beta.dmg']",
            ['trackEvent', 'Brave Core', 'Download Button', 'macOS (Beta)']
        ],
        [
            ".page-id-11871 [href*='BraveBrowserBetaSetup.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win64 (Beta)']
        ],
        [
            ".page-id-11871 [href*='BraveBrowserBetaSetup32.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win32 (Beta)']
        ],
        [
            ".page-id-11871 [href*='installing-brave.html#linux']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Linux Instructions (Beta)']
        ],
        [
            '#et_mobile_nav_menu a[href$="/download/"]',
            ['trackEvent', 'Research', 'Download Button', 'Sticky Navigation (Mobile)']
        ],
        [
            '#top-menu-nav a[href$="/download/"]',
            ['trackEvent', 'Research', 'Download Button', 'Sticky Navigation (Desktop)']
        ],
        [
            'body.home .desktop-download-button a',
            ['trackEvent', 'Research', 'Download Button', 'New Home Download (Desktop)']
        ],
        [
            'body.home .mobile-download-button a',
            ['trackEvent', 'Research', 'Download Button', 'New Home Download (Mobile)']
        ],
        [
            'body.home .brave-the-web-button a',
            ['trackEvent', 'Research', 'Download Button', 'Brave the Web Download']
        ],
        [
            '#menu-footer a[href$="/download/"]',
            ['trackEvent', 'Research', 'Download Button', 'Footer Link']
        ],
        [
            '#btnDownload',
            ['trackEvent', 'Brave Ads Trial', 'Download Button', 'Windows Downloads']
        ],
        [
            '#btnDownload2',
            ['trackEvent', 'Brave Ads Trial', 'Download Button', 'macOS Downloads']
        ]
    ];

    download_buttons.forEach(function (config) {
        var button = document.querySelector(config[0])
        if (!button) return;
        console.log(`Found ${config[0]}`, button);
        button.addEventListener('click', function () {
            if (!!button.disabled) return;
            console.log('Processing selector: ' + config[0])
            _paq.push(config[1]);
        });
    })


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