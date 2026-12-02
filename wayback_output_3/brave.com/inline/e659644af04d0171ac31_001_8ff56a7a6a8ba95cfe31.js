jQuery(document).ready(function() {
            // Home route
            if(window.location.pathname.match('index.html') || window.location.pathname === '/') {
                return Brave.app.home.on();
            }
            // About route
            if(window.location.pathname.match('about.html')) {
                return Brave.app.about.on();
            }
            // Interior page route
            return Brave.app.interior.on();
        });