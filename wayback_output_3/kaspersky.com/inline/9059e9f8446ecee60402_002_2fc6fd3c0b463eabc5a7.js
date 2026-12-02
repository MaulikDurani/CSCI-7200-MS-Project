if(document.documentMode == 9 ) {
        var angularCheck = setInterval(function(){
            if(angular) {
                angular.bootstrap(document,["kappGlobal"]);
                clearInterval(angularCheck);
            }
        },500);
    } else {
        angular.bootstrap(document,["kappGlobal"]);
    }