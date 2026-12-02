(function(r) {
    var brandedKeyword = function(ref) {
      var match1 = new RegExp("((google|yahoo|bing)(.*)&?q=([^&]*)shopify)", "gi").test(ref);
      return (match1);
    }

    var match1 = new RegExp("[\\?&](source|r|ref)=([^&#]*)", "gi").exec(r);
    if(match1 && !brandedKeyword(document.referrer)) {
      var days = 30;
      var date = new Date();
      date.setTime(date.getTime()+days*86400000);
      document.cookie = "source=" + match1[2] + ";expires=" + date.toUTCString() + ";domain=.shopify.com;path=/";
    }
  })(window.location.href);