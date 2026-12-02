lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-9383c2d96376ade94789d7ad3c5073d4.min.js');

  if (window.cms && window.cms.tracking && window.cms.tracking.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.tracking.logTrafficPageLoaded);
  }