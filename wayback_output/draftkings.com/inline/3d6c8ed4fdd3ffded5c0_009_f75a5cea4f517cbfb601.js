function cb() {
            window.location = "/account/depositnewvisitorinterstitial?ftue=1";
        }
        window.dkSuccessCallback = cb;

        $(document).ready(function () {

            $("a[data-newlp-nav=1]").signinRegModal({
                modalOptions: defaultFancyBox,
                popContainerSelector: "#signin-popup",
                isRegistrationPop: true,
                isInlineValidationEnabled: false,
                rowParentSelector: ".modal-row",
                extendViews: {
                    registration: {
                        '[data-field=agree18AgeMin]': { isHidden: true }
                    }
                },
                onSubmitSigninSuccess: function () {
                    window.location = "/lobby";
                },
                onSubmitRegistrationSuccess: function () {
                    window.location = "/account/depositnewvisitorinterstitial?ftue=1";
                }
            });

            $("a[data-lp-reg-promo=1]").signinRegModal({
                modalOptions: defaultFancyBox,
                popContainerSelector: "#signin-popup",
                isRegistrationPop: true,
                isInlineValidationEnabled: false,
                rowParentSelector: ".modal-row",
                extendViews: {
                    registration: {
                        '[data-field=agree18AgeMin]': { isHidden: true },
                        "[data-field=promoCode]": { isHidden: false }
                    }
                },
                onSubmitSigninSuccess: function () {
                    window.location = "/lobby";
                },
                onSubmitRegistrationSuccess: function () {
                    window.location = "/account/depositnewvisitorinterstitial?ftue=1";
                }
            });

        $('a[data-signin-nav]').unbind().attr({"href": "/account/sitelogin/false"});
        });