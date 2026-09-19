if (!window.LI) {
 window.LI = {};
 }
 LI.RUM = LI.RUM || {};

 (function (LIModules) {
 if (!LIModules) {
 return false;
 }

 var RumTracking = LIModules.imports('RumTracking');

 if (typeof RumTracking == 'function') {
 var rumObject = new RumTracking({
 'is-single-page-app': false,
 'navigation-timing-only': true,
 'enable-rs-timing': true ,
 'beacon-service': 'tracking',
 'beacon-url': '/li/track'
 });
 }
 }(LIModules))