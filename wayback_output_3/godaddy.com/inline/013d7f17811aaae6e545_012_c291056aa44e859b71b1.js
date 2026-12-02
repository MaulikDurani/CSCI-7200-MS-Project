ux.eldorado.ready(function(){
  window.cms = window.cms || {};
  window.cms.prefetch = window.cms.prefetch || [];

  window.cms.prefetch.forEach(function(prefetchUrl) {
    var prefetch = document.createElement('link');
    prefetch.setAttribute('rel', 'prefetch');
    prefetch.setAttribute('href', prefetchUrl);
    prefetch.setAttribute('crossorigin', '');
    document.getElementsByTagName('head')[0].appendChild(prefetch);
  });
});