var tmxProfilingEnabled = 'true';
        var tmxServer = 'https://tmximg.draftkings.com/';
        window.onRegisterRedirectUrl = '/account/depositnewvisitorinterstitial?ftue=1';
        window.onSignInRedirectUrl = '/';
        var navSigninLink = $('[data-lp-signin-nav]');

        $(document).ready(function(){
            $(".fancy-pop").fancybox(defaultFancyBox);

            function onSubmitRegistrationSuccess() {
                if (vs.locale.UK && (typeof window.dkSuccessCallback === 'function')) {
                    window.dkSuccessCallback();
                } else {
                    return window.location = window.onRegisterRedirectUrl;
                }
            }

            function onSubmitSigninSuccess() {
                return window.location = window.onSignInRedirectUrl;
            }
            if (DK.Util.Session.isLoggedIn()) {
                $('[data-lp-reg], [data-lp-signin-nav], [data-lp-reg-promo]').click(function() {
                    return window.location = window.onSignInRedirectUrl || '/lobby';
                });
            } else {
                var defaultModalOptions = {
                    modalOptions: defaultFancyBox,
                    popContainerSelector: '#signin-popup',
                    isRegistrationPop: false,
                    isProfilingEnabled: tmxProfilingEnabled,
                    threatMetrixServer: tmxServer,
                    onSubmitSigninSuccess: onSubmitSigninSuccess,
                    onSubmitRegistrationSuccess: onSubmitRegistrationSuccess,
                    rowParentSelector: ".modal-row"
                };

                navSigninLink.signinRegModal(defaultModalOptions);
                $('[data-lp-reg]').signinRegModal($.extend(defaultModalOptions, { isRegistrationPop: true }));
                $('[data-lp-reg-promo]').signinRegModal($.extend(defaultModalOptions, {
                    isRegistrationPop: true,
                    extendViews: {
                         registration: {
                              '[data-field=promoCode]': { isHidden: false }
                         }
                    }
                }));
            }

        });