var onloadCallback = function () {
        if (vs.enableCaptcha && $.cookie("cpt") != null && $('#login-page-recaptcha-widget').length > 0) {
            grecaptcha.render($('#login-page-recaptcha-widget')[0], {
                'sitekey': vs.recaptchaSiteKey
            });
            $('#login-page-recaptcha-wrapper').show();
        }
    };