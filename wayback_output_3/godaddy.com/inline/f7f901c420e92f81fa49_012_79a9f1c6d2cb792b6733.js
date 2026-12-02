lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-ba67bacf9a86f797e7f611aa24da120a.min.js');

  if (window.cms && window.cms.tracking && window.cms.tracking.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.tracking.logTrafficPageLoaded);
  }