let recaptcha_callback = function(token) {
  document.getElementById("signin_button").disabled = false
  document.getElementById("recaptcha_token").value = token
}

let recaptcha_onready = function() {
  document.getElementById("signin_button").disabled = true
    grecaptcha.enterprise.execute('6LfAM84ZAAAAAGLiQz5FBeADqq94dV48fMtiRqIj', { action: 'WEB_LOGIN' }).then(recaptcha_callback);
}

grecaptcha.enterprise.ready(recaptcha_onready);