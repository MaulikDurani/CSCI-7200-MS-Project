$LAB
    .queueScript("//b.travel-assets.com/datacapture/2-95/66f85d821bf12e4c0713696a9669677bae515763/datacapture/js/analytics-core-bundle-min.js")

    
    

    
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

    dctk._guid =  "150ba927-271d-4ba2-bf19-445dfc304f2a" ;
    dctk._tpid =  1 ;
    dctk._eapid =  0 ;
    dctk._pageName =  "Homepage" ;
    dctk._preEvaluatedExperiments = [];
    localStorage.removeItem("expAgentProfileId");

    
        
        $LAB.queueWait(function() {
            try { dctk.initOmniture('{"accountName":"expedia1","omnitureProperties":{"charSet":"UTF-8","eVar34":"D\u003dl1","eVar56":"notRewardsMember","server":"www.expedia.com","eVar55":"anonymous | ","eVar54":"1033","eVar2":"D\u003dc2","channel":"storefront","eVar18":"D\u003dpageName","eVar17":"D\u003dpageName","pageName":"Homepage","list1":"12102.0|7318.0|8992.1|9123.0|7933.1|2262.0|7504.0|11274.1|8415.2|6892.1|7700.0|11402.0|9052.1|9339.1|6070.0|12280.0|9089.1|8162.0|10150.0|4824.0|6407.1|7936.1|7935.1|2645.0|7482.1|6965.0|8564.1|7209.1|6260.0|9648.1|11151.1|4077.1|11529.1|7793.7|7679.0|4939.0|5459.2|10067.1|7502.1|11396.1|11258.0|10044.1|8802.2|10017.0|7934.1|11665.1|6914.0|6555.0|5588.2|8664.1|12520.0|2520.1|7560.0|9433.1|6487.0|6328.1|3779.0|7203.0|12159.0|7338.0|10520.0|9878.1|7219.1|11918.1|7324.0|10188.0|9016.1|10769.1|11518.1|12450.0|8447.1|12494.0|7455.0|11946.1|8882.1|5696.1|11903.0|5571.1|12233.2|99991.0|11680.3|5310.0|10009.1|5939.0","prop2":"storefront","activityId":"4ec5be81-9d90-4a12-a91d-dd4d5461dd1a","prop30":"1033","prop11":"-1","prop10":"4ec5be81-9d90-4a12-a91d-dd4d5461dd1a","userType":"ANONYMOUS","prop13":"-1","prop12":"150ba927-271d-4ba2-bf19-445dfc304f2a","prop34":"D\u003dl1","eVar40":"NoPartnerTier","eVar62":"0-500","events":"event206,event101"}}'); }
            catch (error) { setTimeout(function() { throw error; }); }
        });