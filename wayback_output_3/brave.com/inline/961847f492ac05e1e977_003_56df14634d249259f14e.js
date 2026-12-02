function showSmallLogo() {
            if (jQuery(document.body).width() > 976) {
                jQuery('#brave-logo').height(40)
            }
        }
        function showOrigLogo() {
            if (jQuery(document.body).width() > 976) {
                jQuery('#brave-logo').height(76)
            }
        }
        jQuery(document).ready(function() {
            App.init();
//            App.initCounter();
//            App.initParallaxBg();
//            LoginForm.initLoginForm();
//            ContactForm.initContactForm();
//            OwlCarousel.initOwlCarousel();
//                gridContainer.cubeportfolio();
                LayerSlider.initLayerSlider();
            if (window.location.hash && window.location.hash !== '#body') {
                showSmallLogo()
            }
            // Set the csrf cookie because somehow it's not getting set consistently on master
            // This may set the cookie twice but that's fine
            document.cookie = "crumb=" + Math.random().toString() + "; max-age=3600";
        });
        window.onhashchange = function() {
            if (window.location.hash && window.location.hash !== '#body') {
                showSmallLogo()
            } else {
                showOrigLogo()
            }
        };
        window.onscroll = function() {
            if (window.pageYOffset === 0) {
                showOrigLogo()
            } else {
                showSmallLogo()
            }
        };