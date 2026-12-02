if (window.NYTD.Abra('DFP_amzn') === '2_adslot_priority' || window.NYTD.Abra('DFP_amzn') === '3_no_mnet') {
    
  function createScript(url) {
    var newScript = document.createElement('script');
    newScript.src = url;
    document.head.appendChild(newScript);
  };
  function placeAdSlot() {
    createScript('https://www.nytimes.com/ads/scripts-mixins472.min.js');
    createScript('https://www.nytimes.com/ads/manager472.min.js');
  }
  placeAdSlot();

  }