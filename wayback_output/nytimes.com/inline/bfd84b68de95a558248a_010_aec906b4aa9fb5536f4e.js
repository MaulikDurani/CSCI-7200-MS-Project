(function() {
    var getScripts = function() {
      if (window.NYTD.Abra('medianet_toggle') !== '1_block') {
    var readCookie = function(name) {
    match = document.cookie.match(new RegExp(name + '=([^;]+)'));
    if (match) return match[1];
  }
  // Allows media.net if user is not from EEA
  if (readCookie('nyt-gdpr') !== '1') {
    // Allows media.net only if prebid testing is not on
    if (!readCookie('ab7') || readCookie('ab7') !== 'vi-prebid-header=1') {
      var mediaScript = document.createElement("script");
      var cid = '8CU2553YN';
      var domain = 'www.nytimes.com';
      if (window.innerWidth < 600) {
        cid = '8CULO58R6';
      }
      mediaScript.async = true;
      mediaScript.src="https://contextual.media.net/bidexchange.js?cid="+cid+"&dn="+domain+"&https=1";
      document.head.appendChild(mediaScript);
    }
  }

  }
  if (window.NYTD.Abra('medianet_toggle') !== '1_block') {
    var mediaNetCID = '8CU2553YN';
  if (window.innerWidth < 600) {
    mediaNetCID = '8CULO58R6';
  }
  window.advBidxc = window.advBidxc || {};window.advBidxc.renderAd = function() {};
  window.advBidxc.startTime = new Date().getTime(); window.advBidxc.customerId = {mediaNetCID: mediaNetCID};
  window.advBidxc.misc = {"isGptDisabled": 1};

  }
  if (window.NYTD.Abra('amazon_toggle') !== '1_block') {
    
  !function(a9,a,p,s,t,A,g){if(a[a9])return;
  function q(c,r){a[a9]._Q.push([c,r])}a[a9]={
      init:function(){q("i",arguments)},
      fetchBids:function(){q("f",arguments)},
      setDisplayBids:function(){},
      targetingKeys:function(){return[]},_Q:[]};
      A=p.createElement(s);
      A.async=!0;
      A.src=t;
      g=p.getElementsByTagName(s)[0];
      g.parentNode.insertBefore(A,g)}
  ("apstag",window,document,"script","//c.amazon-adsystem.com/aax2/apstag.js");
  apstag.init({
  pubID: '3030',
  adServer: 'googletag',
  params: {
    si_section: 'none'
  }
  });
  
  }
  if (window.NYTD.Abra('index_toggle') !== '1_block') {
    
  var indexScript = document.createElement("script");
  indexScript.async = 'async';
  indexScript.src="https://js-sec.indexww.com/ht/p/183760-179626133031071.js";
  document.head.appendChild(indexScript);

  };
    };
    if (window.NYTD.Abra('DFP_prioritize_defer') !== null && window.NYTD.Abra('DFP_prioritize_defer').indexOf('hb') !== -1 && window.NYTD.Abra('MKT_Redbird_US') === 'Outside_Redbird') {
      var scriptAdded = false;
      window.googletag = window.googletag || {};
      window.googletag.cmd = window.googletag.cmd || [];
      window.googletag.cmd.push(function() {
        window.googletag.pubads().addEventListener('slotOnload', function(e) {
          if (e.slot && typeof e.slot.getSlotElementId === 'function' && e.slot.getSlotElementId() === 'top' && !scriptAdded) {
            getScripts();
            scriptAdded = true;
          }
        });
      });
      setTimeout(function() {
        if (!scriptAdded) {
          getScripts();
          scriptAdded = true;
        }
      }, 10000);
    } else {
      getScripts();
    }
  }());