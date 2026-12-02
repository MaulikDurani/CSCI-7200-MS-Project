lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-c4fc22a21116f70716cb008191e31634.min.js');

  if (window.cms && window.cms.tracking && window.cms.tracking.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.tracking.logTrafficPageLoaded);
  }