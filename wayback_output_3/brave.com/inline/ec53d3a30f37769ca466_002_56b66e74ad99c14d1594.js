(function () {
        var svgScrollhint;
        var svgImage3Ani;
        var svgImage8Ani;
        var svgImage9bAni;
        var svgImage10Ani;
        var lottieAnimationsOffsetTriggerStart = 500;
        var lottieAnimationsOffsetTriggerStop = 500;
        var lottieAnimationsDesktop = [];
        var lottieAnimationsLottieDesktop = [];
        var lottieAnimationsDesktopPlayingState = [false, false, false, false];
        
        function setWindowTriggerPositions() {
            var windowHeight = window.innerHeight;
            lottieAnimationsOffsetTriggerStart = windowHeight;
            lottieAnimationsOffsetTriggerStop = (windowHeight / 2);
        }

        document.addEventListener("DOMContentLoaded", function () {
            
            var svgScrollhint = document.getElementById('svg-scroll-hint');
            var svgImage3 = document.getElementById('svg-image3');
            var svgImage8 = document.getElementById('svg-image8');
            var svgImage9b = document.getElementById('svg-image9b');
            var svgImage10 = document.getElementById('svg-image10');
            if (bodymovin) {
                svgScrollhint = bodymovin.loadAnimation({
                    wrapper: svgScrollhint,
                    animType: 'svg',
                    autoplay: true,
                    loop: true,
                    path: '/static-assets/animations/scrollhint.json'
                });
                svgImage3Ani = bodymovin.loadAnimation({
                    wrapper: svgImage3,
                    animType: 'svg',
                    autoplay: true,
                    loop: true,
                    path: '/static-assets/animations/overwhelmingads.json'
                });
                svgImage8Ani = bodymovin.loadAnimation({
                    wrapper: svgImage8,
                    animType: 'svg',
                    autoplay: false,
                    loop: true,
                    path: '/static-assets/animations/onboarding-shields-weblight.json'
                });
                svgImage9bAni = bodymovin.loadAnimation({
                    wrapper: svgImage9b,
                    animType: 'svg',
                    autoplay: false,
                    loop: true,
                    path: '/static-assets/animations/onboarding-adslight.json'
                });
                svgImage10Ani = bodymovin.loadAnimation({
                    wrapper: svgImage10,
                    animType: 'svg',
                    autoplay: false,
                    loop: true,
                    path: '/static-assets/animations/onboarding-rewardslight.json'
                });

                
                lottieAnimationsDesktop = ['#svg-image3', '#svg-image8', '#svg-image9b', '#svg-image10'];
                lottieAnimationsLottieDesktop = [svgImage3Ani, svgImage8Ani, svgImage9bAni, svgImage10Ani];
            }

            var faqAccordion = document.querySelectorAll(".faq-accordion");
            var faqAccordionIndex;
            for (faqAccordionIndex = 0; faqAccordionIndex < faqAccordion.length; faqAccordionIndex++) {
                faqAccordion[faqAccordionIndex].addEventListener("click", function () {
                    this.classList.toggle("faq-active");
                    var panel = this.nextElementSibling;
                    if (panel.style.display === "block") {
                        panel.style.display = "none";
                    } else {
                        panel.style.display = "block";
                    }
                });
            }

            setWindowTriggerPositions();
        });

        function setAnimationsBasedOnScroll(windowScrollVal) {
            if (lottieAnimationsDesktop) {
                
                for (var i = 0; i < lottieAnimationsDesktop.length; i++) {
                    if (lottieAnimationsDesktop[i]) {
                        checkAnimationStartOrStop(windowScrollVal, i, false);
                    }
                }
            }
        }

        

        function disableAnimation(indexAni, mobile) {
            if (lottieAnimationsDesktopPlayingState[indexAni] == true) {
                lottieAnimationsLottieDesktop[indexAni].pause();
                lottieAnimationsDesktopPlayingState[indexAni] = false;
                
            }
        }
        

        function checkAnimationStartOrStop(windowScrollVal, indexAni) {
            var ani = null;
            ani = document.querySelector(lottieAnimationsDesktop[indexAni]);
            if (ani != null) {
                let aniScrollPos = ani.getBoundingClientRect().top + window.scrollY;
                
                if (bodymovin && aniScrollPos && (windowScrollVal > lottieAnimationsOffsetTriggerStart)) {
                    
                    let scrollTriggerStart = aniScrollPos - lottieAnimationsOffsetTriggerStart;
                    let scrollTriggerStop = aniScrollPos + lottieAnimationsOffsetTriggerStop;
                    if (windowScrollVal > scrollTriggerStart && windowScrollVal < scrollTriggerStop) { 
                        if (lottieAnimationsDesktopPlayingState[indexAni] == false) {
                            lottieAnimationsLottieDesktop[indexAni].play();
                            lottieAnimationsDesktopPlayingState[indexAni] = true;
                        }
                    } else { 
                        if (lottieAnimationsDesktopPlayingState[indexAni] == true) {
                            lottieAnimationsLottieDesktop[indexAni].pause();
                            lottieAnimationsDesktopPlayingState[indexAni] = false;
                        }
                    }
                }
            }
        }
        
        window.addEventListener("resize", function () {
            setWindowTriggerPositions();
        });

        window.addEventListener("scroll", function () {
            var windowScrollVal = window.pageYOffset;
            setAnimationsBasedOnScroll(windowScrollVal);
        });
    })()