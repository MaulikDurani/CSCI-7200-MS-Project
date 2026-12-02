$(document).ready(function() {
  //Template :: Enable javascript

  $('html').removeClass('no-js');

  //Template :: Country selector

  $('#countriesToggle').on('click', function() {
    if ($('#countriesList').hasClass("open")) {
      $('#countriesList').stop(true, true).animate({
        'height': 0
      }, 700, 'easeOutExpo');

      $("#mainHeaderContent").stop(true, true).animate({
        'height': $("#mainHeaderContent").data['h']
      }, 600, 'easeOutExpo', function() {
        $('#countriesList').removeClass("open").css("border", "none");
      });
    } else {
      $(".outOverflow").show();
      $("#mainHeaderContent").data['h'] = $("#mainHeaderContent").height();

      $("#mainHeaderContent").stop(true, true).animate({
        'height': $("#mainHeaderContent").height() + $('#countriesList .outsideDecoration').height()
      }, 700, 'easeOutExpo');

      $('#countriesList').stop(true, true).animate({
        'height': $('#countriesList .outsideDecoration').height()
      }, 600, 'easeOutExpo');

      $('#countriesList').addClass("open");
    }
  });

  $('#countriesClose').on('click', function() {
    $('#countriesToggle').trigger('click');
    return false;
  });

  // if(window.Touch) {
  if ('ontouchstart' in window) {
    $('.dropdownInnerItem').click(function(event) {
      event.stopPropagation();
    });
    // $('body').hammer().on("tap", function(event) {
    //     closeMegamenu();
    // });
  }

  //Template :: Main navigation dynamic resizing

  $(".mainHeaderTopNavContainer").css("visibility", "visible");

  //Template :: Remove link attr from megamenu
  //    $(".navItemMegaMenu a").attr("href", "#");

  $(".navItemMegaMenu").children('a').on('click', function(e) {
    e.preventDefault();
  });

  //Template :: Search input

  $("#mainTopSearch").find('[placeholder]').focus(function() {
    var input = $(this);

    if (input.val() == input.attr('placeholder')) {
      input.val('');
      input.removeClass('placeholder');
    }
  }).blur(function() {
    var input = $(this);

    if (input.val() == '' || input.val() == input.attr('placeholder')) {
      input.addClass('placeholder');
      input.val(input.attr('placeholder'));
    }
  }).blur().parents('form').submit(function() {
    $(this).find('[placeholder]').each(function() {
      var input = $(this);

      if (input.val() == input.attr('placeholder')) {
        input.val('');
      }
    })
  });

  //tabs
  //check url

  var url = window.location.href;
  if (url.match("^.*tab.*$")) {

    //get tab value

    var tabIndex = getQueryVariable("tab")[getQueryVariable("tab").length - 1];

    //check tab value is not greater than tabs count

    if (tabIndex > 0 && tabIndex < $('.tabs').find('li').size() + 1) {
      $('.tabs').find('li').removeClass('active').eq(tabIndex - 1).addClass('active');
      $('.tabsContent').children('li').hide().eq(tabIndex - 1).slideDown('fast');
    } else {
      try {
        console.log('Tab number greater than tabs');

      } catch (e) {}
    }
  }
  $('.tabs').on('click', 'li', function(e) {

    if (!$(this).hasClass('active')) {
      $(this).siblings().removeClass('active');
      $(this).addClass('active');
      $('.tabsContent').children('li').hide().eq($(this).index()).fadeIn('fast');
    }

    e.preventDefault();
  });

});

function closeMegamenu() {
  $(".mainHeaderTopNavContainer > ul > li.activeItem").removeClass("activeItem");

  $('.dropdownInnerItem').stop().animate({
    'height': 0,
    'opacity': '0'
  }, 300, 'easeOutExpo');
}

function getQueryVariable(variable) {
  var query = window.location.search.substring(1);
  if (!query) {
    var hash = window.location.hash;
    query = hash.slice(hash.indexOf('?') + 1);
    return query;
  }

  var vars = query.split("&");
  for (var i = 0; i < vars.length; i++) {
    var pair = vars[i].split("=");
    if (pair[0] == variable) {
      return pair[1];
    }
  }
  return (false);
}