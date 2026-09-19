$LAB
    .queueScript("//b.travel-assets.com/datacapture/2-93/8234fa7d6733c54382ae04b73bb444fcb7369035/datacapture/js/analytics-core-bundle-min.js")

    
    

    
    /* Minimal DCTK interface before it's fully loaded */
    var dctk = window.dctk || {};
    if (!dctk.enabled) {
        dctk.enabled = true;
        dctk._createOnQueueStrategy = function () {
            var strategy = function (callback) { strategy._queue.push(callback); };
            strategy._queue = [];
            return strategy;
        };
        dctk.onReady = dctk._createOnQueueStrategy();
    }

    dctk._guid =  "9cf5f385-8ce1-4049-a78e-27188da0688a" ;
    dctk._tpid =  1 ;
    dctk._eapid =  0 ;
    dctk._pageName =  "Homepage" ;
    dctk._preEvaluatedExperiments = [];
    localStorage.removeItem("expAgentProfileId");

    
        
        $LAB.queueWait(function() {
            try { dctk.initOmniture('{"accountName":"expedia1","omnitureProperties":{"charSet":"UTF-8","eVar34":"D\u003dl1","eVar56":"notRewardsMember","server":"www.expedia.com","eVar55":"anonymous | ","eVar54":"1033","eVar2":"D\u003dc2","channel":"storefront","eVar18":"D\u003dpageName","eVar17":"D\u003dpageName","pageName":"Homepage","list1":"6892.1|9052.1|4077.1|7933.1|12280.0|7936.1|5310.0|12102.0|4824.0|5459.2|7700.0|9016.1|6260.0|7935.1|11402.0|11274.1|8992.1|7324.0|12494.0|7455.0|2262.0|7209.1|12233.2|8882.1|6487.0|2645.0|8415.2|10520.0|9339.1|5588.2|6070.0|11680.3|11918.1|7338.0|8075.2|7219.1|8447.1|12712.0|6914.0|9123.0|7934.1|8162.0|7318.0|7504.0|2520.1|7793.7|3779.0|8664.1|12450.0|11151.1|10017.0|5696.1|7560.0|9433.1|11258.0|10044.1|5571.1|12159.0|11946.0|5939.0|7482.1|10188.0|10067.1|10009.1|11518.1|11665.1|6555.0|8802.2|10592.1|11529.1|7679.0|9089.1|7502.1|10769.1|9648.1|4939.0|9878.1|6407.1|6328.1|6965.0|10150.0|11396.1|99991.0|8564.1","prop2":"storefront","activityId":"f8ada864-8387-47ed-9483-1dfac7481fee","prop30":"1033","prop11":"-1","prop10":"f8ada864-8387-47ed-9483-1dfac7481fee","userType":"ANONYMOUS","prop13":"-1","prop12":"9cf5f385-8ce1-4049-a78e-27188da0688a","prop34":"D\u003dl1","eVar40":"NoPartnerTier","eVar62":"0-500","events":"event206,event101"}}'); }
            catch (error) { setTimeout(function() { throw error; }); }
        });