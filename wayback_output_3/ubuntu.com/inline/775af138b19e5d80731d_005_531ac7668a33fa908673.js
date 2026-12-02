if (window.localStorage && window.sessionStorage) {
    var primaryTakeover = document.querySelector('.js-primary-takeover');
    var secondaryTakeover = document.querySelector('.js-secondary-takeover');

    if (localStorage.getItem('TAKEOVER_SEEN')) {
      localStorage.removeItem('TAKEOVER_SEEN');
      if (!sessionStorage.getItem('TAKEOVER_SEEN')) {
        secondaryTakeover.classList.remove('u-hide');
      } else {
        primaryTakeover.classList.remove('u-hide');
      }
    } else {
      localStorage.setItem('TAKEOVER_SEEN', true);
      sessionStorage.setItem('TAKEOVER_SEEN', true);
      primaryTakeover.classList.remove('u-hide');
    }
  }