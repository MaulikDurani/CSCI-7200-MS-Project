(function (undefined) {
        var perfTracking = {"15425":0,"10322":0,"12730":0};

        function trackExperiments (perfTracking) {
            require('dctk/dctk', function (dctk) {
                if (dctk && dctk.ewePerformance && (typeof dctk.ewePerformance.addData === 'function')) {
                    for (var experimentId in perfTracking) {
                        if (perfTracking.hasOwnProperty(experimentId)) {
                            var bucket = perfTracking[experimentId];
                            if (experimentId && typeof bucket === 'number') {
                                dctk.ewePerformance.addData(experimentId, bucket.toString());
                            }
                        }
                    }
                }
            });
        }
        if (perfTracking) {
            trackExperiments(perfTracking);
        }

    })();