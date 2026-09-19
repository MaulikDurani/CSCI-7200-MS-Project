var onloadCallback = function () {
            if (vs.enableCaptcha && document.getElementById("resetPasswordCaptcha")) {
                $('#resetPasswordCaptcha').empty();
                var captchaId = grecaptcha.render($('#resetPasswordCaptcha')[0], {
                    'sitekey': vs.recaptchaSiteKey
                });
                $('#resetPasswordCaptcha').data("captchaId", captchaId);
            }
        }