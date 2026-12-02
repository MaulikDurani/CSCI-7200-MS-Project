lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-79390cb507b7f4697f014fc1482d8858.min.js');

  if (window.cms && window.cms.tracking && window.cms.tracking.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.tracking.logTrafficPageLoaded);
  }