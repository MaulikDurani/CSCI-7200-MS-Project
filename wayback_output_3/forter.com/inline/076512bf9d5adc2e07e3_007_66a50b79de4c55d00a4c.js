window.addEventListener('message', function (event) {
            if (event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormSubmitted') {
                var submissionValues = event.data.data.submissionValues || {};
                var email = submissionValues.email;
                if (email) {
                    var gotoStr = "https://resources.forter.com/thank-you";
                    top.location.href = gotoStr + (gotoStr.indexOf("?") > -1 ? "&" : "?") + "lb_email=" + email;
                }
                return false;
            }
        });