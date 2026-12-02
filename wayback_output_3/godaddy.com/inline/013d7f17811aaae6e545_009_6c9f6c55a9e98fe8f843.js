lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-2ff102e2d9db724625696d4af95e9347.min.js');

  if (window.cms && window.cms.logTrafficPageLoaded) {
    lazy.addToWindowLoad(window.cms.logTrafficPageLoaded);
  }