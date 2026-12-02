(function() {
      if (window.NYTD.Abra('dfp_adslot4v2') === '0_control') {
        window.NYTD.Abra.reportExposure('dfp_adslot4v2');
      }
      if (window.NYTD.Abra('dfp_adslot4v3') !== null) {
        window.NYTD.Abra.reportExposure('dfp_adslot4v3');
      }
      if (!(window.NYTD.Abra('dfp_adslot4v3') === '0_control' || (window.NYTD.Abra('dfp_adslot4v3') === null && (window.NYTD.Abra('dfp_adslot4v2') === null || window.NYTD.Abra('dfp_adslot4v2') === '0_control')))) {
        var AdSlot4=function(){"use strict";function T(n,o,i){var t=document.getElementsByTagName("head")[0],d=document.createElement("script");o&&(d.onload=o),i&&(d.onerror=i),d.src=n,d.async=!0,t.appendChild(d)}var n=window.NYTD&&("0_control"===window.NYTD.Abra("dfp_adslot4v3")||null===window.NYTD.Abra("dfp_adslot4v3")&&(null===window.NYTD.Abra("dfp_adslot4v2")||"0_control"===window.NYTD.Abra("dfp_adslot4v2")));return function(){var D=window.AdSlot4||{};D.cmd=D.cmd||[];var _=!1;if(n)return D;if(D.loadScripts)return D;function N(t){"art, oak"!==t&&"art,oak"!==t||(t="art"),D.cmd.push(function(){D.events.subscribe({name:"AdDefined",scope:"all",callback:function(n){var i,o=[-1];n.sizes.forEach(function(n){n[0]<window.innerWidth&&n[0]>o[0]&&(o=[]).push(n)}),o[0][1]&&window.apstag.fetchBids({slots:[{slotID:n.id,slotName:"".concat(n.id,"_").concat(t,"_web"),sizes:(i=o[0][1],Array.isArray(i)?[[300,250],[728,90],[970,90],[970,250]].filter(function(o){return i.some(function(n){return n[0]===o[0]&&n[1]===o[1]})}):(console.warn("filterSizes() did not receive an array"),[]))}]},function(){window.googletag.cmd.push(function(){window.apstag.setDisplayBids()})})}})})}return D.loadScripts=function(n){var o,i,t,d,e,a,c,s,r=n||{},w=r.loadMnet,u=void 0===w||w,l=r.loadAmazon,p=void 0===l||l,f=r.loadIndex,m=void 0===f||f,v=r.loadBait,g=void 0===v||v,h=r.section,y=void 0===h?"none":h,B=r.pageViewId,x=void 0===B?"":B,A=r.pageType,b=void 0===A?"":A;_||("1"===(c="nyt-gdpr",(s=document.cookie.match(new RegExp("".concat(c,"=([^;]+)"))))?s[1]:"")||(e=document.referrer||"",(a=/([a-zA-Z0-9_\-.]+)(@|%40)([a-zA-Z0-9_\-.]+).([a-zA-Z]{2,5})/).test(e)||a.test(window.location.href))||(!u||window.advBidxc&&window.advBidxc.isLoaded||(t=x,d="8CU2553YN",window.innerWidth<740&&(d="8CULO58R6"),T("https://contextual.media.net/bidexchange.js?cid=".concat(d,"&dn=").concat("www.nytimes.com","&https=1"),function(){window.advBidxc&&window.advBidxc.isLoaded||console.warn("Media.net not loading properly")},function(){D.cmd.push(function(){D.events.publish({name:"BidderError",value:{type:"Mnet"}})})}),window.advBidxc=window.advBidxc||{},window.advBidxc.renderAd=function(){},window.advBidxc.startTime=(new Date).getTime(),window.advBidxc.customerId={mediaNetCID:d},window.advBidxc.misc={isGptDisabled:1},t&&(window.advBidxc.misc.keywords=t)),p&&!window.apstag&&(o=y,i=b,function(i,t){function n(n,o){t[i]._Q.push([n,o])}t[i]||(t[i]={init:function(){n("i",arguments)},fetchBids:function(){n("f",arguments)},setDisplayBids:function(){},targetingKeys:function(){return[]},_Q:[]})}("apstag",window),T("//c.amazon-adsystem.com/aax2/apstag.js",function(){window.apstag||console.warn("A9 not loading properly")},function(){D.cmd.push(function(){D.events.publish({name:"BidderError",value:{type:"A9"}})})}),window.apstag.init({pubID:"3030",adServer:"googletag",params:{si_section:o}}),N(i)),m&&!window.headertag&&T("https://js-sec.indexww.com/ht/p/183760-179626133031071.js",function(){window.headertag||console.warn("Index not loading properly")},function(){D.cmd.push(function(){D.events.publish({name:"BidderError",value:{type:"Index"}})})})),g&&T("https://static01.nyt.com/ads/google/adsbygoogle.js",function(){},function(){D.cmd.push(function(){D.events.publish({name:"AdEmpty",value:{type:"AdBlockOn"}})})}),_=!0)},window.AdSlot4=D}()}();
        AdSlot4.loadScripts({
          loadMnet: window.NYTD.Abra('medianet_toggle') !== '1_block',
          loadIndex: window.NYTD.Abra('index_toggle') !== '1_block' && window.NYTD.Abra('dfp_ix') !== '1_no_ix',
          loadAmazon: window.NYTD.Abra('amazon_toggle') !== '1_block',
          section: 'home',
          pageType: 'hp',
          pageViewId: window.NYTD.PageViewId.current,
        });
        (function () { var _f=function(e){var t=performance.navigation&&1===performance.navigation.type;function o(){return window.matchMedia("(max-width: 739px)").matches}function r(e){var r,n,i,d,a,p,u=function(){var e=window.userXhrObject&&""!==window.userXhrObject.responseText&&JSON.parse(window.userXhrObject.responseText).data||null,t=null;return e&&e.user&&e.user.userInfo&&(t=e.user.userInfo.demographics),t}();return u?(n=e,d=(r=u)&&r.emailSubscriptions,(a=r&&r.bundleSubscriptions)&&n&&(n.sub="reg",d&&d.length&&(n.em=d.toString().toLowerCase()),r.wat&&(n.wat=r.wat.toLowerCase()),a&&a.length&&a[0].bundle&&(i=a[0],n.sub=i.bundle.toLowerCase(),i.source&&(n.subsrc=i.source.toLowerCase()),i.promotion&&(n.subprm=i.promotion),i.in_grace&&(n.grace=i.in_grace.toString()))),e=n):e.sub="anon",o()?(e.prop="mnyt",e.plat="mweb",e.ver="mvi"):(e.prop="nyt",e.plat="web",e.ver="vi"),"hp"===e.typ&&(document.referrer&&(e.topref=document.referrer),t&&(e.refresh="manual")),e.abra_dfp=(p=document.documentElement.getAttribute("data-nyt-ab"))?p.split(" ").reduce(function(e,t){var o=t.split("="),r=o[0].toLowerCase(),n=o[1];return(r.indexOf("dfp")>-1||r.indexOf("redbird")>-1)&&e.push(r+"_"+n),e},[]):"",e.page_view_id=window.NYTD.PageViewId.current,e}var n=e||{},i=n.adTargeting||{},d=n.adUnitPath||"/29390238/nyt/homepage",a=n.offset||400,p=n.hideTopAd||o(),u=n.lockdownAds||!1,s=n.sizeMapping||{top:[[970,["fluid",[728,90],[970,90],[970,250],[1605,300]]],[728,["fluid",[728,90],[1605,300]]],[0,["fluid",[300,250],[300,420]]]],fp1:[[0,[195,250]]],fp2:[[0,[195,250]]],fp3:[[0,[195,250]]],interstitial:[[0,[[1,1],[640,480]]]],mktg:[[1020,[300,250]],[0,[]]],pencil:[[728,[[336,46]],[0,[]]]],pp_edpick:[[0,["fluid"]]],pp_morein:[[0,["fluid"],[210,218]]],ribbon:[[0,["fluid"]]],sponsor:[[765,[150,50]],[0,[320,25]]],supplemental:[[1020,[[300,250],[300,600]]],[0,[]]],default:[[970,["fluid",[728,90],[970,90],[970,250],[1605,300]]],[728,["fluid",[728,90],[300,250],[1605,300]]],[0,["fluid",[300,250],[300,420]]]]},l=n.dfpToggleName||"dfp_home_toggle";window.AdSlot4=window.AdSlot4||{},window.AdSlot4.cmd=window.AdSlot4.cmd||[],window.AdSlot4.cmd.push(function(){window.AdSlot4.init({adTargeting:r(i),adUnitPath:d,sizeMapping:s,offset:a,haltDFP:"1_block"===window.NYTD.Abra(l),hideTopAd:p,lockdownAds:u}),window.NYTD.Abra.reportExposure("dfp_adslot4v2")})};;_f.apply(null, [{"adTargeting":{"edn":"us","sov":"4","test":"projectvi","ver":"vi","typ":"hp","plat":"web","als_test":"1560641688760","prop":"nyt","gscat":"neg_mastercard,gs_entertain,neg_hearts,gs_politics,gs_politics_misc,gs_health,neg_msft,gs_entertain_music,gs_entertain_perfarts,gv_death_injury"}}]); })();
      } else {
        if (window.NYTD.Abra('medianet_toggle') !== '1_block') {
    var readCookie = function(name) {
    match = document.cookie.match(new RegExp(name + '=([^;]+)'));
    if (match) return match[1];
  }
  // Allows media.net if user is not from EEA
  if (readCookie('nyt-gdpr') !== '1' && !(window.advBidxc && window.advBidxc.isLoaded)) {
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
  if (window.NYTD.Abra('index_toggle') !== '1_block' && window.NYTD.Abra('dfp_ix') !== '1_no_ix') {
    
  if (!window.headertag) {
    var indexScript = document.createElement("script");
    indexScript.async = 'async';
    indexScript.src="https://js-sec.indexww.com/ht/p/183760-179626133031071.js";
    document.head.appendChild(indexScript);
  }

  }
      }
    })();