var __ = (function() {

        var translation = {

            "There was an error. Please try again." : 'There was an error. Please try again.',
            "Oops. There was an error. Try again." : 'Oops. There was an error. Try again.',

            "Don't forget your email address!" : 'Don\'t forget your email address!',
            "You forgot to enter your email address!" : 'You forgot to enter your email address!',

            "Don't forget your password!" : 'Don\'t forget your password!',
            "You forgot to enter your password!" : 'You forgot to enter your password!',

            "Don't forget your username!" : 'Don\'t forget your username!',
            "You forgot to enter your username!" : 'You forgot to enter your username!',

            "Verification is required. Please try again." : 'Verification is required. Please try again.',

            "Don't forget to tell us your age!" : 'Don\'t forget to tell us your age!',
            "You forgot to tell us your age." : 'You forgot to tell us your age.',

            "Please enter a number!" : 'Please enter a number!',
            "Please enter your age as a number only!" : 'Please enter your age as a number only!',

            "One more thing &ndash; please accept our Terms!" : 'One more thing \x26ndash; please accept our Terms!',
            "You must accept Tumblr's terms before proceeding." : 'You must accept Tumblr\'s terms before proceeding.',

            "Don't forget to fill out the Captcha!" : 'Don\'t forget to fill out the Captcha!',
            "Please fill out the Captcha." : 'Please fill out the Captcha.',

            "That's not a valid email address. Please try again." : 'That\'s not a valid email address. Please try again.',

            "That email address is already in use. Please try again." : 'That email address is already in use. Please try again.',
            "That email address is already associated with another account." : 'That email address is already associated with another account.',

            "Oops. Did you mean %1$s ?" : 'Oops. Did you mean %1$s ?',

            "Please choose a stronger password." : 'Please choose a stronger password.',
            "Can't do dashes at the start or end. Middles only." : 'Can\'t do dashes at the start or end. Middles only.',
            "Rule #14: You can't put Tumblr in your username." : 'Rule #14: You can\'t put Tumblr in your username.',
        };

        return function(string) {
            return translation[string] || string;
        };

    })();