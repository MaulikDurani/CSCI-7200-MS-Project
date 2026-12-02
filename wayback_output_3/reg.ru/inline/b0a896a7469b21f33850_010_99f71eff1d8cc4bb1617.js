window.deferFunctions = window.deferFunctions || [];
window.deferFunctions.push(
    function(){
        Site.App.CpaPartners.Main.checkAllCpaCookieAndSave();

        Site.App.CpaPartners.Main.removeCrossCookies();

        Site.App.CpaPartners.Main.renderAllPixels( {
            availability: {
                advertise     : '1',
            },
            bill_id: '',
            payment: '0',
            user_id: '',
            login  : ''
        } );
    }
)