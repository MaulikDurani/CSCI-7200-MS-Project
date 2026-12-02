/*<![CDATA[*/


$(window).on( 'load', function() {
    var gdeslonInstance = Site.App.CpaPartners.GdeslonLanding.getInstance();
    gdeslonInstance.setData({
        mode: 'main' || 'other',

        

        codes: [
            

            

            

            
        ],

        

    });

    gdeslonInstance.setMerchantId('81316');
    gdeslonInstance.exec();
});

/*]]>*/