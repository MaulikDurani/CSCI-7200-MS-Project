$(function() {
        /* GA: Track Signup Button */
        $("#hero-signup-btn").on('mousedown', function (e) {
            if (typeof ga !== 'undefined' && ga !== null) ga('send', 'event', 'MPP Sign-Up Button', 'Hero', 'FR Homepage');
        });

    });