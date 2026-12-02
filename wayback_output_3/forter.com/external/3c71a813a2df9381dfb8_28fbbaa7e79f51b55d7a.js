jQuery(document).ready(function ($) {

  $(".nav-primary__sub-trigger").on({
    mouseenter: function () {
      //stuff to do on mouse enter
      // $('.nav-primary__sub').toggleClass('active');
      $('.nav-primary__sub').removeClass('nav-primary__sub-trigger');
      $(this).next('.nav-primary__sub').addClass('nav-primary__sub-trigger');
    }
  });


  $(".nav-primary__sub").on({
    mouseleave: function () {
      //stuff to do on mouse leave
      // $('.nav-primary__sub').toggleClass('active');
      $(this).closest('.nav-primary__sub').removeClass('nav-primary__sub-trigger');


    }
  });


  $(".nav__nav").on({
    mouseleave: function () {
      //stuff to do on mouse leave
      // $('.nav-primary__sub').toggleClass('active');
      $('.nav-primary__sub').removeClass('nav-primary__sub-trigger');
    }
  });


  function showNotice() {
    var notice = $('.forter-notice');
    notice.slideDown(300);
  }


  function cookieInit() {
    var ourCookie = Cookies.get('ourCookie');
    if (ourCookie) {
      return false;
    } else {
      setTimeout(showNotice, 2800);
    }
  }


  cookieInit();


  function hideNotice() {
    var notice = $('.forter-notice');

    $('.close-notice a').on('click', function (e) {

      e.preventDefault();
      console.log('clicked');
      notice.slideUp(300);
      $('.cookie-notice').fadeOut(300);
      Cookies.set('ourCookie', 'yes', {path: '/'});
      return false;
    });
  }

  hideNotice();


  $('.nav-burger').on('click', function () {
    $('.nav').toggleClass('is-open');
  });


  function tabs_control() {
    var tab__link = $('.tabbed-nav__list__item a');

    tab__link.on('click', function (e) {
      tab__link.removeClass('is-active');
      $(this).addClass('is-active');

      var tab__link__id = $(this).parent('.tabbed-nav__list__item').data("id");
      $('.tabbed-section__body__item').removeClass('active');
      $('.tabbed-section__body__item[data-id="' + tab__link__id + '"]').addClass('active');
    });

  }

  tabs_control();


  $('.tabbed-nav__select').on('click', function (e) {
    console.log('clicked');
    $(this).next('.tabbed-nav').slideToggle();
  });

  $('.tabbed-nav__list__item a').on('click', function (e) {
    e.preventDefault();
    $("html, body").animate({scrollTop: $('.tabbed-section__body').offset().top - 40}, 400);

  });


  (function ($) {

    "use strict";

    var $loader = $('<div />', {
      'class': 'search-filter-scroll-loading'
    });

    //detects the start of an ajax request being made
    $(document).on("sf:ajaxstart", ".searchandfilter", function (e, event_data) {

      if (event_data.type == "load_more") {
        //show your loader
        $('.grid').after($loader)
      }

    });

    //detects when the ajax request has finished and the content has been updated
    $(document).on("sf:ajaxfinish", ".searchandfilter", function (e, event_data) {
      //hide your loader
      $loader.remove();
    });

  }(jQuery));
  /*** CAREERS */
  // $(".open-pos-a").click(function(e) {
  //     e.preventDefault();
  //     $("html, body").animate({ scrollTop: $('#open-positions').offset().top - 40 }, 500);
  //
  // });
});
