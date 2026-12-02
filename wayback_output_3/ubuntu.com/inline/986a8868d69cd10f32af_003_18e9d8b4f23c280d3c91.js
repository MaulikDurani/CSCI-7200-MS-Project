var nav = document.querySelector('.js-show-nav');
  var hash = window.location.hash;
  nav.classList.remove('u-hide');

  // If the page loads with a preselected hash load and open the menu
  if (hash) {
    var selected = nav.querySelector(hash);
    if (selected) {
      selected.onmouseover();
    }
  }

  function fetchDropdown(url, id) {
    const div = document.getElementById(id);
    fetch(url)
    .then(function(response) {
      return response.text();
    })
    .then(function(text) {
      div.innerHTML = text;
    })
    .catch(function(error) {
      console.log('Request failed', error)
    })
  }