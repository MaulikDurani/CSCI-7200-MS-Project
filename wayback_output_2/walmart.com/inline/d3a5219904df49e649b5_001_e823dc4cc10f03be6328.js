(function (){var e,n,t,r=window.performance||{},i=window._wml=window._wml||{},u=[];function a(e,n,t,r){return{duration:e,entryType:n,name:t,startTime:r}}function o(e,n,t){var r=[],i=0;t=isNaN(t)?u.length:t;for(var a=0;a<u.length&&i<t;a++)u[a][e]===n&&(r.push(u[a]),i++);return r}function s(e,n){return o("name",e,n)}function f(e,n){return o("entryType",e,n)}r.now?(i.hasPerfNow=function(){return!0},e=r.now(),n=r.now.bind(r)):(i.hasPerfNow=function(){return!1},e=(new Date).getTime(),n=function(){return(new Date).getTime()-e}),i.perf=(t=r).mark&&t.measure&&t.getEntries&&t.getEntriesByType&&t.getEntriesByName&&t||{entries:u,start:e,now:n,mark:function(e){u.push(a(0,"mark",e,n()))},measure:function(e,n,t){if(e&&n&&t){var r=s(n,1)[0],i=s(t,1)[0];r&&i&&u.push(a(i.startTime-r.startTime,"measure",e,r.startTime))}},getEntries:function(){return u},getEntriesByType:function(e){return f(e)},getEntriesByName:function(e){return s(e)},_feN:s,_feT:f},i.perf.mark("index-start")})();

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