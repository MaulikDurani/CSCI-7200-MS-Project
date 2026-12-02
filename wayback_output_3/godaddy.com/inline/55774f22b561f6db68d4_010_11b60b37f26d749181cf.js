(function() {
  var currentUrl = new URL(document.URL);
  document.querySelectorAll('#id-e8bcbb40-0327-4f75-8e2a-0346ee17adc0 a').forEach(function(elem){
    var itemUrl = new URL(elem.href);
    if (itemUrl.pathname.toLowerCase() === currentUrl.pathname.toLowerCase()) { elem.className += ' selected'; }
  });
})();