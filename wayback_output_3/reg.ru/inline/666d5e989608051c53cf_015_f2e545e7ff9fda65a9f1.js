window.addEventListener( 'load', function() {
    window.advcake_data = window.advcake_data || [];

    switch ( window.location.pathname ) {
        case '/':
            pushMainParams();
            break;

        case '/billing/payment/order':
            pushOrderParams();
            break;

        default:
            pushDefaultParams();
    }

    function pushMainParams() {
        const params = {
            pageType : 1,
            user     : {
                email : '',
            },
        };

        window.advcake_data.push( params );
    }

    function pushOrderParams() {
        const params = getOrderAdvcakeParams();

        if ( params.orderInfo.id ) {
            window.advcake_data.push( params );
        }
    }

    function pushDefaultParams() {
        const params = {
            pageType : 2,
        };

        window.advcake_data.push( params );
    }

    function getOrderAdvcakeParams() {
        const pixelItems = "" || {};
        const params = {
            pageType : 6,
            user     : {
                email : '',
                type  : pixelItems.userType,
            },
            orderInfo : {
                id         : pixelItems.id,
                totalPrice : pixelItems.totalPrice,
                coupon     : pixelItems.coupon,
            },
        };

        if ( pixelItems.orderItems && pixelItems.orderItems.length ) {
            const basketProducts = [];

            pixelItems.orderItems.forEach( function( item ) {
                basketProducts.push( {
                    name     : item.name,
                    price    : item.price,
                    quantity : item.quantity,
                } );
            } );

            params.basketProducts = basketProducts;
        }

        return params;
    }
} );