//<![CDATA[
{
    var count = GetCookie("MYCART_COUNT") || 0;
    if ( count >= 0 ) {                $('cart-button').innerHTML = [ 
                    '<span class="ada-hide">', count, ' items in your cart</span>', 
                ].join('');
                if ( count > 0 ) { $('cart-button').addClassName('carted'); }
                else { $('cart-button').removeClassName('carted'); }    }
    else {        $$('.cart-basket-total')[0].innerHTML = '';
    }
    if ($('shopCart')){
        $('shopCart').show();
    }
}
//]]>