if(typeof calc != "undefined" && typeof tracker != "undefined"){
            calc.headerLoadTime = +new Date();
            tracker.triggerOneEvent("headerPainted");
        }
        require(['perfLogging'],function(perfLogging){
            perfLogging.headerPainted();
        })