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

  function initSearch() {
    var searchButton = document.querySelector('.js-search-button');
    var searchReset = document.querySelector('.p-search-box__reset');
    if (searchButton) {
      searchButton.addEventListener('click', openSearch);
    }

    if (searchReset) {
      searchReset.addEventListener('click', closeSearch);
    }
  }
  initSearch();

  function openSearch(e) {
    e.preventDefault();
    var navigation = document.querySelector('.p-navigation__nav');
    var dropdownWindowOverlay = document.querySelector(".dropdown-window-overlay");
    var banner = document.querySelector(".p-navigation__banner");
    var dropdownWindow = document.querySelector(".dropdown-window");
    var navigationItems = document.querySelector('.p-navigation__items');
    var searchButton = document.querySelector('.js-search-button');
    var search = document.querySelector('.p-navigation__search');
    var searchInput = document.querySelector('.p-search-box__input');
    var searchActive = !search.classList.contains('u-hide');
    search.classList.remove('u-hide');
    searchButton.classList.add('u-hide');
    banner.style= "opacity: 0.4; transition: opacity 0.5s ease-in-out;"
    navigationItems.style= "opacity: 0.4; transition: opacity 0.5s ease-in-out;"
    dropdownWindow.style="z-index: 37;"
    dropdownWindowOverlay.classList.remove("fade-animation");
    navigation.classList.add('has-active-search');
    searchInput.focus();
    dropdownWindowOverlay.addEventListener('click', closeSearch);
    document.addEventListener('keyup', keyPressHandler);
  }

  function closeSearch() {
    var navigation = document.querySelector('.p-navigation__nav');
    var banner = document.querySelector(".p-navigation__banner")
    var dropdownWindow = document.querySelector(".dropdown-window");
    var dropdownWindowOverlay = document.querySelector(".dropdown-window-overlay");
    var navigationItems = document.querySelector('.p-navigation__items');
    var searchButton = document.querySelector('.js-search-button');
    var search = document.querySelector('.p-navigation__search');
    search.classList.add('u-hide');
    banner.style= "opacity: 1;"
    dropdownWindow.style="z-index: 39;"
    navigationItems.style= "opacity: 1;"
    dropdownWindowOverlay.classList.add("fade-animation");
    navigation.classList.remove('has-active-search');
    searchButton.classList.remove('u-hide');
    document.removeEventListener('keyup', keyPressHandler);
    dropdownWindowOverlay.removeEventListener('click', closeSearch);
  }

  function keyPressHandler (e) {
    console.log(e);
    if (e.key === "Escape") {
      closeSearch();
    }
  }