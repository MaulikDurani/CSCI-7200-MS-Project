window.isAdblockerDisabled = false;
        require("jquery",function($) {
          $.ajax({
            url: "//a.travel-assets.com/ads/2.0/18527546adb4ba9d335f0b2e503fa1c260f6e5b9/expadsblocked.js",
            dataType: "script"
          })
          .always(function() {
            (function (window) {
              if (!window.isAdblockerDisabled) {
                var element = null;

                element = document.getElementById('hero-banner');
                if (element !== null) {
                  element.style.backgroundImage = 'url(https://images.trvl-media.com/media/content/expus/graphics/launch/home/default_desktop_expedia.jpg)';
                  element.style.backgroundPosition = "center top";
                  element.style.backgroundRepeat = 'no-repeat';
                  element.style.backgroundSize = 'cover';
                  element.setAttribute('alt', 'background image');
                }

                element = document.getElementById('hero-bottom-scrim');
                if (element !== null) {
                  element.style.display = 'none';
                }
                element = document.getElementById('native-marquee-image-wrapper');
                if (element !== null) {
                  element.style.display = 'none';
                }
              }
            })(window);
          });
        })