// get the users language and remove any extra detail suffix (e.g. -gb)
          var primaryParentLanguage = getPrimaryParentLanguage();

          // get notices matching the user language
          var notices = document.querySelectorAll(".notice[lang=" + primaryParentLanguage + "]");

          // display only one matching notice
          if (notices.length > 0) {
            notices[0].classList.remove("u-hide")
          }

          var baseTakeover = document.getElementById('takeover');
          var takeoverAnimation = document.getElementById("takeover-animaition");

          if (window.localStorage && baseTakeover) {
            /**
             * Choose a takeover
             * ===
             *
             * From the list of provided takeovers from /.takeovers.json,
             * choose one (that matches the client's language), and replace the
             * base template with it.
             */

            var xhr = new XMLHttpRequest();
            if (window.ActiveXObject) {
              xhr = new ActiveXObject('Microsoft.XMLHTTP');
            }
            var fetchUserCountry = new XMLHttpRequest();
            if (window.ActiveXObject) {
              fetchUserCountry = new ActiveXObject('Microsoft.XMLHTTP');
            }

            xhr.onreadystatechange = function() {
              if (xhr.readyState == XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                  var takeovers = JSON.parse(xhr.responseText);

                  // Get the selected takeovers based on the primary language
                  if (
                    fetchUserCountry.readyState == XMLHttpRequest.DONE &&
                    fetchUserCountry.status == 200
                  ) {
                    var userCountry = JSON.parse(fetchUserCountry.responseText).country_code;
                    var selectedTakeovers = takeovers.filter(function(item) {
                      if (item.target_country && item.target_country == userCountry) {
                        return true;
                      } else if (item.lang === primaryParentLanguage || item.lang === "") {
                        return true;
                      } else {
                        return false;
                      }
                    });
                  } else {
                    var selectedTakeovers = takeovers.filter(function(item) {
                      if (item.lang === primaryParentLanguage || item.lang === "") {
                        return true;
                      } else {
                        return false;
                      }
                    });
                  }

                  if (selectedTakeovers && selectedTakeovers.length > 0) {
                    var selectedIndex = null;

                    if (window.localStorage.getItem("selected_takeover_index") !== null) {
                      // If we previously visited a takeover, increment the number to show the next takeover
                      var nextIndex =
                        parseInt(window.localStorage.getItem("selected_takeover_index")) + 1;
                      selectedIndex = nextIndex < selectedTakeovers.length ? nextIndex : 0;
                    } else {
                      // Otherwise, randomly choose one of the takeovers and store it for next time
                      selectedIndex = Math.floor(Math.random() * selectedTakeovers.length);
                    }
                    showTakeover(selectedTakeovers, selectedIndex);

                    // Store the current takeover index
                    localStorage.setItem("selected_takeover_index", selectedIndex);
                  }


                } else {
                  takeoverAnimation.className = takeoverAnimation.className.replace(" is-loading", "");
                  takeoverAnimation.className += " is-loaded";
                }
              }
            };

            xhr.open("GET", "/takeovers.json", true);
            xhr.send();
            fetchUserCountry.open("GET", "/user-country.json", true);
            fetchUserCountry.send();
            takeoverAnimation.className += " is-loading";
          }

          function showTakeover(takeovers, index) {
            // Default parameter
            index = typeof index !== 'undefined' ? index : 0;

            // Get HTML elements
            var takeover = document.getElementById("takeover");
            var title = document.getElementById("takeover-title");
            var subtitle = document.getElementById("takeover-subtitle");
            var image = document.getElementById("takeover-image");
            var primaryUrl = document.getElementById("takeover-primary-url");
            var secondaryUrl = document.getElementById("takeover-secondary-url");

            // Set values to homepage takeover
            var selectedTakeover = takeovers[index];

            takeover.className = "";
            takeover.removeAttribute("style");

            // Add takeover classes
            var classNameString = "js-takeover p-takeover--" + selectedTakeover.class;
            takeover.className += classNameString;

            // Set language attributes
            if (selectedTakeover.lang) {
              takeover.setAttribute("lang", selectedTakeover.lang);
            }
            if (selectedTakeover.lang_skip) {
              takeover.setAttribute("lang-skip", selectedTakeover.lang_skip);
            }

            // Set takeover content
            title.textContent = selectedTakeover.title;
            subtitle.textContent = selectedTakeover.subtitle;
            image.src = selectedTakeover.image;
            image.onload = function() {
              // Remove animation delay
              if (takeoverAnimation) {
                takeoverAnimation.className = takeoverAnimation.className.replace(" is-loading", "");
                takeoverAnimation.className += " is-loaded";
              }
            }

            if (image.getAttribute("src") === "") {
              takeoverAnimation.className = takeoverAnimation.className.replace(" is-loading", "");
              takeoverAnimation.className += " is-loaded";
            }

            image.removeAttribute("style");
            image.width = selectedTakeover.image_width;
            image.height = selectedTakeover.image_height;

            if (selectedTakeover.primary_url && selectedTakeover.primary_cta) {
              primaryUrl.href = selectedTakeover.primary_url;
              primaryUrl.textContent = selectedTakeover.primary_cta;
            } else {
              primaryUrl.remove();
            }

            if (selectedTakeover.secondary_url && selectedTakeover.secondary_url !== "") {
              secondaryUrl.href = selectedTakeover.secondary_url;
              secondaryUrl.innerHTML = selectedTakeover.secondary_cta + "&nbsp;&rsaquo;";
            } else {
              secondaryUrl.remove();
            }

            dataLayer.push({
              event: "NonInteractiveGAEvent",
              eventCategory: "www.ubuntu.com-impression-takeover",
              eventAction: "from:" + window.location.href + " to:" + selectedTakeover.primary_url,
              eventLabel: selectedTakeover.primary_cta,
              eventValue: undefined,
            });
          }