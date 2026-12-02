$LAB
.queueScript("/minify/scratchpad-tray-bundle-min-1329403440.js?v=release-2016-01-r2-1255-1508849-1")
;
    if (typeof $LAB !== 'undefined' && typeof $LAB.queueWait == 'function') {
      $LAB.queueWait(function(){
          if (typeof jQuery === 'undefined' && window.define && window.require && window.define.amd) {
          require(['jquery', 'handlebars'], function($) {
            Scratchpad.init();
          });
        } else {
          Scratchpad.init();
        }
      });
    }