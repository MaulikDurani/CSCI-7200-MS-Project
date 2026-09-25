function downloadDeferedCSS(link) {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = link;
    l.media = 'all';

    var h = document.getElementsByTagName('head')[0];
    h.parentNode.insertBefore(l, h);
  }

  function downloadDeferedJS(src) {
    var element = document.createElement("script");
    element.src = src;
    document.body.appendChild(element);
  }