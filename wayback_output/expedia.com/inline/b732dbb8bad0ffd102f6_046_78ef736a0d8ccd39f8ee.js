window.isAdblockerDisabled = false;
        require("jquery",function($) {
          $.ajax({
            url: "//a.travel-assets.com/ads/2.0/18527546adb4ba9d335f0b2e503fa1c260f6e5b9/expadsblocked.js"
          })
          .always(function() {
            (function (window) {
              if (!window.isAdblockerDisabled) {
                var element = document.getElementById('hero-banner');
                if (element !== null) {
                  element.style.backgroundImage = 'url(//thumbnails.trvl-media.com/x6OU9iBOcaOY4acIxTWZrSUkgJw=/images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg)';
                  element.style.backgroundRepeat = 'no-repeat';
                  element.style.backgroundSize = 'cover';
                  element.setAttribute('alt', 'background image');
                }
              }
            })(window);
          });
        })