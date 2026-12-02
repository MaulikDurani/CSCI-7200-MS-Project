jQuery(document).ready(function() {
            // Home route
            if(window.location.pathname.match('index') || window.location.pathname === '/') {
                return Brave.app.home.on();
            }
            // About route
            if(window.location.pathname.match('about')) {
                return Brave.app.about.on();
            }
            // publishers route
            if(window.location.pathname.match('publishers')) {
              return Brave.app.publishers.on();
            }
            // Youth Program route
            if(window.location.pathname.match('brave_youth_program')) {
                return Brave.app.youthProgram.on();
            }
            // Interior page route
            return Brave.app.interior.on();
        });