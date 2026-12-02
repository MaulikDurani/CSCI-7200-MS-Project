lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-14f195ec1bb78d9d34af1424f3bd80e7.min.js');

  if (window.cms && window.cms.tracking && window.cms.tracking.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.tracking.logTrafficPageLoaded);
  }