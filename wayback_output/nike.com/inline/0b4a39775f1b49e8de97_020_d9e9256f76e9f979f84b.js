document.addEventListener('readystatechange', function(event) {
        if (event.target.readyState === 'complete') {
          Array.prototype.slice.call(document.querySelectorAll('[data-src]')).forEach(function(script) {
            if (!script.getAttribute('privacycheck') && !script.getAttribute('dcmcheck')) {
             script.setAttribute('src', script.getAttribute('data-src'));
            }
          });
        }
      });