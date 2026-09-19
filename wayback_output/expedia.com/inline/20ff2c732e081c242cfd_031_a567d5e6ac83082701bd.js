require(['dctk/dctk'], function(dctk){
            if(dctk && dctk.ewePerformance && (typeof dctk.ewePerformance.mark === 'function')) {
                dctk.ewePerformance.mark('dfp_native_container_created');
            }
        });