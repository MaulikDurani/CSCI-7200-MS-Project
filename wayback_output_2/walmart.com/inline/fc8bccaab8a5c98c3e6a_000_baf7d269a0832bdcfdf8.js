function getUrlVars() {
        var vars = {};
        var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m, key, value) {
            vars[key] = value;
        });
        return vars;
    }

    function getUrlParam(parameter, defaultvalue) {
        var urlparameter = defaultvalue;
        if (window.location.href.indexOf(parameter) > -1) {
            urlparameter = getUrlVars()[parameter];
        }
        return urlparameter;
    }


    function altCaptcha() {
        if (alt=='a') {
            alt='b'
            document.getElementById('message').innerHTML = '<p>Activate and hold the button to confirm that you’re human. Thank You!</p>';
        } else {
            alt='a'
            document.getElementById('message').innerHTML = '<p>Check the box to confirm that you’re human. Thank You!</p>';
        }

        captchajs = "/px/" + window._pxAppId + "/captcha/captcha.js?a=c&m=0&g=" + alt
        var divcaptcha = document.getElementById('px-captcha');
        divcaptcha.innerHTML = '';
        var script = document.createElement('script');
        script.src = captchajs;
        document.getElementsByTagName('head')[0].appendChild(script);

    }