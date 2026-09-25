(function (){function e(e,n,t,r){return{duration:e,entryType:n,name:t,startTime:r}}function n(e,n,t){var r=[],i=0;t=isNaN(t)?s.length:t;for(var u=0;u<s.length&&i<t;u++)s[u][e]===n&&(r.push(s[u]),i++);return r}function t(e,t){return n("name",e,t)}function r(e,t){return n("entryType",e,t)}function i(e){return e.mark&&e.measure&&e.getEntries&&e.getEntriesByType&&e.getEntriesByName&&e}var u,a,o=window.performance||{},f=window._wml=window._wml||{},s=[];o.now?(f.hasPerfNow=function(){return!0},u=o.now(),a=o.now.bind(o)):(f.hasPerfNow=function(){return!1},u=(new Date).getTime(),a=function(){return(new Date).getTime()-u}),f.perf=i(o)||{entries:s,start:u,now:a,mark:function(n){s.push(e(0,"mark",n,a()))},measure:function(n,r,i){if(n&&r&&i){var u=t(r,1)[0],a=t(i,1)[0];u&&a&&s.push(e(a.startTime-u.startTime,"measure",n,u.startTime))}},getEntries:function(){return s},getEntriesByType:function(e){return r(e)},getEntriesByName:function(e){return t(e)},_feN:t,_feT:r},f.perf.mark("index-start")})();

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