/* Infer user's platform */
    (function () {
      var isPlatform = function (userAgent) {
        return window.navigator.userAgent.match
          && window.navigator.userAgent.match(userAgent);
      };

      var platforms = [
        {
          name: 'Android 4.1',
          selector: '.download-android',
          userAgent: 'Android'
        },
        {
          name: 'Linux x64, Ubuntu',
          selector: '.download-DUM',
          userAgent: 'Linux|Ubuntu'
        },
        {
          name: 'macOS 10.9',
          selector: '.download-macOS',
          userAgent: 'Macintosh'
        },
        {
          name: 'Windows 7 x64',
          selector: '.download-win64',
          userAgent: 'WOW64|Win64'
        },
        {
          name: 'Windows 7',
          selector: '.download-win32',
          userAgent: '(?!.*Win64.*)Windows'
        },
        {
          name: 'iOS 8',
          selector: '.download-iOS',
          userAgent: 'iPhone|iPod|iPad'
        }
      ];
			
      document.querySelector('.button-download-default1').classList.remove('show');
      document.querySelector('.button-download-default2').classList.remove('show');
      if (is_iOS()) {
        document.getElementById("panel01").querySelector('.download-iOS').classList.add('show');
        document.getElementById("panel12-content").querySelector('.download-iOS').classList.add('show');
        return;
      }
      for (var i = 0; i < platforms.length; i++) {
        if (isPlatform(platforms[i].userAgent)) {
          document.getElementById("panel01").querySelector(platforms[i].selector).classList.add('show');
          document.getElementById("panel12-content").querySelector(platforms[i].selector).classList.add('show');
          break;
        }
      }
			function is_iOS() {
          return (/iPad|iPhone|iPod/.test(navigator.platform) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) && !window.MSStream;
      }
    }())