function createCookie(e,t,n){if(n){var r=new Date;r.setTime(r.getTime()+24*n*60*60*1e3);var i="; expires="+r.toGMTString()}else var i="";document.cookie=e+"="+t+i+"; path=/"}function readCookie(e){for(var t=e+"=",n=document.cookie.split(";"),r=0;r<n.length;r++){for(var i=n[r];" "==i.charAt(0);)i=i.substring(1,i.length);if(0==i.indexOf(t))return i.substring(t.length,i.length)}return null}
var html="<div class=\"sections\"><div class=\"header-notice\"><div class=\"container\"><p>Getting Windows 10?  <a href=\"/windows-10-total-security\">Download</a> this FREE update, to stay protected! <a class=\"btn btn-notice-close\" title=\"Close\" href=\"#\">X</a></div></div></div>";


$(function(){

$("#mainHeaderTopNav").after(html);
    var headerNoticeOpenCookie = readCookie('headerNotice');
    if (!headerNoticeOpenCookie) {
         $('.header-notice').show();
    }
    $('.btn-notice-close').on('click', function(e) {
      e.preventDefault();
      $('.header-notice').slideUp(function() {
        createCookie('headerNotice', 'headerNoticeClosed', 7)
      });
    });


});