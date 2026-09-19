var getCookie = function (name) {
        var value = "; " + document.cookie;
        var parts = value.split("; " + name + "=");
        if (parts.length == 2) return parts.pop().split(";").shift();
    };
    var OptanonAlertBoxClosed = getCookie('OptanonAlertBoxClosed');
    if(OptanonAlertBoxClosed){
        consentAccepted = true;
    }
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
    
    
    if(!OptanonAlertBoxClosed && typeof jQuery === 'function'){
        (function($){
            $(document).ready(function () {
                function handleBanner($banner){
                    $banner.attr({
                        'role':'dialog', 
                        'aria-modal': true,
                        'aria-labelledby': 'onetrust-policy-title'
                    });
                    $banner.find('#onetrust-pc-btn-handler').attr({
                        'aria-controls': 'onetrust-pc-sdk'
                    })
                    $('#onetrust-pc-btn-handler').on('click', function(){
                        $('#onetrust-banner-sdk').removeAttr('role').removeAttr('aria-modal').attr({'aria-hidden': true});
                    })
                    $('#close-pc-btn-handler').on('click', function(){
                        $('#onetrust-banner-sdk').attr({'role':'dialog', 'aria-modal': true, 'aria-hidden': false});
                    })
                    var visibility = $banner.css('visibility');
                    if(visibility !== 'hidden'){
                        $banner.click();
                    }
                }
                var observer = new MutationObserver(function (mutations, me) {
                // `mutations` is an array of mutations that occurred
                // `me` is the MutationObserver instance
                var banner = $('#onetrust-banner-sdk')
                if (banner.length) {
                    handleBanner(banner);
                    me.disconnect(); // stop observing
                    return;
                }
                });
                // start observing
                observer.observe(document, {
                childList: true,
                subtree: true
                });
                
            });
        }(jQuery));
    }
    
    window._gaq = window._gaq || [];
    //don't assume that dataLayer is available
    window.dataLayer = window.dataLayer || [];