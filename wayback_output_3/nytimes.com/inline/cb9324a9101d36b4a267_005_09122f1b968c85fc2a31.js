!function(r,e){var i,a,c,p,s,l=[],
u="object"==typeof r.navigator&&r.navigator.sendBeacon?"beacon":"polybeacon";function f(){var e,t,
n=r.crypto||r.msCrypto;if(n)t=n.getRandomValues(new Uint8Array(18));else for(t=[];t.length<18;
)t.push(256*Math.random()^255&(e=e||+new Date)),e=Math.floor(e/256);return btoa(
String.fromCharCode.apply(String,t)).replace(/\+/g,"-").replace(/\//g,"_")}if(r.nyt_et)try{
console.warn("et2 snippet should only load once per page")}catch(e){}else r.nyt_et=function(){var e,
t,n=arguments;function o(){l.length&&(function(e,t){if("beacon"===u)return r.navigator.sendBeacon(e,
t);var n="function"==typeof XMLHttpRequest?new XMLHttpRequest:new ActiveXObject("Microsoft.XMLHTTP")
;n.open("POST",e),n.withCredentials=!0,n.setRequestHeader("Accept","*/*"),
"string"==typeof t?n.setRequestHeader("Content-Type","text/plain;charset=UTF-8"
):"[object Blob]"==={}.toString.call(t)&&t.type&&n.setRequestHeader("Content-Type",t.type);try{
n.send(t)}catch(e){}}(i+"/track",JSON.stringify(l)),l.length=0,clearTimeout(s),s=null)}if(
"string"==typeof n[0]&&/init/.test(n[0])&&(c=f(),"init"==n[0]&&!a)){if(a=f(),
"string"!=typeof n[1]||!/^http/.test(n[1]))throw new Error("init must include an et host url")
;i=String(n[1]).replace(/\/$/,""),"string"==typeof n[2]&&(p=n[2])}e=n[n.length-1],
i&&"object"==typeof e&&(t="page"==e.subject?c:f(),e.sourceApp&&(p=e.sourceApp),e.sourceApp=p,l.push(
{context_id:a,pageview_id:c,event_id:t,client_lib:"cfc97c2",sourceApp:p,how:u,client_ts:+new Date,
data:JSON.parse(JSON.stringify(e))}),"send"==n[0]||t==c?o():s||(s=setTimeout(o,5500)))},
r.nyt_et.get_pageview_id=function(){return c}}(window);
;
  nyt_et('init', "https://a.et.nytimes.com", "nyt-vi",
  {
    subject: 'page',
    assetUrl: (document.querySelector('link[rel=canonical]') || {}).href,
    url: location.href,
    referrer: document.referrer || void 0,
    client_tz_offset: (new Date).getTimezoneOffset(),
    sourceApp: "nyt-vi",
  });