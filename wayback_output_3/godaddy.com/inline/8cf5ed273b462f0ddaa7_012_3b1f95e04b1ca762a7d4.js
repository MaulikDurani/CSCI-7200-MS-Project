lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-eb2b3042f46969f9cae71812baa4c35b.min.js');

  if (window.cms && window.cms.tracking && window.cms.tracking.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.tracking.logTrafficPageLoaded);
  }