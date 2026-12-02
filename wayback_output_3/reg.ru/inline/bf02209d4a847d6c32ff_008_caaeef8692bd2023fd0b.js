/*<![CDATA[*/

$(function(){

    var aprtInstance = Site.App.CpaPartners.APRT.getInstance();
    aprtInstance.setData({
        pageType: 1 || 0,

        userInfo: {
            id: -1,
            registered: null,
            hasOrders: null
        },
        basketProducts: [
            
        ],

        

        

        

    });

    aprtInstance.exec();
});

/*]]>*/