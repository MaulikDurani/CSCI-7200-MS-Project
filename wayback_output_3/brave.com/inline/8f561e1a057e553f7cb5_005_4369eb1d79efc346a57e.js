// mobile
var isMobile = false;
var mobileBreakPoint = 840;

var svgScrollhint;
var svgImage3Ani;
var svgImage8Ani;
var svgImage9bAni;
var svgImage10Ani;
var svgImage8MobileAni;
var svgImage9bMobileAni;
var lottieAnimationsOffsetTriggerStart = 500;
var lottieAnimationsOffsetTriggerStop = 500;
var lottieAnimationsDesktop = [];
var lottieAnimationsLottieDesktop = [];
var lottieAnimationsDesktopPlayingState = [false,false,false,false];
var lottieAnimationsMobile = [];
var lottieAnimationsLottieMobile = [];
var lottieAnimationsMobilePlayingState = [false,false,false,false];
// lottie animation start/stop
function setWindowTriggerPositions(){
  var windowHeight = jQuery(window).height();
  lottieAnimationsOffsetTriggerStart = windowHeight;
  lottieAnimationsOffsetTriggerStop = (windowHeight/2);
}

if (
  /Android|webOS|iPhone|iPod|iPad|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent 
  )
) {
  isMobile = true;
};

jQuery(document).ready(function() {  

  // SVG animations
  var svgScrollhint = document.getElementById('svg-scroll-hint');
  var svgImage3 = document.getElementById('svg-image3');
  var svgImage8 = document.getElementById('svg-image8');
  var svgImage9b = document.getElementById('svg-image9b');
  var svgImage10 = document.getElementById('svg-image10');
  var svgImage8Mobile = document.getElementById('svg-image8-mobile');
  var svgImage9bMobile = document.getElementById('svg-image9b-mobile');
  if (bodymovin){
    svgScrollhint = bodymovin.loadAnimation({
      wrapper: svgScrollhint,
      animType: 'svg',
      autoplay: true,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/scrollhint.json'
    });
    svgImage3Ani = bodymovin.loadAnimation({
      wrapper: svgImage3,
      animType: 'svg',
      autoplay: true,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/overwhelmingads.json'
    });
    svgImage8Ani = bodymovin.loadAnimation({
      wrapper: svgImage8,
      animType: 'svg',
      autoplay: false,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/onboarding-shields-weblight.json'
    });
    svgImage8MobileAni = bodymovin.loadAnimation({
      wrapper: svgImage8Mobile,
      animType: 'svg',
      autoplay: false,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/onboarding-shields-weblight.json'
    });
    svgImage9bAni = bodymovin.loadAnimation({
      wrapper: svgImage9b,
      animType: 'svg',
      autoplay: false,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/onboarding-adslight.json'
    });
    svgImage9bMobileAni = bodymovin.loadAnimation({
      wrapper: svgImage9bMobile,
      animType: 'svg',
      autoplay: false,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/onboarding-adslight.json'
    });
    svgImage10Ani = bodymovin.loadAnimation({
      wrapper: svgImage10,
      animType: 'svg',
      autoplay: false,
      loop: true,
      path: '/wp-content/uploads/files_2019-11-home/svg/onboarding-rewardslight.json'
    });    
    
    // save references for start and stop animation based on scroll
    lottieAnimationsDesktop = ['#svg-image3','#svg-image8','#svg-image9b','#svg-image10'];
    lottieAnimationsMobile = ['#svg-image3','#svg-image8-mobile','#svg-image9b-mobile','#svg-image10'];
    lottieAnimationsLottieDesktop = [svgImage3Ani,svgImage8Ani,svgImage9bAni,svgImage10Ani];
    lottieAnimationsLottieMobile = [svgImage3Ani,svgImage8MobileAni,svgImage9bMobileAni,svgImage10Ani];
  }

  var faqAccordion = document.getElementsByClassName("faq-accordion");
  var faqAccordionIndex;
  for (faqAccordionIndex = 0; faqAccordionIndex < faqAccordion.length; faqAccordionIndex++) {
    faqAccordion[faqAccordionIndex].addEventListener("click", function() {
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
  updateForBreakpoints();

});

/**
 * update for breakpoints
 */
function updateForBreakpoints(){
  if (!isMobile) {
    jQuery("#panel01").css('height', jQuery(window).height());
  }
}

// ---------- LOTTIE ANIMATION START STOP BASED ON SCROLL ---------
/**
 * set animations based mobile or desktop
 */
function setAnimationsBasedOnScroll(windowScrollVal){
  if(lottieAnimationsDesktop && lottieAnimationsMobile){    
    if (window.matchMedia("(max-width: " + mobileBreakPoint + "px)").matches) {  
      // check mobile animations
      for (var i = 0; i < lottieAnimationsMobile.length; i++) {
        if(lottieAnimationsMobile[i]){
          checkAnimationStartOrStop(windowScrollVal, i, true);
        }
      }
      // hide all desktop animations
      for (var n = 0; n < lottieAnimationsDesktop.length; n++) {
        if (lottieAnimationsDesktopPlayingState[n] == true) {
          disableAnimation(n, false);
        }
      }
    } else {
      // check desktop animations
      for (var i = 0; i < lottieAnimationsDesktop.length; i++) {
        if(lottieAnimationsDesktop[i]){
          checkAnimationStartOrStop(windowScrollVal, i, false);
        }
      }
      // hide all mobile animations
      for (var n = 0; i < lottieAnimationsMobile.length; n++) {
        if (lottieAnimationsMobilePlayingState[n] == true) {
          disableAnimation(n, true);
        }
      }
    }
  }
}
/**
 * stop animation 
 */
function disableAnimation(indexAni, mobile){
  if (mobile){
    if(lottieAnimationsMobilePlayingState[indexAni] == true){
      lottieAnimationsLottieMobile[indexAni].pause();
      lottieAnimationsMobilePlayingState[indexAni] = false;
      //console.log('disableAnimation - pause ani: '+ indexAni);
    }
  } else {
    if(lottieAnimationsDesktopPlayingState[indexAni] == true){
      lottieAnimationsLottieDesktop[indexAni].pause();
      lottieAnimationsDesktopPlayingState[indexAni] = false;
      //console.log('disableAnimation - pause ani: '+ indexAni);
    }
  }
}
/**
 * check if animation should play or stop based on scroll value
 */
function checkAnimationStartOrStop(windowScrollVal, indexAni, mobile){ 
  var ani = null;
  if (mobile){
    ani = jQuery(lottieAnimationsMobile[indexAni]);
  } else {
    ani = jQuery(lottieAnimationsDesktop[indexAni]);
  }
  if(ani != null){
    let aniScrollPos = ani.offset().top;
    // only check if scroll is greater then offset
    if (bodymovin && aniScrollPos && (windowScrollVal > lottieAnimationsOffsetTriggerStart)){ 
      // check if inside view zone
      let scrollTriggerStart = aniScrollPos - lottieAnimationsOffsetTriggerStart;
      let scrollTriggerStop = aniScrollPos + lottieAnimationsOffsetTriggerStop;   
      if(windowScrollVal > scrollTriggerStart && windowScrollVal < scrollTriggerStop) { // check if need to play 
        if (mobile){
          if(lottieAnimationsMobilePlayingState[indexAni] == false){
            lottieAnimationsLottieMobile[indexAni].play();
            lottieAnimationsMobilePlayingState[indexAni] = true;
            //console.log('checkAnimationStartOrStop - play ani: '+ indexAni);
          }
        } else {
          if(lottieAnimationsDesktopPlayingState[indexAni] == false){
            lottieAnimationsLottieDesktop[indexAni].play();
            lottieAnimationsDesktopPlayingState[indexAni] = true;
            //console.log('checkAnimationStartOrStop - play ani: '+ indexAni);
          }
        }
      } else { // check if need to stop
        if (mobile){
          if(lottieAnimationsMobilePlayingState[indexAni] == true){
            lottieAnimationsLottieMobile[indexAni].pause();
            lottieAnimationsMobilePlayingState[indexAni] = false;
            //console.log('checkAnimationStartOrStop - pause ani: '+ indexAni);
          }
        } else {
          if(lottieAnimationsDesktopPlayingState[indexAni] == true){
            lottieAnimationsLottieDesktop[indexAni].pause();
            lottieAnimationsDesktopPlayingState[indexAni] = false;
            //console.log('checkAnimationStartOrStop - pause ani: '+ indexAni);
          }
        }
      }
    }
  }  
}
// --- window resize -----
jQuery(window).resize(function() {
  setWindowTriggerPositions();  
  updateForBreakpoints();
});

// --- window scroll -----
jQuery(window).scroll(function() {    
  var windowScrollVal = jQuery(window).scrollTop();
  if (windowScrollVal >= 10 && windowScrollVal < 50) {
    jQuery("#main-header").addClass("et-fixed-header");
  }
  setAnimationsBasedOnScroll(windowScrollVal);
});