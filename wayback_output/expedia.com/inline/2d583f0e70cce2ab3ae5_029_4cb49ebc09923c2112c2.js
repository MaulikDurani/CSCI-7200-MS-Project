$LAB
.queueScript("/minify/scratchpad-tray-bundle-min-3214237133.js?v=release-2016-12-r2-4941-1722035-1")
;
    if (typeof $LAB !== 'undefined' && typeof $LAB.queueWait == 'function') {
      $LAB.queueWait(function(){
        if (window.require) {
          require(['jquery', 'handlebars', 'activity-detail-tray-item-template.hbs', 'activity-search-tray-item-template.hbs', 'car-detail-tray-item-template.hbs',
            'car-search-tray-item-template.hbs', 'cruise-search-tray-item-template.hbs', 'flight-detail-tray-item-template.hbs', 'flight-tray-item-template.hbs',
            'hotel-search-tray-item-template.hbs', 'hotel-tray-item-template.hbs', 'package-tray-item-template.hbs', 'scratchpad'], function($) {
            Scratchpad.init();
          });
        }
      });
    }