/*
 * category (required)
 The name you supply for the group of objects you want to track.

 * action (required)
 A string that is uniquely paired with each category, and commonly used to define the type of user interaction for the web object.

 * label (optional)
 An optional string to provide additional dimensions to the event data.

 * value (optional)
 An integer that you can use to provide numerical data about the user event.

 * non-interaction (optional)
 A boolean that when set to true, indicates that the event hit will not be used in bounce-rate calculation.

 HOW TO USE:  new ga_Event('.ga-track'); or any selector
 */

var GA_Handler = function (ga_selector, ga_eventType) {
    this.gaElem = $(ga_selector);
    this.gaEventType = (ga_eventType) ? ga_eventType : 'mousedown';
    this._attachEvents();
};
GA_Handler.prototype = {
    /**
     * Remove all events
     */
    destroy: function () {
        this._detachEvents();
    },
    _detachEvents: function () {
        if ($.isArray(this._events)) {
            $.each(this._events, function (i, ev) {
                ev.off();
            });
            this._events = null;
        }
    },
    /**
     * Are events attached?
     */
    _eventsAttached: function () {
        return this._events !== null;
    },
    /**
     * Attach all events
     */
    _attachEvents: function () {
        var _this = this;
        this._events = this._events || [];
        this._events.push(_this.gaElem.on(this.gaEventType, function (e) {

            var $this = ($(this).is('select')) ? $(this).find("option:selected") : $(this),
                category = $this.data('ga-category') || '',
                action = $this.data('ga-action') || '',
                label = $this.data('ga-opt_label') || '',
                value = $this.data('ga-opt_value') || 0,
                nonInteraction = $this.data('ga-opt_noninteraction') || false;

             if (typeof ga !== 'undefined' && ga !== null) {
                // (category, action, opt_label, opt_value, opt_noninteraction)
                ga('send', 'event', category, action, label, value, nonInteraction);
            }
        }));
    }
};

/* /home/resources/js/page.js */
$(function() {

    var rules = {
            email: "required",
            password: "required",
            confirmPassword: {
                required: true,
                equalTo: "#password-signup"
            }
        },
        messages = {
            confirmPassword: {
                equalTo: "Both password needs to match"
            }
        };
    /* GA: Track Signup Button. */
    $("#hero-signup-btn").on('mousedown', function(e) {
        if (typeof ga !== 'undefined' && ga !== null) ga('send', 'event', 'MPP Sign-Up Button', 'Hero', 'US Homepage');
    });

    // determine height of the hero based on whether notiification banner is closed
    if ($('.separation-notification').css('display') === 'none') {
        $('.hero-home').addClass('notification-hidden');
    }

    $("#sep-alert-close").on('click', function(e) {
        $('.hero-home').addClass('notification-hidden');
    });

    // show signup form on button click
    $('#hero-signup-btn').on('click', function(e) {
        e.preventDefault();
        fpti.pglk = "main:mktg:personal::home|Signup";
        fpti.pgln = "main:mktg:personal::home:::|Signup";
        fpti.link = "Signup";
        PAYPAL.analytics.instance.recordClick();
        fpti.pros = 4;
        fpti.page = "main:mktg:personal::home:::SignupAccount_step1";
        PAYPAL.analytics.instance.recordImpression();
        pauseVideo();
        $(this).hide();
        $('#hero-signup').slideToggle('fast');
        $('#email-signup').focus();
    });


    // placeholders for signup
    if (typeof($('#email-signup').placeholder) !== 'undefined') {
        var els = [$('#email-signup'),
            $('#password-signup'),
            $('#confirm-signup')
        ];

        for (var i = 0; i < els.length; i++) {
            els[i].placeholder();
            // Override top
            $(els[i]).css('top', '0').css('left', '0');
        }
    }

    // style form validations
    $('#hero-signup').validate({
        rules: rules,
        messages: messages,
        showErrors: function(errorMap, errorList) {
            // Remove existing errors
            $('#hero-signup .error-overlay').remove();
            $('#hero-signup .input-wrapper').removeClass('error');
            // Loop through each error
            for (var i = 0; i < errorList.length; i++) {
                var wrapper = $(errorList[i].element).closest('.input-wrapper'),
                    message = '';
                wrapper.addClass('error');
                // Add message below
                var errorDiv = $("<div class='error-overlay'></div>");
                errorDiv.text(errorList[i].message);
                wrapper.append(errorDiv);
                /*fpti.erpg = errorList[i].message;
                fpti.erfd = errorList[i].element;
                PAYPAL.analytics.instance.recordImpression();*/
            }
        },
        submitHandler: function(form) {
            fpti.pglk = "main:mktg:personal::home|AccountContinue";
            fpti.pgln = "main:mktg:personal::home:::SignupAccount_step1|AccountContinue";
            fpti.link = "AccountContinue";
            PAYPAL.analytics.instance.recordClick();
            form.submit();
        }
    });

    // Check for video support
    if (Modernizr === "undefined" || Modernizr.video === false ||
        (Modernizr.video.h264 === '' && Modernizr.video.webm === '') ||
        $(document.documentElement).data("device-type") !== 'dedicated' ||
        $('html').hasClass('no-csstransitions')) {
        $('.hero-prospect').addClass('hero-signup');
    };

    $('video').on("ended", function() {
        darkenVideo();
    });

    // pause video and create a curtain drop effect
    function pauseVideo() {
        if ($('.hero-home').hasClass("curtain") || $('.hero-home').hasClass("hero-signup")) return;
        $('video').get(0).pause();
        darkenVideo();

    };

    // create a subtle effect when video ende
    function darkenVideo() {
        $('.hero-home').addClass("curtain");
    };

    /*Home-treatment2------------------------*/
    var nodeId = document.getElementById('signupView');
    if ((navigator.userAgent.match(/MSIE 8/)) || (navigator.userAgent.match(/MSIE 9/)) || (navigator.userAgent.match(/MSIE 10/))) {
        $('#tesla-signup-btn').attr("href", "/signup/account");
    } else {
        $('#tesla-signup-btn').on('click', function(e) {
            e.preventDefault();
            fpti.pglk = "main:mktg:personal::home|AcceleratedSignup";
            fpti.pgln = "main:mktg:personal::home:::|AcceleratedSignup";
            fpti.link = "AcceleratedSignup";
            PAYPAL.analytics.instance.recordClick();
            onboarding(nodeId);
            $(this).fadeOut(410, "linear");
            $('h1,.signup-subline').fadeOut(410, "linear");
            pauseVideo();
            //ADD SPINNER (delay it for 500 ms - back up)
            setTimeout(function() {
                $('#signupView').append('<div class="showSpinner"></div>');
            }, 600);

            /*This set time out function checks if the show spinner class does not 
            have a hide class within 2 seconds then it will fire FPTI beacon of TIME OUT
            and redirect to Tesla page ELSE this function will not do anything */
            setTimeout(function() {
                if ($('.showSpinner').hasClass('hide') === false) {
                    fpti.pglk = "main:mktg:personal::home|AcceleratedSignup-TimeOut";
                    fpti.pgln = "main:mktg:personal::home:::|AcceleratedSignup-TimeOut";
                    fpti.link = "AcceleratedSignup-TimeOut";
                    PAYPAL.analytics.instance.recordClick();
                    window.location.href = "https://www.paypal.com/signup/account";
                }
            }, 2000);
        });
    }

    $('#signup-button, .btn.closing-cta').on('click', function(e) {
        if (e.currentTarget.id === 'signup-button') {
            fpti.pglk = "main:mktg:personal::home|AcceleratedSignup-SignUpHeader";
            fpti.pgln = "main:mktg:personal::home:::|AcceleratedSignup-SignUpHeader";
            fpti.link = "AcceleratedSignup-SignUpHeader";
            PAYPAL.analytics.instance.recordClick();
        } else {
            fpti.pglk = "main:mktg:personal::home|AcceleratedSignup-ClosingCta";
            fpti.pgln = "main:mktg:personal::home:::|AcceleratedSignup-ClosingCta";
            fpti.link = "AcceleratedSignup-ClosingCta";
            PAYPAL.analytics.instance.recordClick();
        }

    });

    // paypal video
    new PAYPAL.Marketing.initPxVideoModal('paypal-works', 640, 360, '');
});


















