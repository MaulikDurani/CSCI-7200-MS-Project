var getCookie = function (name) {
        var value = "; " + document.cookie;
        var parts = value.split("; " + name + "=");
        if (parts.length == 2) return parts.pop().split(";").shift();
    };
    var OptanonAlertBoxClosed = getCookie('OptanonAlertBoxClosed');
    function OptanonWrapper() {

        if(OptanonAlertBoxClosed){
            consentAccepted = true;
        }
        Optanon.OnConsentChanged(function() {
            consentAccepted = true;
            if(typeof acceptConsentCallback === 'function'){
                acceptConsentCallback()
            }
        });
    }
    
    window._gaq = window._gaq || [];
    //don't assume that dataLayer is available
    window.dataLayer = window.dataLayer || [];