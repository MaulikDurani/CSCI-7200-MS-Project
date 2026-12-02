jQuery.loadScript = function (url, arg1, arg2) {
  var cache = false, callback = null;
  //arg1 and arg2 can be interchangable
  if ($.isFunction(arg1)){
    callback = arg1;
    cache = arg2 || cache;
  } else {
    cache = arg1 || cache;
    callback = arg2 || callback;
  }
               
  var load = true;
  //check all existing script tags in the page for the url
  jQuery('script[type="text/javascript"]')
    .each(function () { 
      return load = (url != $(this).attr('src')); 
    });
  if (load){
    //didn't find it in the page, so load it
    jQuery.ajax({
      type: 'GET',
      url: url,
      success: callback,
      dataType: 'script',
      cache: cache
    });
  } else {
    //already loaded so just call the callback
    if (jQuery.isFunction(callback)) {
      callback.call(this);
    };
  };
};

var ga = ga || function(){ };

$.loadScript( '//www.google-analytics.com/analytics.js', true, function() {
    ga('create', 'UA-54851853-1', 'auto', {'legacyCookieDomain': 'nic.ru'});

    ga(function(tracker) {
      var clientId = tracker.get('clientId'); // п©п+п¦я¬я+п¦п+пTп¦ clientId пTпT Google Analytics
      document.cookie = "_ga_cid=" + clientId + "; path=/"; // я¦п+я-я-п¦п+п¦п+пTп¦ cookie п¦ _ga_cid
      ga('set', 'dimension3', clientId); //пTп¦п©пTя¦я- clientId п¦п¦я¦ п¦п¦пTп¦п+пЁп+ п©п+п¦я-пTп+п¦п¦я-п¦п¦я¦
    });

    ga('set', 'dimension2', 'Guest');
    ga('send', 'pageview');

    $(document).trigger('ga_loaded');
});