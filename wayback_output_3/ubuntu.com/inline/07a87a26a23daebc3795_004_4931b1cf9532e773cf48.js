var nav = document.querySelector('.js-show-nav');
  var hash = window.location.hash;
  nav.classList.remove('u-hide');

  // If the page loads with a preselected hash load and open the menu
  if (hash) {
    try {
      var selected = nav.querySelector(hash);
    } catch(error) {
      console.warn("Hash " + hash + " not found in topnav");
    }
    if (selected) {
      selected.onmouseover();
    }
  }

  function fetchDropdown(url, id) {
    var div = document.getElementById(id);
    var req = new XMLHttpRequest();
    req.open('GET', url);
    req.send();
    req.addEventListener('load', function() {
      div.innerHTML = this.responseText;
    });
  }