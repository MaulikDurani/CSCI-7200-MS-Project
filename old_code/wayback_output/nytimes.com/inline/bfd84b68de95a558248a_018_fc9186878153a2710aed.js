(function(w, l) {
  w[l] = w[l] || [];
  w[l].push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js'
  });
})(window, 'dataLayer');
(function(){
  var url = 'https://et.nytimes.com/pixel' +
    '?url=' + window.location.href +
    '&referrer=' + document.referrer +
    '&subject=module-interactions' +
    '&moduleData=%7B%22module%22%3A%22nyt-vi-page-pixel%22%2C%22pgType%22%3A%22Homepage%22%2C%22eventName%22%3A%22Impression%22%2C%22action%22%3A%22Impression%22%7D' +
    '&sourceApp=nyt-vi&instant=1' +
    '&_=' + Date.now();
  var img = document.createElement('img');
  img.src = url;
  img.style.cssText = 'position: absolute; z-index: -999999; left: -1000px; top: -1000px;';
  document.body.appendChild(img);
})();