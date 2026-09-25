require(["main"], function (){
      require(["amd/carousel","amd/header","amd/signin-btn","amd/language"], function (Carousel,Header,SignInBtn,Language) {
        var desktopHtmlID = "#carouselDesktop",
                wrapperClass = "div.carousel-version-b-wrapper";
        Header.init();
        SignInBtn.init();
        Language.init();
        isMobile = window.matchMedia("only screen and (max-width: 767px)").matches;
        if(isMobile && $(desktopHtmlID).length > 0) {
          Carousel.desktopInit(wrapperClass, desktopHtmlID);
          Carousel.init();
        }
      });
    });