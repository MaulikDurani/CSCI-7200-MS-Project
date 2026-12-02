$('[data-lp-reg], [data-lp-signin-nav], [data-lp-reg-promo]').unbind('click.abtest').bind('click.abtest', function () {
            var actionText = $(this).html().replace('<small>', '').replace('</small>','');
            trackEvent('Responsive DTI', { page: window.location.pathname, action: actionText});
        });
var mobileUA = navigator.userAgent.match(/iPhone|iPad|iPod|Android/) || [];
if (window.innerWidth <= 400 || mobileUA.length) {
    window.onRegisterRedirectUrl = "/account/depositnewvisitorinterstitial?ftue=1";
}