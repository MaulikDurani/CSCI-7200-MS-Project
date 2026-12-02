function toggleMenu(toggle, dropdown, show) {
    toggle.setAttribute('aria-expanded', show);
    dropdown.setAttribute('aria-hidden', !show);
  }

  function setupContextualMenuListeners(contextualMenuSelector) {
    var menus = document.querySelectorAll(contextualMenuSelector);
    
    for (var i = 0; i < menus.length; i++) {
      var toggle = menus[i].querySelector('.p-contextual-menu__toggle'),
          dropdown = menus[i].querySelector('.p-contextual-menu__dropdown'),
          timer = null;

      toggle.addEventListener('click', function(e) {
        e.preventDefault();
      });

      toggle.addEventListener('mouseover', function() {
        clearTimeout(timer);
        toggleMenu(toggle, dropdown, true);
      });

      toggle.addEventListener('mouseleave', function() {
        toggleMenu(toggle, dropdown, true);

        timer = setTimeout(function() {
          toggleMenu(toggle, dropdown, false);
        }, 50);
      });

      dropdown.addEventListener('mouseover', function() {
        clearTimeout(timer);
      });

      dropdown.addEventListener('mouseleave', function() {
        timer = setTimeout(function() {
          toggleMenu(toggle, dropdown, false);
        }, 50);
      });

      document.onkeydown = function(e) {
        e = e || window.event;

        if (e.keyCode === 27) {
          toggleMenu(toggle, dropdown, false);
        }
      };
    };
  }

  setupContextualMenuListeners('.p-contextual-menu');