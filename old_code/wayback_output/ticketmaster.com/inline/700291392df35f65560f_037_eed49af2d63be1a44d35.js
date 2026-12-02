var member_name = GetCookie("MNAME");
var check1 = GetCookie("MID");
var member_text = "";
var action_text;
if( member_name ) {
    member_name = member_name.stripScripts().stripTags().escapeHTML();
}

if ( check1 == null || check1.length == 0 ) {
     member_text = "";
     action_text = "Log In";
     member_name = null;
}
else {
     if( member_name != 'null' ) {
         member_text = ", " + member_name;
     }
     action_text = "Log Out";
}

function buildLink( myFlag ) {
     if( myFlag == "log" ) {
         if ( check1 == null || check1.length == 0 ) {
             var theLink = "https://www.ticketmaster.com/member?";
         }
         else {
             var theLink = "https://www.ticketmaster.com/member/logout";
         }
         document.write( "<a href=\"" + theLink + "\" class=\"passive\">");
     }
     else {
          if( check1 != null || check1.length != 0 ) {
               var theLink = "https://www.ticketmaster.com/member/edit_subscriptions?tm_link=tm_alert_header";
          }
          else {
               var theLink = "http://www.ticketmaster.com/ticketalerts/?tm_link=tm_alert_header";
          }
          document.write( "<a href=\"" + theLink + "\" class=\"active\" title=\"Sign Up \/ Log In for TicketAlerts\">");
     }
}