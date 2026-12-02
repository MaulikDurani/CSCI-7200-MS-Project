if (ux.config['disableBrowserDeprecation'] !== true) {
  ux.ready(function() {
    $('<div id="uxh-browser-dep" />')
      .prependTo(document.body)
      .sfBrowser({"ignored":[{"ua":"mobile"}]});
  });
}