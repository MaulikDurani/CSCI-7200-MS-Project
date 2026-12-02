window.addEventListener( 'load', function() {
        window.advcake_data = window.advcake_data || [];
        const advcakeParams = {"pageType":1,"user":{"email":""}};
        const pixelItems = "";

        if ( pixelItems.length ) {
            const leadInfo = [];
            const userType = pixelItems[0].type;

            if ( advcakeParams.user ) {
                advcakeParams.user.type = userType;
            }

            pixelItems.forEach( function( item ) {
                leadInfo.push( {
                    id         : item.id,
                    leadid     : item.product,
                    name       : '',
                    totalPrice : item.price,
                    coupon     : item.promo,
                } );
            } );

            advcakeParams.leadInfo = leadInfo;
        }

        window.advcake_data.push( advcakeParams );
    } );