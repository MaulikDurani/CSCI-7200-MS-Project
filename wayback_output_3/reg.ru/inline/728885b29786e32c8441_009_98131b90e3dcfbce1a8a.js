window.addEventListener( 'load', function() {
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.defer=true;t.async=false;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','//connect.facebook.net/en_US/fbevents.js');

fbq('init', '741445972583669');
fbq('track', "PageView");
<!-- End Facebook Pixel Code -->

<!-- custom code -->

// часто ругается на отсутствие Storage
if (window.Storage && typeof window.Storage == 'function') {
    var facebookStorage = new window.Storage({prefix: 'facebook_'});

    if ( facebookStorage.get('shopcart_items') && Site.User.ShopcartItemsSize > facebookStorage.get('shopcart_items').value ) {
        fbq('track', 'AddToCart');
    }

    facebookStorage.set('shopcart_items', {value: Site.User.ShopcartItemsSize});
}
});