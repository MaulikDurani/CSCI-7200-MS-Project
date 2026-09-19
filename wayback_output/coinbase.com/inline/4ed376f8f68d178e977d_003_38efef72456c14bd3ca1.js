document.querySelector('#locale_select').onchange = function () {
            var new_locale = this.value;
            var regex = /[\?&]locale=.*(&|$)/;
            var location = document.location.toString();
            location = location.replace(regex, '');
            if (location.indexOf("?") > -1)
              document.location = location + "&locale=" + new_locale;
            else
              document.location = location + "?locale=" + new_locale;
          };