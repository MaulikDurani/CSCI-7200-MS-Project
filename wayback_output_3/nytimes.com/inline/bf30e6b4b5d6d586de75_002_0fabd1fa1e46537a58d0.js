// 56.602000000000004kB
      window.viHeadScriptSize = 56.602000000000004;
      window.NYTD = {};
      window.vi = window.vi || {};
      window.vi.pageType = { type: 'Homepage', edge: 'vi-homepage'};
      (function () { var _f=function(e){window.vi=window.vi||{},window.vi.env=Object.freeze(e)};;_f.apply(null, [{"JKIDD_PATH":"https://a.nytimes.com/svc/nyt/data-layer","ET2_URL":"https://a.et.nytimes.com","ALS_URL":"https://als-svc.nytimes.com","WEDDINGS_PATH":"https://content.api.nytimes.com","GDPR_PATH":"https://us-central1-nyt-dsra-prd.cloudfunctions.net/datagov-dsr-formhandler","RECAPTCHA_SITEKEY":"6LevSGcUAAAAAF-7fVZF05VTRiXvBDAY4vBSPaTF","ABRA_ET_URL":"//et.nytimes.com","NODE_ENV":"production","EXPERIMENTAL_ROUTE_PREFIX":"","ENVIRONMENT":"prd","RELEASE":"ee565323269c2b5010971cb0c43266ebe08b2c36","RELEASE_TAG":"v2191","AUTH_HOST":"https://myaccount.nytimes.com","SWG_PUBLICATION_ID":"nytimes.com","GQL_FETCH_TIMEOUT":"4000","GOOGLE_CLIENT_ID":"1005640118348-amh5tgkq641oru4fbhr3psm3gt2tcc94.apps.googleusercontent.com","STORY_SURROGATE_CONTROL":"max-age=300, stale-if-error=259200, stale-while-revalidate=259200"}]); })();;

try {
 
  var marks = ['first-paint', 'first-contentful-paint', 'userBtnRender', 'appRenderTime'];

  var observer = new window.PerformanceObserver(function(list) {
    var entries = list.getEntries();
    for (var i = 0; i < entries.length; i += 1) {
      var entry = entries[i];
      if (marks.indexOf(entry.name) > -1) {
        var performance = {};
        performance[entry.name] = Math.round(entry.duration || entry.startTime);
        (window.dataLayer = window.dataLayer || []).push({
          event: 'performance',
          pageview: {
            performance: performance,
          },
        });
      }
    }
  });
 
  observer.observe({ entryTypes: ['mark', 'measure', 'paint'] });
} catch(e) {};(function() {
 
  if (window.BOOMR && (window.BOOMR.version || window.BOOMR.snippetExecuted)) {
      return;
  }

  window.BOOMR = window.BOOMR || {};
  window.BOOMR.snippetStart = new Date().getTime();
  window.BOOMR.snippetExecuted = true;
  window.BOOMR.snippetVersion = 14;

  window.BOOMR.url = "https://s.go-mpulse.net/boomerang/" +
    "ATH8A-MAMN8-XPXCH-N5KAX-8D239";

  var
      where = document.currentScript || document.getElementsByTagName("script")[0],
     
      parentNode = where.parentNode,
     
      promoted = false,
     
      LOADER_TIMEOUT = 3000;

 
  function promote() {
      if (promoted) {
          return;
      }

      var script = document.createElement("script");
      script.id = "boomr-scr-as";
      script.src = window.BOOMR.url;

     
     
      script.async = true;

      parentNode.appendChild(script);

      promoted = true;
  }

 
 
  function iframeLoader(wasFallback) {
      promoted = true;

      var dom, doc = document, bootstrap, iframe, iframeStyle, win = window;

      window.BOOMR.snippetMethod = wasFallback ? "if" : "i";

     
      bootstrap = function(parent, scriptId) {
          var script = doc.createElement("script");
          script.id = scriptId || "boomr-if-as";
          script.src = window.BOOMR.url;

          BOOMR_lstart = new Date().getTime();

          parent = parent || doc.body;
          parent.appendChild(script);
      };

     
     
      if (!window.addEventListener && window.attachEvent && navigator.userAgent.match(/MSIE [67]\./)) {
          window.BOOMR.snippetMethod = "s";

          bootstrap(parentNode, "boomr-async");
          return;
      }

     
      iframe = document.createElement("IFRAME");

     
      iframe.src = "about:blank";

     
      iframe.title = "";
      iframe.role = "presentation";

     
      iframe.loading = "eager";

     
      iframeStyle = (iframe.frameElement || iframe).style;
      iframeStyle.width = 0;
      iframeStyle.height = 0;
      iframeStyle.border = 0;
      iframeStyle.display = "none";

     
      parentNode.appendChild(iframe);

     
      try {
          win = iframe.contentWindow;
          doc = win.document.open();
      }
      catch (e) {
         
         

         
          dom = document.domain;

         
         
         
          iframe.src = "javascript:var d=document.open();d.domain='" + dom + "';void 0;";
          win = iframe.contentWindow;

          doc = win.document.open();
      }

      if (dom) {
         
          doc._boomrl = function() {
              this.domain = dom;
              bootstrap();
          };

         
         
          doc.write("<bo" + "dy onload='document._boomrl();'>");
      }
      else {
         
          win._boomrl = function() {
              bootstrap();
          };

          if (win.addEventListener) {
              win.addEventListener("load", win._boomrl, false);
          }
          else if (win.attachEvent) {
              win.attachEvent("onload", win._boomrl);
          }
      }

     
      doc.close();
  }

 
  var link = document.createElement("link");

  if (link.relList &&
      typeof link.relList.supports === "function" &&
      link.relList.supports("preload") &&
      ("as" in link)) {
      window.BOOMR.snippetMethod = "p";

     
      link.href = window.BOOMR.url;
      link.rel  = "preload";
      link.as   = "script";

     
      link.addEventListener("load", promote);
      link.addEventListener("error", function() {
          iframeLoader(true);
      });

     
      setTimeout(function() {
          if (!promoted) {
              iframeLoader(true);
          }
      }, LOADER_TIMEOUT);

     
      BOOMR_lstart = new Date().getTime();

     
      parentNode.appendChild(link);
  }
  else {
     
      iframeLoader(false);
  }

 
  function boomerangSaveLoadTime(e) {
      window.BOOMR_onload = (e && e.timeStamp) || new Date().getTime();
  }

  if (window.addEventListener) {
      window.addEventListener("load", boomerangSaveLoadTime, false);
  }
  else if (window.attachEvent) {
      window.attachEvent("onload", boomerangSaveLoadTime);
  }
})();
;
!function(c,t){var s,p,d,u,g,l=[],
_="object"==typeof c.navigator&&"string"==typeof c.navigator.userAgent&&/iP(ad|hone|od)/.test(
c.navigator.userAgent),f="object"==typeof c.navigator&&c.navigator.sendBeacon,
y=f?_?"xhr_ios":"beacon":"xhr";function v(){var t,e,n=c.crypto||c.msCrypto;if(n)e=n.getRandomValues(
new Uint8Array(18));else for(e=[];e.length<18;)e.push(256*Math.random()^255&(t=t||+new Date)),
t=Math.floor(t/256);return btoa(String.fromCharCode.apply(String,e)).replace(/\+/g,"-").replace(
/\//g,"_")}if(c.nyt_et)try{console.warn("et2 snippet should only load once per page")}catch(t
){}else c.nyt_et=function(){var t,e,n,i,r={pv_id:"",ctx_id:"",intra:!1},o=arguments;function a(r){
l.length&&(function(t,e,n){if("beacon"===y||f&&r)return c.navigator.sendBeacon(t,e)
;var i="undefined"!=typeof XMLHttpRequest?new XMLHttpRequest:new ActiveXObject("Microsoft.XMLHTTP")
;i.open("POST",t),i.withCredentials=!0,i.setRequestHeader("Accept","*/*"),
"string"==typeof e?i.setRequestHeader("Content-Type","text/plain;charset=UTF-8"
):"[object Blob]"==={}.toString.call(e)&&e.type&&i.setRequestHeader("Content-Type",e.type);try{
i.send(e)}catch(t){}}(s+"track",JSON.stringify(l)),l.length=0,clearTimeout(g),g=null)}if(
"string"==typeof o[0]&&/init/.test(o[0])&&(r=function(t,e){var n="",i="",r=!1;if(
"string"==typeof t&&"init"==t&&"object"==typeof e&&("boolean"==typeof e.intranet&&1==e.intranet&&(
r="true"),"string"==typeof e.pv_id_override&&"string"==typeof e.ctx_id_override))if(
24<=e.pv_id_override.length&&24<=e.ctx_id_override.length)n=e.pv_id_override,
i=e.ctx_id_override;else try{console.warn("override id(s) must be >= 24 chars long")}catch(t){}
return{pv_id:n,ctx_id:i,intra:r}}(o[0],o[3]),d=r.pv_id||v(),"init"==o[0]&&!p)){if(p=r.ctx_id||v(),
"string"!=typeof o[1]||!/^http/.test(o[1]))throw new Error("init must include an et host url");if(
s=String(o[1]).replace(/([^\/])$/,"$1/"),"string"!=typeof o[2])throw new Error(
"init must include a source app name");u=o[2]}o[o.length-1]&&"object"==typeof o[o.length-1]&&(
t=o[o.length-1]),t||/init/.test(o[0])?t&&!t.subject&&console.warn(
"event data {} must include a subject"):console.warn(
"when invoked without 'init' or 'pageinit', nyt_et() must include a event data"),s&&t&&t.subject&&(
e=t.subject,delete t.subject,i="page_exit"==e||"ob_click"==(t.eventData||{}).type,
n="page"==e||"page_soft"==e?d:v(),l.push({context_id:p,pageview_id:d,event_id:n,client_lib:"v1.1.4",
sourceApp:u,intranet:r.intra?1:void 0,subject:e,how:i&&_&&f?"beacon_ios":y,client_ts:+new Date,
data:JSON.parse(JSON.stringify(t))}),"send"==o[0]||n==d||i?a(i):g||(g=setTimeout(a,5500)))},
c.nyt_et.get_pageview_id=function(){return d},c.nyt_et.get_context_id=function(){return p},
c.nyt_et.get_host=function(){return s}}(window);
;
  (function initWebUnifiedTracking(root) {
  var _root;

  root = root || (typeof window !== 'undefined' ? window : undefined);
  var UnifiedTracking = ((_root = root) === null || _root === void 0 ? void 0 : _root.UnifiedTracking) || {};
  UnifiedTracking.context = 'web';

  if (!root) {
    return UnifiedTracking;
  }

  root.UnifiedTracking = UnifiedTracking;

  UnifiedTracking.sendAnalytic = function sendAnalytic(eventName, dataBlob) {
    root.dataLayer = root.dataLayer || [];

    if (Array.isArray(root.dataLayer)) {
      // Don't use a spread operator here for babel reasons
      dataBlob.event = dataBlob.event || eventName;
      root.dataLayer.push(dataBlob);
    }

    return Promise.resolve({
      success: true
    });
  };

  return UnifiedTracking;
})(window);
;!function(r){var n,t;r=r||self,n=r.Abra,(t=r.Abra=function(){"use strict";var r=Array.isArray,n=function(r,n,t){var e=r(t,n),u=e[0],o=e[1];if(null==u||""===u)return n;for(var i=String(u).split("."),a=0;a<i.length&&(n=n[i[a]]);a++);return null==n&&(n=o),null!=n?n:null},t=function(r,n,t){return r(t,n).reduce((function(r,n){return parseFloat(r)+parseFloat(n)}),0)},e=function(r,n,t){var e=r(t,n);return e[0]/e[1]},u=function(r,n,t){var e=r(t,n);return e[0]%e[1]},o=function(r,n,t){return r(t,n).reduce((function(r,n){return parseFloat(r)*parseFloat(n)}),1)},i=function(r,n,t){var e=r(t,n),u=e[0],o=e[1];return void 0===o?-u:u-o};function a(n){return!(r(n)&&0===n.length||!n)}var f=function(r,n,t){for(var e,u=0;u<t.length;u++)if(!a(e=r(t[u],n)))return e;return e},c=function(r,n,t){var e;for(e=0;e<t.length-1;e+=2)if(a(r(t[e],n)))return r(t[e+1],n);return t.length===e+1?r(t[e],n):null},l=function(r,n,t){return!a(r(t,n)[0])},v=function(r,n,t){for(var e,u=0;u<t.length;u++)if(a(e=r(t[u],n)))return e;return e},d=function(r,n,t){var e=r(t,n);return e[0]===e[1]},s=function(r,n,t){var e=r(t,n);return e[0]!==e[1]},h=function(r,n,t){var e=r(t,n),u=e[0],o=e[1];return!(!o||void 0===o.indexOf)&&-1!==o.indexOf(u)},g=function(r,n,t){var e=r(t,n);return e[0]>e[1]},p=function(r,n,t){var e=r(t,n);return e[0]>=e[1]},b=function(r,n,t){var e=r(t,n),u=e[0],o=e[1],i=e[2];return void 0===i?u<o:u<o&&o<i},w=function(r,n,t){var e=r(t,n),u=e[0],o=e[1],i=e[2];return void 0===i?u<=o:u<=o&&o<=i},y=function(r,n,t){var e=t[0],u=t[1],o=t.slice(2),i=r(e,n);if(!i)return null;if(0===o.length)return null;if(1===o.length)return r(o[0],n);if(4294967295===o[0])return r(o[1],n);for(var a=function(r){var n,t,e,u,o,i=[],a=[t=1732584193,e=4023233417,~t,~e,3285377520],f=[],c=unescape(encodeURI(r))+"\x80",l=c.length;for(f[r=--l/4+2|15]=8*l;~l;)f[l>>2]|=c.charCodeAt(l)<<8*~l--;for(n=l=0;n<r;n+=16){for(t=a;l<80;t=[t[4]+(i[l]=l<16?~~f[n+l]:2*c|c<0)+1518500249+[e&u|~e&o,c=341275144+(e^u^o),882459459+(e&u|e&o|u&o),c+1535694389][l++/5>>2]+((c=t[0])<<5|c>>>27),c,e<<30|e>>>2,u,o])c=i[l-3]^i[l-8]^i[l-14]^i[l-16],e=t[1],u=t[2],o=t[3];for(l=5;l;)a[--l]+=t[l]}return a[0]>>>0}(i+" "+r(u,n));o.length>1;){var f=o.splice(0,2),c=f[0],l=f[1];if(a<=r(c,n))return r(l,n)}return 0===o.length?null:r(o[0],n)},k=function(r,n,t){var e=t[0],u=t[1],o=r(e,n);return null==o?null:new RegExp(u).test(o)};return function(a,m,O,A){void 0===a&&(a={}),void 0===m&&(m={}),void 0===O&&(O={}),void 0===A&&(A=!1);var j=function(){var r={},n=function(n){if(n)for(var t,e=decodeURIComponent(n[1]),u=/(?:^|,)([^,=]+)=([^,]*)/g;t=u.exec(e);){var o=t,i=o[1],a=o[2];r[i]=a||null}};n(document.cookie.match(/(?:^|;) *abra-overrides=([^;]+)/)),n(window.location.search.match(/(?:\?|&)abra-overrides=([^&]+)/));var t=/(?:^|;) *abra-nuke=true(?:;|$)/.test(document.cookie)||/(?:\?|&)abra-nuke=true(?:&|$)/.test(window.location.search);return[r,t]}(),x=j[0],E=j[1];Object.keys(O).forEach((function(r){x[r]=O[r]}));var F,C=A||E,R=(F={var:n,if:c,"===":d,"!==":s,and:f,or:v,"!":l,">":g,">=":p,"<":b,"<=":w,"+":t,"-":i,"*":o,"/":e,"%":u,in:h,abtest_partition:y,regex_match:k,ref:function(r,n,t){var e=r(t,n)[0];return U(e)}},function n(t,e){if(e||(e={}),r(t))return t.map((function(r){return n(r,e)}));if(!function(n){return"object"==typeof n&&null!==n&&!r(n)&&1===Object.keys(n).length}(t))return t;var u=function(r){return Object.keys(r)[0]}(t),o=t[u];r(o)||(o=[o]);var i=F[u];if(!i)throw new Error("Unrecognized operation "+u);return i(n,e,o)}),U=function(r){if(!r)return null;var n=x[r];if(void 0===n){if(!C){if(Object.prototype.hasOwnProperty.call(x,r))throw new Error("circular logic");x[r]=void 0,n=R(a[r],m)}void 0===n&&(n=null),x[r]=n}return n};return U}}()).noConflict=function(){return r.Abra=n,t}}(this);
;(function () { var NYTD="undefined"!=typeof window&&window.NYTD?window.NYTD:{};function setupTimeZone(){var e='[data-timezone][data-timezone~="'+(new Date).getHours()+'"] { display: block }',t=document.createElement("style");t.innerHTML=e,document.head.appendChild(t)}function getUserAgent(){return window.navigator.userAgent||window.navigator.vendor||window.opera||""}function userAgentIndicatesiOS(e){return-1!==e.indexOf("nytios")}function userAgentIndicatesAndroid(e){return-1!==e.indexOf("nyt_android")}function addNYTAppClass(){var e=getUserAgent(),t=userAgentIndicatesAndroid(e),n=userAgentIndicatesiOS(e);(t||n)&&(document.documentElement.classList.add("NYTApp"),document.documentElement.classList.add(n?"IOS":"ANDROID"))}function addNYTPageTypeClass(){var e=window.vi.pageType.edge;e&&document.documentElement.classList.add("nytapp-"+e)}function setupPageViewId(){NYTD.PageViewId={},NYTD.PageViewId.update=function(){return"undefined"!=typeof nyt_et&&"function"==typeof window.nyt_et.get_pageview_id?(window.nyt_et("pageinit"),NYTD.PageViewId.current=window.nyt_et.get_pageview_id()):NYTD.PageViewId.current="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"===e?t:3&t|8).toString(16)}),NYTD.PageViewId.current}}var _f=function(e){e=e||{};try{document.domain="nytimes.com"}catch(e){}window.swgUserInfoXhrObject=new XMLHttpRequest,setupPageViewId(),setupTimeZone(),addNYTAppClass(),addNYTPageTypeClass(),window.nyt_et&&"function"==typeof window.nyt_et&&window.nyt_et("init",vi.env.ET2_URL,"nyt-vi",{subject:"page",canonicalUrl:(document.querySelector("link[rel=canonical]")||{}).href,articleId:(document.querySelector("meta[name=articleid]")||{}).content,nyt_uri:(document.querySelector("meta[name=nyt_uri]")||{}).content,pubpEventId:(document.querySelector("meta[name=pubp_event_id]")||{}).content,url:location.href,referrer:document.referrer||void 0,client_tz_offset:(new Date).getTimezoneOffset(),fastly_headers:e.fastlyHeaders||{}}),"undefined"!=typeof nyt_et&&"function"==typeof window.nyt_et.get_pageview_id?NYTD.PageViewId.current=window.nyt_et.get_pageview_id():NYTD.PageViewId.update()};;_f.apply(null, []); })();;(function () { var NYTD="undefined"!=typeof window&&window.NYTD?window.NYTD:{};var _f=function(t){window.Abra&&"function"==typeof window.Abra&&(NYTD.Abra=function(r){var a=(r.document.cookie.match(/(?:^|;) *nyt-a=([^;]*)/)||[])[1],e=[];r.dataLayer=r.dataLayer||[],o.config=t.abraConfig||{},o.reportedAllocations={},o.reportedExposures={};var n=(t.abraURL||"").match(/current[/]([a-zA-Z-]+).json/i);o.integration=n&&n.length>1?n[1]:"";try{o.version=r.Abra(o.config)(".ver")}catch(t){o.version=0}function o(t){return o.getAbraSync(t).variant}return o.getAbraSync=function(t){var e=null,n=!1;try{e=r.Abra(o.config,{agent_id:a})(t),n=!0}catch(t){}return{variant:e,allocated:n}},o.reportExposure=function(t){var a=o.getAbraSync(t).variant;void 0!==o.reportedExposures[t]&&a===o.reportedExposures[t]||(o.reportedExposures[t]=a,r.dataLayer.push({event:"ab-expose",abtest:{test:t,variant:a||"0",config_ver:o.version,integration:o.integration}}))},Object.keys(o.config).filter(function(t){return!t.includes(".")}).forEach(function(t){var r=o.getAbraSync(t);r.allocated&&(o.reportedAllocations[t]=r.variant,e.push({test:t,variant:r.variant}))}),r.dataLayer.push({event:"ab-alloc",abtest:{batch:e}}),o}(this))};;_f.apply(null, [{"abraConfig":{".ver":7252,"styln-coronavirus-vaccines-keepup":{"if":[{"and":[{"===":[{"ref":"styln-coronavirus-vaccines"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus-vaccines-keepup",214748364,"0_Control",4294967295,"1_Show"]}]},"APP_2021H1_SLS":{"if":[{"and":[{"===":[{"var":"user_type"},"sub"]}]},{"abtest_partition":[{"var":"regi_id"},"APP_2021H1_SLS",128849018,"0_Control",1288490188,"1_share",1374389534,"0_Control",2147483647,"1_share",2362232012,"0_Control",4294967295,"1_share"]}]},"styln-retirement-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-retirement-guide",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-well-fitness":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-well-fitness",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-awards-season":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-awards-season",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-israel-coalition-level-up":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-israel-coalition-level-up",2147483647,"0_Control",4294967295,"1_Show"]}]},"MAPS_newsletterbuffet_non_elections":{"if":[{"and":[{"in":[{"var":"user_type"},["anon","regi"]]}]},{"abtest_partition":[{"var":"agent_id"},"MAPS_newsletterbuffet_non_elections",429496729,"0_Control",2362232012,"1_bottomofstory_algofirst",4294967295,"2_bottomofstory_algolast"]}]},"styln-big-tech-inlines":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-big-tech-inlines",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-covid-treatments":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-covid-treatments",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-coronavirus":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-nobel-2020":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-nobel-2020",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-nyc-mayor-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-nyc-mayor-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-stimulus":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-stimulus",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-impeachment2":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-impeachment2",128849018,"0_Control",4294967295,"1_Show"]}]},"styln-trending-primary-asset":{"abtest_partition":[{"var":"agent_id"},"styln-trending-primary-asset",2147483647,"0_Control",4294967295,"1_Show"]},"MKT_segops_bar_one_test":{"if":[{"and":[{"in":[{"var":"user_type"},["anon","regi"]]},{"in":[{"var":"geo_country"},["US","CA","GB","AT","BE","CH","DE","DK","FR","IE","LU","NL","NO","SE","HK","IL","JP","KR","NZ","SG","CZ","ES","GR","HU","IT","PL","PT","RO","NP","PK","TW","AE"]]}]},{"abtest_partition":[{"var":"agent_id"},"MKT_segops_bar_one_test",858993458,"0_Control",1717986917,"1_Cooking_Button",2576980377,"2_Games_Button",3435973836,"3_News_Button",4294967295,"4_Home_Delivery_Button"]}]},"styln-at-home-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-at-home-guide",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-primary-assets-block":{"abtest_partition":[{"var":"agent_id"},"styln-primary-assets-block",1073741823,"0_Control",4294967295,"1_Show"]},"styln-best-2020":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-best-2020",214748364,"0_Control",4294967295,"1_Show"]}]},"STYLN_more_in_storylines_recirc":{"abtest_partition":[{"var":"agent_id"},"STYLN_more_in_storylines_recirc",42949672,"0_control",85899345,"1_variant"]},"styln-floyd-trial":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-floyd-trial",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-coronavirus-es":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus-es",214748364,"0_Control",4294967295,"1_Show"]}]},"DFP_blockDetect_0221":{"abtest_partition":[{"var":"agent_id"},"DFP_blockDetect_0221",1073741823,"1_network_detection",4294967295,null]},"styln-coronavirus-footer":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]},{"===":[{"ref":"styln-coronavirus"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus-footer",1073741823,"0_Control",4294967295,"1_Show"]}]},"styln-climate-guide":{"if":[{"and":[{"===":[{"ref":"styln-climate"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-climate-guide",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-coronavirus-schools-reopening":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]},{"===":[{"ref":"styln-coronavirus"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus-schools-reopening",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-coronavirus-vaccines":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus-vaccines",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-comments":{"abtest_partition":[{"var":"agent_id"},"styln-comments",2147483647,"0_Control",4294967295,"1_Show"]},"styln-thanksgiving":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-thanksgiving",214748364,"0_Control",4294967295,"1_Show"]}]},"STYLN_elevate_series_collections":{"abtest_partition":[{"var":"agent_id"},"STYLN_elevate_series_collections",4294967295,"1_elevate_series_collections"]},"MAPS_newsletterbuffet_elections":{"if":[{"and":[{"in":[{"var":"user_type"},["anon","regi"]]}]},{"abtest_partition":[{"var":"agent_id"},"MAPS_newsletterbuffet_elections",214748364,"0_Control",1181116005,"1_bottomofstory_algofirst",2147483647,"2_bottomofstory_algolast",4294967295,null]}]},"styln-procrastination-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-procrastination-guide",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-mars":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-mars",214748364,"0_Control",4294967295,"1_Show"]}]},"MKT_first_party_data_survey_subs_inline":{"abtest_partition":[{"var":"agent_id"},"MKT_first_party_data_survey_subs_inline",4080218930,"0_control",4294967295,"1_survey"]},"ON_testIgnoreMe_0902":{"if":[{"and":[{"!":{"in":[{"var":"user_type"},["sub"]]}}]},{"abtest_partition":[{"var":"regi_id"},"ON_testIgnoreMe_0902",2147483647,"0_Control",4294967295,"1_variant"]}]},"styln_climate_keepup":{"if":[{"and":[{"===":[{"ref":"styln-climate"},"1_Show"]},{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln_climate_keepup",1073741823,"0_control",4294967295,"1_variant"]}]},"InvolChurn_CopyUpdate":{"abtest_partition":[{"var":"agent_id"},"InvolChurn_CopyUpdate",2147483647,"0_control",4294967295,"1_concisemessage"]},"SA_breadth_step_01_0421":{"abtest_partition":[{"var":"regi_id"},"SA_breadth_step_01_0421",2147483647,"0_control",4294967295,"0_control"]},"dfp_1p2":{"abtest_partition":[{"var":"agent_id"},"dfp_1p2",1431512599,"0_control",2863025199,"1_bk",4294537798,"2_fp"]},"styln-scotus-bigcases":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-scotus-bigcases"]}]},"styln-climate":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-climate",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-vaccine-glossary":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]},{"===":[{"ref":"styln-coronavirus-vaccines"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-vaccine-glossary",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-travel-return-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-travel-return-guide",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-stimulus-faq":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]},{"===":[{"ref":"styln-stimulus"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-stimulus-faq",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-top-links2":{"if":[{"and":[{"!":{"in":[{"ref":"STYLN_pharmacy_components"},["hide"]]}}]},{"abtest_partition":[{"var":"agent_id"},"styln-top-links2",2147483647,"0_hide",4294967295,"1_show"]}]},"DFP_Prebid_0521":{"abtest_partition":[{"var":"agent_id"},"DFP_Prebid_0521",42949672,"0_Control",85899345,"1_predefined",128849018,"2_auction_at_define",171798691,"3_auction_at_call",214748364,"4_tam_only"]},"styln-california-wildfires":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-california-wildfires",214748364,"0_Control",4294967295,"1_Show"]}]},"MKT_segops_regi_bundle_login_test":{"abtest_partition":[{"var":"agent_id"},"MKT_segops_regi_bundle_login_test",4294967295,"1_login"]},"ON_app_dl_mweb_hp_dummy":{"if":[{"and":[{"!":{"in":[{"var":"user_type"},["sub"]]}}]},{"abtest_partition":[{"var":"regi_id"},"ON_app_dl_mweb_hp_dummy",1073741823,"0_control",2147483647,"1_dock_std",3221225471,"2_dock_exp",4294967295,"3_custom_dock"]}]},"styln-amy-chua":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-amy-chua",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-watch-footer":{"if":[{"and":[{"===":[{"ref":"styln-watch"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-watch-footer",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-books-general":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-books-general",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-french-language":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-french-language",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-elections-2020-voting":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]},{"===":[{"ref":"styln-elections-2020"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-elections-2020-voting",429496729,"0_Control",4294967295,"1_Show"]}]},"dfp_MWTest":{"abtest_partition":[{"var":"agent_id"},"dfp_MWTest",4294967295,"2_vendorB"]},"styln-juneteenth":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-juneteenth",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-sports-reopening":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-sports-reopening",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-watch":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-watch",214748364,"0_Control",4294967295,"1_Show"]}]},"MKT_not_ready_to_sub_survey":{"abtest_partition":[{"var":"agent_id"},"MKT_not_ready_to_sub_survey",4123168603,"0_control",4294967295,"1_survey"]},"FREEX_Time_Bound_Pricing":{"abtest_partition":[{"var":"agent_id"},"FREEX_Time_Bound_Pricing",4294967295,"4_sale_today"]},"styln-cuomo":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-cuomo",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-opioid":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-opioid",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-space-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-space-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-faq-swipe-test":{"abtest_partition":[{"var":"agent_id"},"styln-faq-swipe-test",257698037,"0_Control",1689210637,"1_Show",2276332666,"1_Show",4294967295,"2_Swipe"]},"styln-opinion-vaccine":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-opinion-vaccine",2147483647,"0_Control",4294967295,"0_Show"]}]},"styln-holidays-2020":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-holidays-2020",214748364,"0_Control",4294967295,"1_Show"]}]},"dfp_1p_ver":{"abtest_partition":[{"var":"agent_id"},"dfp_1p_ver",1431512599,"0_control",2863025199,"1_bk",4294537798,"2_fp"]},"styln-hurricanes":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-hurricanes",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-coronavirus-risk-personalized":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-coronavirus-risk-personalized",429496729,"0_Control",4294967295,"1_Show"]}]},"styln-music-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-music-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"MKT_segops_regi_bundle_test":{"abtest_partition":[{"var":"agent_id"},"MKT_segops_regi_bundle_test",4294967295,"1_bundle_side_by_side"]},"STYLN_live_noreaster_alerts":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_noreaster_alerts",214748364,"0_hide",4294967295,"1_show"]},"styln-jobs-crisis":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-jobs-crisis",128849018,"0_Control",4294967295,"1_Show"]}]},"UXF_cookingstory_0521":{"abtest_partition":[{"var":"agent_id"},"UXF_cookingstory_0521",2147483647,"0_Control",4294967295,"1_cookpromo"]},"STYLN_live_barrett_hearings_alerts":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_barrett_hearings_alerts",214748364,"0_hide",2147483647,"1_show",2362232012,"0_hide",4294967295,"1_show"]},"styln-pandemic-burnout-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-pandemic-burnout-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"FREEX_Weekender_Engagement_Subs":{"if":[{"and":[{"===":[{"var":"user_type"},"sub"]},{"===":[{"var":"page_type_edge"},"vi-story"]}]},{"abtest_partition":[{"var":"regi_id"},"FREEX_Weekender_Engagement_Subs",1431512599,"0_Control",2863025199,"1_Partial_Takeover",4294537798,"2_Full_Takeover"]}]},"styln-supreme-court-nomination":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-supreme-court-nomination",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-california":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-california",214748364,"0_Control",4294967295,"1_Show"]}]},"ACCT_CTCOfferTest":{"abtest_partition":[{"var":"regi_id"},"MKT_CTCOfferTest",4294967295,"1_newoffer"]},"styln-liz-cheney-levelup":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-liz-cheney-levelup",2147483647,"0_Control",4294967295,"1_Show"]}]},"ON_app_dl_mweb_hp_regi_final":{"if":[{"and":[{"!":{"in":[{"var":"user_type"},["sub"]]}}]},{"abtest_partition":[{"var":"regi_id"},"ON_app_dl_mweb_hp_regi_final",214748364,"0_control",4294967295,"0_control"]}]},"styln-india-covid-resources":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-india-covid-resources",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-luxury-condos":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-luxury-condos",214748364,"0_Control",4294967295,"1_Show"]}]},"MAPS_article_emailsignup_CTA_0621":{"abtest_partition":[{"var":"agent_id"},"MAPS_article_emailsignup_CTA_0621",4294967295,"4_get_in_inbox_link"]},"DFP_EngMetrics":{"abtest_partition":[{"var":"agent_id"},"DFP_EngMetrics",42949672,"0_control",85899345,null,171798691,null,214748364,"2_timeview"]},"styln-ada-at-30":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-ada-at-30",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-elections-es":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-elections-es",214748364,"0_Control",4294967295,"1_Show"]}]},"DFP_delayedAd_0820":{"abtest_partition":[{"var":"agent_id"},"DFP_delayedAd_0820"]},"styln-woody-allen":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-woody-allen",214748364,"0_Control",4294967295,"1_Show"]}]},"MAPS_algorithmicOnboardingInterestCollection_0820":{"if":[{"and":[{"===":[{"var":"user_type"},"regi"]}]},{"abtest_partition":[{"var":"agent_id"},"MAPS_algorithmicOnboardingInterestCollection_0820",858993458,"0_control",2576980377,"0_control"]}]},"STORY_topical_recirc":{"abtest_partition":[{"var":"agent_id"},"STORY_topical_recirc",2147483647,"0_control",4294967295,"1_variant"]},"STYLN_remove_relatedlinks":{"abtest_partition":[{"var":"agent_id"},"STYLN_remove_relatedlinks",4252017622,"0_control_STYLN_remove_relatedlinks",4294967295,"1_remove_relatedlinks"]},"STYLN_pharmacy_components":{"abtest_partition":[{"var":"agent_id"},"STYLN_pharmacy_components",4080218930,"show",4123168603,"hide",4294967295,"show"]},"STYLN_feedback_form":{"abtest_partition":[{"var":"agent_id"},"STYLN_feedback_form",3006477106,"0_control_feedback_form",4294967295,"1_feedback_form"]},"dfp_messaging_flexframe_ctr":{"abtest_partition":[{"var":"agent_id"},"dfp_messaging_flexframe_ctr",322122546,"2_noheadnosummary",644245093,"1_msgInv_noCTA",4294967295,"0_control"]},"STYLN_live_covid_markets_push":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_covid_markets_push",214748364,"0_hide",1288490188,"1_show",4294967295,"1_show"]},"STYLN_live_polling_push":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_polling_push",214748364,"0_hide",4294967295,"1_show"]},"DFP_als_home":{"abtest_partition":[{"var":"agent_id"},"DFP_als_home",4294967295,"1_als"]},"DFP_als":{"abtest_partition":[{"var":"agent_id"},"DFP_als",4294967295,"1_als"]},"SA_Referral_iframe_0520":{"abtest_partition":[{"var":"agent_id"},"SA_Referral_iframe_0520",4294967295,"1_useiframe"]},"STYLN_live_conventions_push":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_conventions_push",429496729,"0_hide",1503238553,"1_show",1687492650,"0_hide",2147483647,"1_show",2761234474,"0_hide",4294967295,"1_show"]},"STYLN_elections_notifications":{"abtest_partition":[{"var":"agent_id"},"STYLN_elections_notifications",42949672,"0_control",4294967295,"1_elections_notifications"]},"dfp_adslot4v2":{"abtest_partition":[{"var":"agent_id"},"dfp_adslot4v2",4294967295,"1_external"]},"vi-ads-et":{"abtest_partition":[{"var":"agent_id"},"vi-ads-et",257698037,"2_remainder"]},"STYLN_lb_newposts":{"abtest_partition":[{"var":"agent_id"},"STYLN_lb_newposts",4080218930,"0_control",4294967295,"1_lb_newposts"]},"MKT_welcome_ad_stp_1120":{"abtest_partition":[{"var":"agent_id"},"MKT_welcome_ad_stp_1120",2147483647,"0_control",4294967295,"1_welcome_stp"]},"STYLN_embedded_hub":{"abtest_partition":[{"var":"agent_id"},"STYLN_embedded_hub",3865470565,"0_control",4080218930,"1_modal",4294967295,"2_footer"]},"STYLN_homepage_service_module":{"abtest_partition":[{"var":"agent_id"},"STYLN_homepage_service_module",85899345,"show",171798691,"hide"]},"STYLN_live_newupdates":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_newupdates",214748364,"control",4294967295,"variant"]},"STYLN_live_transition_alerts":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_transition_alerts",4294967295,"1_show"]},"STYLN_live_derek_chauvin_trial_alerts":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"STYLN_live_derek_chauvin_trial_alerts",214748364,"0_hide",4294967295,"1_show"]}]},"MKT_dfp_hd_paywall_zip":{"abtest_partition":[{"var":"agent_id"},"MKT_dfp_hd_paywall_zip",2147483647,"0_control",4294967295,"1_zip"]},"STYLN_live_updates":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_updates",214748364,"0_control",429496729,"2_live_updates",4294967295,"1_live_updates"]},"DFP_mt":{"abtest_partition":[{"var":"agent_id"},"DFP_mt",1932735282,"0_control",3865470565,"1_mt",4294967295,"2_hdt"]},"STYLN_live_olympics_push":{"abtest_partition":[{"var":"agent_id"},"STYLN_live_olympics_push",214748364,"0_hide",4294967295,"1_show"]},"STYLN_election_2020_alerts":{"abtest_partition":[{"var":"agent_id"},"STYLN_election_2020_alerts",214748364,"0_hide",4294967295,"1_show"]},"STYLN_coronavirus_briefing_alerts":{"abtest_partition":[{"var":"agent_id"},"STYLN_coronavirus_briefing_alerts",1073741823,"control",3221225471,"variant",3578996247,"control",4294967295,"variant"]},"STYLN_fr_recirc_quantity_desktop":{"abtest_partition":[{"var":"agent_id"},"STYLN_fr_recirc_quantity_desktop",1073741823,"0_control_fr_recirc_quantity_desktop",2147483647,"1_fr_recirc_quantity_desktop",3221225471,"2_fr_recirc_quantity_desktop",4294967295,"3_fr_recirc_quantity_desktop"]},"MKT_timeout_pw_intl_0620":{"abtest_partition":[{"var":"agent_id"},"MKT_timeout_pw_intl_0620",4294967295,"1_noreauth"]},"STORY_intentional_links_v1":{"abtest_partition":[{"var":"agent_id"},"STORY_intentional_links_v1",4294967295,"0_control"]},"STYLN_liveblog_email":{"abtest_partition":[{"var":"agent_id"},"STYLN_liveblog_email",2147483647,"0_control",4294967295,"1_signup"]},"INBOX_individualpage_redesign":{"abtest_partition":[{"var":"agent_id"},"INBOX_individualpage_redesign",4294967295,"0_control"]},"MKT_timeout_pw_0520":{"abtest_partition":[{"var":"agent_id"},"MKT_timeout_pw_0520",4294967295,"1_noreauth"]},"STYLN_daily_question_block":{"abtest_partition":[{"var":"agent_id"},"STYLN_daily_question_block",644245093,"0_control",1288490188,"1_variant"]},"DFP_amzn":{"abtest_partition":[{"var":"agent_id"},"DFP_amzn",42949672,"0_control",429496729,"0_control",472446402,"1_amzn_fast_fetch",515396075,"2_adslot_priority",901943131,"2_adslot_priority",944892804,"3_no_mnet"]},"MKT_anon_story_page_offer":{"abtest_partition":[{"var":"agent_id"},"MKT_anon_story_page_offer",3650722201,"2_offer"]},"SEARCH_FACET_DROPDOWN":{"abtest_partition":[{"var":"agent_id"},"SEARCH_FACET_DROPDOWN",2147483647,"0_FACET_MULTI_SELECT",4294967295,"1_DYNAMIC_FACET_SELECT"]},"styln-opinion-vaccine-b":{"if":[{"and":[{"===":[{"ref":"styln-opinion-vaccine"},"0_Control"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-opinion-vaccine-b",4294967295,"1_Show"]}]},"styln-hong-kong":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-hong-kong",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-impeachment2-inline":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]},{"===":[{"ref":"styln-impeachment2"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-impeachment2-inline",1073741823,"0_Control",4294967295,"1_Show"]}]},"styln-personal-taxes-faq":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-personal-taxes-faq",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-2021-new-year":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-2021-new-year",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-biden-administration":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-biden-administration",214748364,"0_Control",4294967295,"1_Show"]}]},"SA_app_step_01_0521":{"abtest_partition":[{"var":"regi_id"},"SA_app_step_01_0521",4294967295,"0_control"]},"MKT_CKGiftLPTest_creativeredesign":{"abtest_partition":[{"var":"agent_id"},"MKT_CKGiftLPTest_creativeredesign",1431512599,"0_control",2863025199,"1_ck_gift_shortlp",4294537798,"2_ck_gift_longlp"]},"FREEX_Weekender_Engagement_Non_Subs":{"if":[{"and":[{"in":[{"var":"user_type"},["anon","regi"]]},{"===":[{"var":"page_type_edge"},"vi-story"]},{"!":{"in":[{"ref":"MKT_anon_story_page_offer"},["0_control","1_support","2_offer"]]}}]},{"abtest_partition":[{"var":"agent_id"},"FREEX_Weekender_Engagement_Non_Subs",1431512599,"0_Control",2863025199,"1_Partial_Takeover",4294967295,"2_Full_Takeover"]}]},"MKT_segops_bar_one_test_no_hd":{"if":[{"and":[{"in":[{"var":"user_type"},["anon","regi"]]},{"!":{"in":[{"var":"geo_country"},["US","CA","GB","AT","BE","CH","DE","DK","FR","IE","LU","NL","NO","SE","HK","IL","JP","KR","NZ","SG","CZ","ES","GR","HU","IT","PL","PT","RO","NP","PK","TW","AE"]]}}]},{"abtest_partition":[{"var":"agent_id"},"MKT_segops_bar_one_test_no_hd",1073741823,"0_Control",2147483647,"1_Cooking_Button",3221225471,"2_Games_Button",4294967295,"3_News_Button"]}]},"styln_coronavirus_reopening_keepup":{"abtest_partition":[{"var":"agent_id"},"styln_coronavirus_reopening_keepup",2147483647,"0_control_hide_reopening_keepup",4294967295,"1_reopening_keepup"]},"styln-beirut":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-beirut",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-trump-coronavirus":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-trump-coronavirus",85899345,"0_Control",4294967295,"1_Show"]}]},"styln-digital-privacy":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-digital-privacy",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-cicadas-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-cicadas-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-kobe":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-kobe",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-gamestop":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-gamestop",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-identity-theft-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-identity-theft-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-relationships":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-relationships",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-trumps-taxes":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-trumps-taxes",42949672,"0_Control",4294967295,"1_Show"]}]},"styln-best-2020-inlines":{"if":[{"and":[{"===":[{"ref":"styln-best-2020"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-best-2020-inlines",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-nagorno-karabakh":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-nagorno-karabakh",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-menu-homepage-link":{"abtest_partition":[{"var":"agent_id"},"styln-menu-homepage-link",4294967295,"1_Show"]},"styln-business-live":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-business-live",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-george-floyd":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-george-floyd",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-isaias-storm":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-isaias-storm",214748364,"0_Control",4294967295,"1_Show"]}]},"MKT_first_party_data_survey_regi_inline":{"abtest_partition":[{"var":"agent_id"},"MKT_first_party_data_survey_regi_inline",4080218930,"0_control",4294967295,"1_survey"]},"styln-hamptons-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-hamptons-guide",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-rbg":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-rbg",85899345,"0_Control",4294967295,"1_Show"]}]},"styln-capitol-mob-inline":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-capitol-mob-inline",1073741823,"0_Control",4294967295,"1_Show"]}]},"styln-trumps-taxes-faq":{"if":[{"and":[{"===":[{"ref":"styln-trumps-taxes"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-trumps-taxes-faq",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-opinion-biden-100-days":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-opinion-biden-100-days",214748364,"0_Control",4294967295,"1_Show"]}]},"MAPS_themorning_holdout_2021H1":{"if":[{"and":[{"in":[{"var":"user_type"},["anon","regi"]]}]},{"abtest_partition":[{"var":"agent_id"},"MAPS_themorning_holdout_2021H1",429496729,"0_control",858993458,"1_no_auto",4294967295,"excluded"]}]},"ON_MAPS_audience_split":{"abtest_partition":[{"var":"agent_id"},"ON_MAPS_audience_split",2147483647,"0_onboarding",4294967295,"1_maps"]},"MKT_DFP_ods":{"abtest_partition":[{"var":"agent_id"},"MKT_DFP_ods",214748364,"0_control",2147483647,"1_test",4294967295,"2_test"]},"styln-suffrage-at-100":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-suffrage-at-100",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-elections-2020":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-elections-2020",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-holidays-122020":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-holidays-122020",214748364,"0_Control",4294967295,"1_Show"]}]},"MKT_intl_price_exp":{"abtest_partition":[{"var":"agent_id"},"MKT_intl_price_exp",2147483647,"0_control",4294967295,"1_monthly_exp"]},"FREEX_Native_Gateway_Toggle":{"abtest_partition":[{"var":"agent_id"},"FREEX_Native_Gateway_Toggle",4294967295,"1_Native_Gateway"]},"styln-google-antitrust":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-google-antitrust",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-marjorie-greene":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-marjorie-greene",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-sleep-guide":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-sleep-guide",2147483647,"0_Control",4294967295,"1_Show"]}]},"styln-transition":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-transition",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-gamestop-inline":{"if":[{"and":[{"===":[{"ref":"styln-gamestop"},"1_Show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-gamestop-inline",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-apple-5g-event":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-apple-5g-event",214748364,"0_Control",4294967295,"1_Show"]}]},"STYLN_lb_pinned_video":{"abtest_partition":[{"var":"agent_id"},"STYLN_lb_pinned_video",4294967295,"1_pin"]},"styln-inauguration":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-inauguration",214748364,"0_Control",4294967295,"1_Show"]}]},"styln-stimulus-biden-faq":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-stimulus-biden-faq",214748364,"0_Control",4294967295,"1_Show"]}]},"FREEX_Regi_Bundle_Sale":{"abtest_partition":[{"var":"agent_id"},"FREEX_Regi_Bundle_Sale",4294967295,"0_Sale"]},"MAPS_foryou_optin_0421":{"if":[{"and":[{"in":[{"var":"user_type"},["regi"]]},{"===":[{"ref":"ON_MAPS_audience_split"},"1_maps"]}]},{"abtest_partition":[{"var":"agent_id"},"MAPS_foryou_optin_0421",1431512599,"0_control",2863025199,"1_interests",4294537798,"2_auto_optin"]}]},"styln-atlanta-massage-parlor-shootings-levelup":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"styln-atlanta-massage-parlor-shootings-levelup",214748364,"0_Control",4294967295,"1_Show"]}]},"STYLN_coronavirus_economy_menu":{"if":[{"and":[{"===":[{"ref":"STYLN_pharmacy_components"},"show"]}]},{"abtest_partition":[{"var":"agent_id"},"STYLN_coronavirus_economy_menu",3221225471,"0_control_normal_menu",4294967295,"1_economy_menu"]}]},"MC_cwv_gw2":{"if":[{"and":[{"!":{"in":[{"var":"user_type"},["sub"]]}}]},{"abtest_partition":[{"var":"agent_id"},"MC_cwv_gw2",5153960,"1_notrans_nonstat_notrunc_nool",10307921,"2_trans_nonstat_notrunc_ol",15461881,"3_notrans_stat_notrunc_ol",20615842,"4_trans_nonstat_notrunc_nool",25769803,"5_notrans_nonstat_trunc_ol",30923764,"6_trans_nonstat_trunc_nool",36077724,"7_notrans_stat_trunc_nool",41231685,"8_notrans_stat_trunc_ol"]}]}},"abraURL":"https://a1.nyt.com/abra-config/current/vi-prd.json"}]); })();;(function () { var _f=function(e){var r=function(){var r=e.url;try{r+=window.location.search.slice(1).split("&").reduce(function(e,r){return"ip-override"===r.split("=")[0]?"?"+r:e},"")}catch(e){console.warn(e)}var n=new XMLHttpRequest;for(var t in n.withCredentials=!0,n.open("POST",r,!0),n.setRequestHeader("Content-Type","application/json"),e.headers)n.setRequestHeader(t,e.headers[t]);return n.send(e.body),n};window.userXhrObject=r(),window.userXhrRefresh=function(){return window.userXhrObject=r(),window.userXhrObject}};;_f.apply(null, [{"url":"https://samizdat-graphql.nytimes.com/graphql/v2","body":"{\"operationName\":\"UserQuery\",\"variables\":{},\"query\":\"   query UserQuery {     user {       __typename       profile {         displayName         email       }       userInfo {         regiId         entitlements         demographics {           emailSubscriptions           wat           bundleSubscriptions {             bundle             inGrace             promotion             source           }         }       }       subscriptionDetails {         bundleType         graceStartDate         graceEndDate         isFreeTrial         hasQueuedSub         startDate         endDate         status         hasActiveEntitlements         entitlements       }     }   } \"}","headers":{"nyt-app-type":"project-vi","nyt-app-version":"0.0.5","nyt-token":"MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs+/oUCTBmD/cLdmcecrnBMHiU/pxQCn2DDyaPKUOXxi4p0uUSZQzsuq1pJ1m5z1i0YGPd1U1OeGHAChWtqoxC7bFMCXcwnE1oyui9G1uobgpm1GdhtwkR7ta7akVTcsF8zxiXx7DNXIPd2nIJFH83rmkZueKrC4JVaNzjvD+Z03piLn5bHWU6+w+rA+kyJtGgZNTXKyPh6EC6o5N+rknNMG5+CdTq35p8f99WjFawSvYgP9V64kgckbTbtdJ6YhVP58TnuYgr12urtwnIqWP9KSJ1e5vmgf3tunMqWNm6+AnsqNj8mCLdCuc5cEB74CwUeQcP2HQQmbCddBy2y0mEwIDAQAB","x-nyt-programming-abtest":"HOME_cookingpromo_0721=0_Control&HOME_flexblock_0721=0_Control&HOME_topStoriesInEP_0821=1_Variant&HOME_chartbeat=0_control","x-nyt-is-anonymous":"true"}}]); })();;(function () { var registry=window._interactiveRegistry={};function getId(t){for(;(t=t.parentElement)&&!t.matches("[data-sourceid].interactive-body"););return t?t.getAttribute("data-sourceid"):null}window.registerInteractive=function(t){var e={_subs:{cleanup:[],remount:[]},id:t,on:function(t,r){return this._subs[t].push(r),e}};registry[t]=e},window.getInteractiveBridge=function(t){var e="string"==typeof t?t:getId(t);return registry[e]}; })();;(function () { function swgDataLayer(e){return!!window.dataLayer&&((window.dataLayer=window.dataLayer||[]).push({event:"impression",module:e}),!0)}function checkSwgOptOut(){if(!window.localStorage)return!1;var e=window.localStorage.getItem("nyt-swgOptOut");if(!e)return!1;var t=parseInt(e,10);return((new Date).getTime()-t)/864e5<1||(window.localStorage.removeItem("nyt-swgOptOut"),!1)}function swgDeferredAccount(e,t){return e.completeDeferredAccountCreation({entitlements:t,consent:!1}).then(function(e){var t=vi.env.AUTH_HOST+"/svc/account/auth/v1/swg-dal-web",n=e.purchaseData.raw.data?e.purchaseData.raw.data:e.purchaseData.raw,o=JSON.parse(n),a={package_name:o.packageName,product_id:o.productId,purchase_token:o.purchaseToken,google_id_token:e.userData.idToken,google_user_email:e.userData.email,google_user_id:e.userData.id,google_user_name:e.userData.name},r=new XMLHttpRequest;r.withCredentials=!0,r.open("POST",t,!0),r.setRequestHeader("Content-Type","application/json"),r.send(JSON.stringify(a)),r.onload=function(){200===r.status?(swgDataLayer({name:"swg",context:"Deferred",label:"Seamless Signin",region:"swg-modal"}),e.complete().then(function(){window.location.reload(!0)})):(e.complete(),window.location=encodeURI(vi.env.AUTH_HOST+"/get-started/swg-link?redirect="+encodeURIComponent(window.location.href)))}}).catch(function(){return!!window.localStorage&&(!window.localStorage.getItem("nyt-swgOptOut")&&(window.localStorage.setItem("nyt-swgOptOut",(new Date).getTime()),!0))}),!0}function hasLogoutCookie(){var e=document.cookie.match("(^|;) ?nyt-auth-action=([^;]*)(;|$)")||null;return e&&"logout"===e[2]}function loginWithGoogle(){return"undefined"!=typeof window&&(-1===document.cookie.indexOf("NYT-S")&&(!0!==checkSwgOptOut()&&(!!window.SWG&&((window.SWG=window.SWG||[]).push(function(e){return e.init(vi.env.SWG_PUBLICATION_ID),!0!==hasLogoutCookie()&&(e.getEntitlements().then(function(t){if(void 0===t||!t.raw)return!1;window.SwGEntitlement=!0;var n={entitlements_token:t.raw};return window.swgUserInfoXhrObject.withCredentials=!0,window.swgUserInfoXhrObject.open("POST",vi.env.AUTH_HOST+"/svc/account/auth/v1/login-swg-web",!0),window.swgUserInfoXhrObject.setRequestHeader("Content-Type","application/json"),window.swgUserInfoXhrObject.send(JSON.stringify(n)),window.swgUserInfoXhrObject.onload=function(){switch(window.swgUserInfoXhrObject.status){case 200:return swgDataLayer({name:"swg",context:"Seamless",label:"Seamless Signin",region:"login"}),window.location.reload(!0),!0;case 412:return swgDeferredAccount(e,t);default:return!1}},t}).catch(function(){return!1}),!0)}),!0))))}var _f=function(){if(window.swgUserInfoXhrObject.checkSwgResponse=!1,window.SwGEntitlement=!1,-1===document.cookie.indexOf("NYT-S")){var e=document.createElement("script");e.src="https://news.google.com/swg/js/v1/swg.js",e.setAttribute("subscriptions-control","manual"),e.setAttribute("async",!0),e.onload=function(){loginWithGoogle()},document.getElementsByTagName("head")[0].appendChild(e)}};;_f.apply(null, []); })();;(function () { var _f=function(){"function"!=typeof window.onInitNativeAds&&(window.onInitNativeAds=function(){})};;_f.apply(null, []); })();