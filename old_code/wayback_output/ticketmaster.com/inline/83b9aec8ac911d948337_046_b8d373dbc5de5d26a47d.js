var is_home = 'homeA_';
if( member_name ) {
    var user_greeting;

    

    if (member_name.length > 16) {
      user_greeting = limit_with_dots( member_name, 18, {truncated: '...', full: '...'} ) + ' Account';
    } else {
        user_greeting = member_name + '&rsquo;s Account';
    }
            user_greeting = member_name ;
    
      jQuery('#account-button span.dd').prepend('<span class="account-name">'+user_greeting+'</span>');
    jQuery('#account-button').mousedown(function(event){
        if(event.which === 1){
            window.location = 'https://www.ticketmaster.com/member?tm_link=tm_' + is_home + 'header_name';
        }
    });

} else {
      jQuery('#account-button span.dd').prepend('<span class="account-name">My Account</span>');
    jQuery('#account-button').mousedown(function(event){
        if(event.which === 1){
            window.location = 'https://www.ticketmaster.com/member?tm_link=tm_' + is_home + 'header_my_account';
        }
    });

}
jQuery(document).ready(function($){
    //Checking status to determine button location
    if (check1 == null || check1.length == 0){
        $('#account-list-options').before('<div class="padded-action bg-gradient"><a href="https://www.ticketmaster.com/member?tm_link=tm_homeA_header_signin" class="button">Sign In</a></div>');
    } else if (check1){
        $('#account-list-options').after('<div class="padded-action bg-gradient"><a href="https://www.ticketmaster.com/member/logout/?tm_link=tm_homeA_header_signout" class="button-secondary">Sign Out</a></div>');
    }
});