require(['gc/pageModel', 'jquery'], function(pageModel, $){
    var user = pageModel.user;
    var userType = (user) ? user.userStatus : undefined;
    if (userType === 'Identified' || userType === 'AUTHENTICATED') {
      $('.member-pricing-wizard-message').show();
    }
  })