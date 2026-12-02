jQuery(document).ready(function($){

if ($(window).width() < 787) {
   $(".first-bottom ").insertAfter(".first-top");
   $(".third-bottom ").insertAfter(".third-top");
}
else {
   //do nothing
}
});