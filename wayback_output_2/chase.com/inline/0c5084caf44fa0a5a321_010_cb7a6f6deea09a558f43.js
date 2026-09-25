require(["main"], function (){
      require(["amd/header","amd/signin-btn","amd/header-navigation","amd/language"], function(Header,SignInBtn,HeaderNavigation,Language) {
        Header.init();
        HeaderNavigation.init();
        SignInBtn.init();
        Language.init();
      });
    });