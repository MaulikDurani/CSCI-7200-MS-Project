require("gc/abTest", function(abTest){
    if(abTest.get(14205).value == 1) {
      $("#tab-package-tab-hp > .tab-label").html('Flug + Hotel');
      if(window.initialLaunchView === 'package') {
        $(".launch-page-title").html('Flug und Hotel');
      }
    }
  });