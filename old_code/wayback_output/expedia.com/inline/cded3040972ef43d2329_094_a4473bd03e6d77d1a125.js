$LAB
    .queueScript("//b.travel-assets.com/uitoolkit/2-51/334b495e654d9bf26956434469babf0a8368c7a0/datacapture/js/analytics-core-bundle-min.js")

    

    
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

    dctk._guid =  "f31e4aa7-f337-4e78-8ebb-2cbf1bcc5e8c" ;
    dctk._tpid =  1 ;
    dctk._eapid =  0 ;

    
        $LAB.queueWait(function() {
            try { dctk.initOmniture('{"accountName":"expedia1","omnitureProperties":{"eVar2":"D\u003dc2","pageName":"Homepage","eVar34":"D\u003dl1","prop2":"storefront","events":"event101","charSet":"UTF-8","prop12":"f31e4aa7-f337-4e78-8ebb-2cbf1bcc5e8c","prop13":"-1","eVar54":"1033","eVar17":"D\u003dpageName","prop11":"-1","eVar18":"D\u003dpageName","eVar56":"notRewardsMember","eVar55":"unknown","userType":"ANONYMOUS","activityId":"08dff3f9-e284-4227-9d3c-0e79f0ad2d81","prop30":"1033","list1":"3779.0|6965.0|7561.0|8817.0|8816.1|6070.0|7376.1|5696.1|8447.1|7936.1|7502.1|8992.1|4824.0|6914.0|7384.3|8343.0|7468.2|8876.0|2645.0|9305.0|7543.1|8773.0|5310.0|7560.0|8774.0|8899.1|8882.1|8657.0|7318.0|2520.1|8664.1|6675.0|8472.1|7679.0|8473.0|8993.1|9052.1|6739.1|6641.1|6487.0|9432.0|8580.0|7338.0|9241.0|7324.0|6537.1|99991.0|8071.1|5571.1|8206.1|6407.1|7933.1|9433.0|7636.0|7482.1|7504.0|9016.0|5939.0|9089.0|8162.0|2262.0|7219.1|9109.0|7685.1|6260.0|3340.1|7935.1|7198.0|9027.1|7934.1|8415.2|7209.1|6892.1|8075.2|5643.0|6555.0|9242.0|5561.1","prop34":"D\u003dl1","server":"www.expedia.com","channel":"storefront","eVar40":"NoPartnerTier"}}'); }
            catch (error) { setTimeout(function() { throw error; }); }
        });