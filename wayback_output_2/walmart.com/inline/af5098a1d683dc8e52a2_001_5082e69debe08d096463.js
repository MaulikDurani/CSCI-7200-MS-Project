(function (){function e(e,n,t,r){return{duration:e,entryType:n,name:t,startTime:r}}function n(e,n,t){var r=[],i=0;t=isNaN(t)?f.length:t;for(var u=0;u<f.length&&i<t;u++)f[u][e]===n&&(r.push(f[u]),i++);return r}function t(e,t){return n("name",e,t)}function r(e,t){return n("entryType",e,t)}var i,u,a=window.performance||{},o=window._wml=window._wml||{},f=[];a.now?(o.hasPerfNow=function(){return!0},i=a.now(),u=a.now.bind(a)):(o.hasPerfNow=function(){return!1},i=(new Date).getTime(),u=function(){return(new Date).getTime()-i}),o.perf=function(e){return e.mark&&e.measure&&e.getEntries&&e.getEntriesByType&&e.getEntriesByName&&e}(a)||{entries:f,start:i,now:u,mark:function(n){f.push(e(0,"mark",n,u()))},measure:function(n,r,i){if(n&&r&&i){var u=t(r,1)[0],a=t(i,1)[0];u&&a&&f.push(e(a.startTime-u.startTime,"measure",n,u.startTime))}},getEntries:function(){return f},getEntriesByType:function(e){return r(e)},getEntriesByName:function(e){return t(e)},_feN:t,_feT:r},o.perf.mark("index-start")})();

if (window && window.performance && window.performance.mark) {
  var perf = window.performance;
  perf.mark("first-script");
  window.addEventListener("DOMContentLoaded", function () {
    if (perf && perf.mark) {
      perf.mark("dom-content-loaded");
      perf.measure("first-script to dom-content-loaded", "first-script", "dom-content-loaded");
    }
  });
}
var _perfStartTime = new Date().getTime();
var _bcq = _bcq || [];
var options = {};
options.start_time = _perfStartTime;
options.autorun = false;
options.bh="beacon.walmart.com";
options.mode="release";
_bcq.push(["_setOptions", options]);