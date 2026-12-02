/*
If you are using a child theme and you have added custom scripts into this file, move this file to child theme root folder and continue your modifications there!
*/
var ssss;

(function ($) {

    "use strict";


    var debug = true;

    //* ===========================
//    INITIALIZE
// ===========================*/
    var current_clicked_button_title = '',
        isFloat = false;

    $(document).ready(function() {
        //$.html5support();
        //parallax.init();
        topMenu.init('header');
        portfolioPermalinks.init();
        imageReveal.init($('.imageReveal .handle_wrapper'), $('.imageReveal .after'),jQuery('.imageReveal'));
        //scroller.init(1);
        form.inputs('.input_material');
        //form.selectbox('.chosen-select');
        //form.sliderInput('.annual .slider1 .sliderInput', {'value': 100});
        //form.sliderInput('.annual .slider2 .sliderInput', {'value': 151});
        //form.sliderInput('.annual .slider3 .sliderInput', {'value': 100});
        //form.knobHalfCirc('.sliderHalfCirc');
        //form.toggleCheckbox('.toggleCheckbox');
        //form.spinnerInput('.roi-step1 .row.reviews .spinnerInput', {'min': 0, 'max': 100, 'step': 1, 'start': 15}, 'reviews');
        //form.spinnerInput('.roi-step1 .row.rate .spinnerInput', {'min': 50, 'max': 100, 'step': 0.05, 'start': 90}, 'rate');
        contactForm.init('form[name=contact]', 'regular');
        contactForm.init('form[name=modal-contact]', 'modal');
        forterTable.init('.forter-table-switch');
        //roiForm.init();
        popups.init();
        setTimeout(function(){

            jQuery('[data-hash="add-video-button"]').append(
                '<a class="litebox playhover" href="https://youtu.be/Vs7mTK_2rr8">' +
                '<img class="emptyplay aligncenter" src="/wp-content/uploads/big-play.svg" alt="" />' +
                '<img class="aligncenter fullplay" src="/wp-content/uploads/big_play_full.svg" alt="" /></a>');

            if(jQuery(".litebox").length > 0) jQuery(".litebox").liteBox()},5000);

        var inView = false;

        function isScrolledIntoView(elem)
        {
            var docViewTop = $(window).scrollTop();
            var docViewBottom = docViewTop + $(window).height();

            var elemTop = $(elem).offset().top;
            var elemBottom = elemTop + $(elem).height();

            return ((elemTop <= docViewBottom) && (elemBottom >= docViewTop));
        }

        $(window).scroll(function() {
            if($('#piechart_roi').length > 0){
                if (isScrolledIntoView('#piechart_roi')) {
                    if (inView) { return; }
                    inView = true;
                    charts.init();

                } else {
                    inView = false;
                }
            }
        });


        $('.mk-button.contact_button').click(function(e) {
            e.preventDefault();
            popups.show('contact');

            var web_origin = window.location.origin;
            var linked_to = web_origin + $(this).attr('href');

            if ( $(this).hasClass('float_button') )
                isFloat = true;
            else {
                isFloat = false;
                current_clicked_button_title = $(this).find('span').html();
            }

            if ( ! $('.modal-contact-form .box').find('.hidden_linked_to').length > 0 )
                $('.modal-contact-form .box').append('<input class="hidden_linked_to" type="text" hidden value="'+linked_to+'">');
            else
                $('.modal-contact-form .box').find('.hidden_linked_to').val(linked_to);

        });

        /*$('.mk-button.flat-button.large.rounded.contact_button').click(function(e){
            e.preventDefault();
            popups.show('call');
        });*/

        $('.menu-item-link').click(function(e) {

            if ( $(this).attr('href') != '#contact' )
                return;

            e.preventDefault();

            var linked_to = window.location.origin + '/learnmore/';
            isFloat = false;
            current_clicked_button_title = $(this).html();

            if ( ! $('.modal-contact-form .box').find('.hidden_linked_to').length > 0 )
                $('.modal-contact-form .box').append('<input class="hidden_linked_to" type="text" hidden value="'+linked_to+'">');
            else
                $('.modal-contact-form .box').find('.hidden_linked_to').val(linked_to);
        });

        var float_div = $('.jump_popup_wrapper');

        if ( float_div.length > 0 )
            floatDiv.init( float_div );

    });

var floatDiv = {

    float_div: '',

    init: function( float_div ) {
        this.float_div = float_div;
        this.openDiv();

        $(document).on( 'click', '.jump_popup_wrapper .close_float_div', function() { floatDiv.closeDiv(); });
    },

    openDiv: function() {
        var _that = this;
        setTimeout(function() {
            _that.float_div.addClass('opened');
        }, 60000);
    },

    closeDiv: function() {
        this.float_div.removeClass('opened');
    }
};

var charts = function(){
    return {
        init: function(){
                var pieData = [{
                    value: 51,
                    color: "#82c234",
                },

                    {
                        value: 33,
                        color: "#007cbf",

                    },

                    {
                        value: 13,
                        color: "#eea018"
                    },

                    {
                        value: 3,
                        color: "#354245"
                    },
                ];

                var options = {
                    segmentShowStroke: false,
                    percentageInnerCutout: 90,
                    responsive: false,
                    tooltipTemplate: "",
                    text:"50%",
                }

                var chart_elem = document.getElementById("piechart_roi");
            if(typeof(chart_elem) !== undefined && chart_elem != null)
                var myPie = new Chart(chart_elem.getContext("2d")).Doughnut(pieData, options);
        }
    }
}();
var forterTable = function(){
    return {
       init: function(elem){
           var $circule = $('.graph_circule');
           $circule.click(function(){
              $(elem).removeClass('active');
              $circule.removeClass('active');
              if($(this).hasClass('dynamic')){
                  //show dynamic
                  $(this).addClass('active');
                  //show tab
                  $(elem + '.dynamic').addClass('active');
              }
              if($(this).hasClass('static')){
                  //show static
                  $(this).addClass('active');
                  //show tab
                  $(elem + '.static').addClass('active');
              }
              if($(this).hasClass('outsourced')){
                  //show outsourced
                  $(this).addClass('active');
                  //show tab
                  $(elem + '.outsourced').addClass('active');
              }
           });
       }
    }
}();


//* ================================================
//    SCROLLER
// ================================================*/
    var scroller = function (autoDraggerHeight) {
        return {
            init: function(elm){
                $(elm).mCustomScrollbar({
                    autoDraggerLength: autoDraggerHeight,
                    mouseWheel:{ scrollAmount: 150 }
                });
            },
        }
    }();

//* ================================================
//    form (selectbox, checkbox, radio and more..)
// ================================================*/
    var form = function () {
        return {
            inputs: function(elm){
                $(elm).each(function(){
                    var $label = $(this).data('label');
                    var $value = $(this).val();
                    var $inputHtml = $(this).parent().html();

                    if ( $(this).data('required') )
                        $label += '<i class="req">*</i>';

                    if($value != '')
                        $(this).parent().html('<div class="con_input_material withval"><label>'+$label+'</label>'+$inputHtml+'</div>');
                    else
                        $(this).parent().html('<div class="con_input_material"><label>'+$label+'</label>'+$inputHtml+'</div>');

                    $(this).remove();
                });

                $('.con_input_material input').focus(function(){
                    $(this).parent().addClass('active');
                });
                $('.con_input_material input').blur(function(){
                    if($(this).val()=='')
                        $(this).parent().removeClass('active withval');
                    else
                        $(this).parent().removeClass('active').addClass('withval');
                });
            },
            selectbox: function(elm){
                $(elm).chosen({disable_search_threshold:10, allow_single_deselect:true, width: '100%'});
            },
            checkbox: function(elm){
                if ($(elm).length > 0) {
                    $(elm).each(function () {
                        $(this).prettyCheckable();
                    });
                }
            },
            sliderInput: function(elm, options){
                ssss = $(elm).sliders({
                    input:$('.sliderInput-value'),
                    value: options['value'],
                });
            },
            knobHalfCirc: function(elm){
                if($(window).width() > 480)
                    var widthCircle = '250';
                else
                    var widthCircle = '220';

                $(elm).knob({
                    'skin': 'tron',
                    'lineCap': 'round',
                    'bgColor': '#133e55',
                    'thickness': '.07',
                    'width': widthCircle,
                    'height': '100',
                    'angleArc': '150',
                    'angleOffset': '-74',
                    'fgColor': '#82c234',
                    'dynamicDraw': true,
                    'displayInput': false,
                    'release' : function (v) {
                        this.i.parent().parent().find('.percents .num').text(parseFloat(Math.round(v * 100) / 100).toFixed(2));
                        uc['chargebacks'] = true;
                    },
                    'change' : function (v) {
                        if(v>1)
                            $(elm).trigger('configure',{"fgColor":"#f65454"});
                        else
                            $(elm).trigger('configure',{"fgColor":"#82c234"});

                        this.i.parent().parent().find('.percents .num').text(parseFloat(Math.round(v * 100) / 100).toFixed(2));
                        uc['chargebacks'] = true;
                    },
                });
            },
            toggleCheckbox: function(elm){
                $(elm).toggles({checkbox:$('.toggle-value'), text:{on:'',off:''}, on: true});
            },
            spinnerInput: function(elm, options, uckey){
                $(elm).spinner({
                    min: options['min'],
                    max: options['max'],
                    step: options['step'],
                    start: options['start'],
                    create: function( event, ui ) {
                        $($(this).data('text-elm')).text(parseFloat(Math.round($(this).val() * 100) / 100).toFixed(2));
                    },
                    spin: function( event, ui ) {
                        $($(this).data('text-elm')).text(parseFloat(Math.round(ui.value * 100) / 100).toFixed(2));
                        uc[uckey] = true;
                    },
                });
            }
        }
    }();

//* ================================================
//    PORTFOLIO PERMALINKS
// ================================================*/
    var portfolioPermalinks = function () {
        return {
            init : function (){

            }
        }
    }();

//* ================
//* ================================================
//    IMAGE REVEAL
// ================================================*/

// t: current time, b: begInnIng value, c: change In value, d: duration
    jQuery.easing['jswing'] = jQuery.easing['swing'];

    jQuery.extend( jQuery.easing, {
        elastic: function (x, t, b, c, d) {
            var s=1.70158;var p=0;var a=c;
            if (t==0) return b;  if ((t/=d)==1) return b+c;  if (!p) p=d*.3;
            if (a < Math.abs(c)) { a=c; var s=p/4; }
            else var s = p/(2*Math.PI) * Math.asin (c/a);
            return a*Math.pow(2,-10*t) * Math.sin( (t*d-s)*(2*Math.PI)/p ) + c + b;
        },
    });

    //init touch events - mimic mouse actions

    function touchHandler(event) {
        var touch = event.changedTouches[0];

        var simulatedEvent = document.createEvent("MouseEvent");
        simulatedEvent.initMouseEvent({
                touchstart: "mousedown",
                touchmove: "mousemove",
                touchend: "mouseup"
            }[event.type], true, true, window, 1,
            touch.screenX, touch.screenY,
            touch.clientX, touch.clientY, false,
            false, false, false, 0, null);

        touch.target.dispatchEvent(simulatedEvent);
        event.preventDefault();
    }

    function initTouchEvents(elem) {
        $(elem)[0].addEventListener("touchstart", touchHandler, true);
        $(elem)[0].addEventListener("touchmove", touchHandler, true);
        $(elem)[0].addEventListener("touchend", touchHandler, true);
        $(elem)[0].addEventListener("touchcancel", touchHandler, true);
    }

    var imageReveal = function () {
        return {
            isElementOutViewport : function (element) {
                if (typeof jQuery === "function" && element instanceof jQuery) {
                    element = element[0];
                }
                var elementBounds = element.getBoundingClientRect();
                return (
                elementBounds.top >= 0 &&
                elementBounds.left >= 0 &&
                elementBounds.bottom <= $(window).height() &&
                elementBounds.right <= $(window).width()
                );
            },

            //draggable funtionality - credits to http://css-tricks.com/snippets/jquery/draggable-without-jquery-ui/
            init : function (dragElement, resizeElement, container) {
                if($(dragElement).length>0){
                    initTouchEvents(dragElement);
                    if(container.length>0){
                        //for responsive
                        setTimeout(function(){resizeElement.find('img').css('max-width',container.find('.before').width()+"px")},300);
                        $(window).resize(function(){
                            resizeElement.find('img').css('max-width',container.find('.before').width()+"px");
                        })
                        dragElement.on("mousedown vmousedown", function(e) {
                            dragElement.addClass('draggable');
                            resizeElement.addClass('resizable');

                            var dragWidth = dragElement.outerWidth(),
                                xPosition = dragElement.offset().left + dragWidth - e.pageX,
                                containerOffset = container.offset().left,
                                containerWidth = container.outerWidth(),
                                minLeft = containerOffset - 10,
                                maxLeft = containerOffset + containerWidth - dragWidth + 40;

                            dragElement.parents().on("mousemove vmousemove", function(e) {
                                var leftValue = e.pageX + xPosition - dragWidth;

                                //constrain the draggable element to move inside its container
                                if(leftValue < minLeft ) {
                                    leftValue = minLeft;
                                } else if ( leftValue > maxLeft) {
                                    leftValue = maxLeft;
                                }

                                var widthValue = (leftValue + dragWidth/2 - containerOffset)*100/containerWidth+'%';

                                $('.draggable').css('left', widthValue).on("mouseup vmouseup", function() {
                                    $(this).removeClass('draggable');
                                    resizeElement.removeClass('resizable');
                                });

                                $('.resizable').css('width', widthValue);

                                //function to upadate images label visibility here
                                // ...

                            }).on("mouseup vmouseup", function(e){
                                dragElement.removeClass('draggable');
                                resizeElement.removeClass('resizable');
                            });
                            e.preventDefault();
                        }).on("mouseup vmouseup", function(e) {
                            dragElement.removeClass('draggable');
                            resizeElement.removeClass('resizable');
                        });

                        var timer=false;


                        jQuery(window).bind('load resize scroll',function() {

                            if(imageReveal.isElementOutViewport(container) && !container.hasClass('hasBeenAnimated')){
                                container.addClass('hasBeenAnimated');
                                //remove events for animation
                                var destWidth = resizeElement.width();
                                var destleft = dragElement.position().left;
                                resizeElement.width(50);
                                dragElement.css('left','50px');
                                if (timer) clearTimeout(timer);

                                timer = setTimeout(function(){

                                    //animate "after" image
                                    resizeElement.stop().animate({width: container.width()/2+container.width()/6+'px'},900,function() {
                                        jQuery(this).animate({width: (container.width()/2)+'px'},1500,function() {
                                            jQuery(this).addClass('motion');
                                        });
                                    });
                                    //animate handle
                                    dragElement.stop().animate({left: container.width()/2+container.width()/6+'px'},900,function() {
                                        jQuery(this).animate({left: (container.width()/2)+'px'},1500,function() {
                                            jQuery(this).addClass('motion');
                                        });
                                    });


                                }, 200);
                            }

                            /*if(!imageReveal.isElementOutViewport(dragElement)){
                             setTimeout(function(){container.removeClass('hasBeenAnimated')},1500);
                             }*/

                        });
                    }

                }

            }
        }
    }();

//* ================================================
//    CONTACT FORM (CHECK AND SUCCESS)
// ================================================*/
    var contactForm = function () {
        return {
            init: function(elm, type){
                $(elm + ' .openmore').bind('focus', function(){
                    if($(window).width() <= 768)
                        return false;

                    //$(this).closest('form').find('.step2').slideDown();
                });
                $(elm + ' .openmore').bind('blur', function(){
                    if($(window).width() <= 768)
                        return false;

                    //if($(this).val()=='')
                    //    $(this).closest('form').find('.step2').slideUp();
                });

                /*
                 $(elm).find('.btn-green').click(function() {
                 $(elm).submit();
                 });*/
                $(elm).submit(function(e){
                    var $boxForm = $(this).closest('.box-form'),
                        $boxSuccess = $(this).closest('.box-form').next('.box-success'),
                        $spanErrors = $('span.errors', this),
                    // fields
                        $email = $('input[name=email]', this),
                        $name = $('input[name=name]', this),
                        $last_name = $('input[name=last_name]', this),
                        $company = $('input[name=company]', this),
                        $linkedTo = $('.hidden_linked_to').val(),
                        web_origin = window.location.origin;

                    // Remove all errors
                    $('.con_input_material', this).removeClass('error');
                    $spanErrors.text('');


                    // Check data
                    var emailRegex = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;
                    if($email.val() == '' || !emailRegex.test($email.val()))
                    {
                        $email.parent().addClass('error');
                        $spanErrors.text('This is an invalid email, please enter again');
                        return false;
                    }
                    else if($name.val() == '' && $company.val() == '')
                    {
                        $name.parent().addClass('error');
                        $company.parent().addClass('error');
                        $spanErrors.text('Please fill in your name and your company');
                        return false;
                    }
                    else if($name.val() == '')
                    {
                        $name.parent().addClass('error');
                        $spanErrors.text('Please fill in your name');
                        return false;
                    }
                    else if($company.val() == '')
                    {
                        $company.parent().addClass('error');
                        $spanErrors.text('Please fill in your company');
                        return false;
                    }
                    else if($last_name.val() == '') {
                        $last_name.parent().addClass('error');
                        $spanErrors.text('Please fill in your last name');
                        return false;
                    }


                    // Success (no errors)
                    // Send data to saleforce
                    // Set vars
                    var formname = $(elm).attr("id");
                    console.log("id");
                    var data2 = {};
                    data2['oid'] = '00Db0000000coUi';
                    data2['Website__c'] = 'www.forter.com - '+formname;

                    if ( isFloat )
                        data2['formName__c'] = 'www.forter.com - '+formname+'. Floating div';
                    else
                        data2['formName__c'] = 'www.forter.com - '+formname+'. Button: '+current_clicked_button_title;

                    data2['first_name'] = $name.val();
                    data2['last_name'] = $last_name.val();
                    data2['company'] = $company.val();
                    data2['title'] = $('input[name=jobtitle]', this).val();
                    data2['form_type'] = $('input[name=form_type]', this).val();
                    data2['email'] = $email.val();
                    data2['phone'] = $('input[name=phone]', this).val();
                    data2['jobtitle'] = $('input[name=jobtitle]', this).val();
                    data2['website'] = $('input[name=website]', this).val();

                    // Send ajax
                    $.ajax({
                        type : 'POST',
                        data: data2,
                        contentType: "application/x-www-form-urlencoded;",
                        crossDomain: true,
                        url : '//www.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8',
                        dataType : 'json',
                        success : function(data) {
                           if(debug) console.log(data2);
                        },
                        error : function() {
                            if(debug) console.log(data2);
                        }
                    });

                    // show success box
                    if(type == 'modal')
                    {
                        var modal_name = $('input[name=form_type]', this).val();
                        //popups.show(modal_name+'-success');

                        if ( $linkedTo != web_origin )
                            window.location.href = $linkedTo;
                        else
                            popups.show(modal_name+'-success');
                    }
                    else {
                        $boxForm.fadeOut(function(){
                            $boxSuccess.fadeIn();
                        });
                    }
                });
            },
        }
    }();


//* ===========================
//      top menu function
// ===========================*/
    var topMenu = function () {
        return {
            //initialize the menu
            init: function (elem) {
                var $thisLi = {};
                var $elem = $(elem);
                // window events (load & resize)
                $(window).load(function () {
                    topMenu.menu($elem);
                });
                $(window).resize(function () {
                    setTimeout(function () {
                        topMenu.menu($elem)
                    }, 200);
                });

                // sub menu events
                $('header .menu > .menu-item-has-children > a').hover(function(){
                    if($(window).width() <= 768)
                        return false;
                    $thisLi = $(this).parent();
                    if(!$thisLi.hasClass('active'))
                    {
                        $thisLi.find('ul').hide();
                        $thisLi.addClass('active');
                        $thisLi.find('ul').slideDown();
                    }
                });

                $('.menu .menu-item-has-children', elem).mouseleave(function(e){
                    if(debug) console.log(e.currentTarget)
                    if($(e.currentTarget).not('.menu-item-has-children'))
                        $('.menu .menu-item-has-children.active').not(".noclose").removeClass('active').find('ul').slideUp();
                });

                // mobile menu
                var menuMobileWork = false;

                $('.btn-mobile-menu').bind('click', function(){
                    if(menuMobileWork)
                        return false;

                    menuMobileWork = true;

                    if($elem.find('.menu').hasClass('activeMobile'))
                    {
                        $elem.find('.menu').removeClass('activeMobile');

                        $elem.find('.menu').animate({'left': '-185px'}, 500, function(){
                            $('.menu-overlay').fadeOut(function(){
                                menuMobileWork = false;
                                if($elem.hasClass('mobile'))
                                    $elem.removeClass('sticky mobile');
                            });
                        });
                    }
                    else
                    {
                        $elem.find('.menu').addClass('activeMobile');

                        if($('body').scrollTop() == 0)
                            $elem.addClass('sticky mobile');

                        $('.menu-overlay').fadeIn(function(){
                            $elem.find('.menu').animate({'left': '0px'}, 500, function(){menuMobileWork = false;});
                        });
                    }
                });
                $('html, body, .menu-overlay').click(function() {
                    if(menuMobileWork)
                        return true;

                    menuMobileWork = true;

                    if($elem.find('.menu').hasClass('activeMobile'))
                    {
                        $elem.find('.menu').removeClass('activeMobile');

                        $elem.find('.menu').animate({'left': '-185px'}, 500, function(){
                            $('.menu-overlay').fadeOut(function(){
                                menuMobileWork = false;
                                if($elem.hasClass('mobile'))
                                    $elem.removeClass('sticky mobile');
                            });
                        });
                    }
                });
                $('.btn-mobile-menu, '+elem+' .menu').click(function(event){
                    menuMobileWork = false;
                    event.stopPropagation();
                });

            },
            menu: function (elem) {
                var $elem = $(elem);

                $(window).scroll(function(){
                    if($(window).scrollTop() > 0)
                        $elem.addClass('sticky');
                    else if(!$('header').hasClass('mobile'))
                        $elem.removeClass('sticky');
                });
                $('body').bind('touchmove', function(e) {
                    $elem.addClass('sticky');
                });

                if($(window).scrollTop() > 0)
                    $elem.addClass('sticky');
            },
        }
    }();


//* ===========================
//    POPUPS
// ===========================*/
    var popupWorking = false;
    var popups = function () {
        return {
            init: function(){

                // open from url hashtag (in load page)
                var hashtag = window.location.hash.substr(1);
                if(hashtag != '')
                    popups.show(hashtag);

                // click open link
                $('.modal-open').click(function(e){
                    e.preventDefault();
                    if($(this).attr("href"))
                        var modalName = $(this).attr('href').replace("#", "");
                    else
                        var modalName = $(this).find('a').attr('href').replace("#", "");
                    console.log(modalName)
                    popups.show(modalName);
                });

                // click on button close
                $('.modal-close').click(function(){
                    var modalName = $(this).closest('.modal').data('modal-name');
                    popups.hide(modalName);
                });

                // click on overlay
                $('.modal-overlay').click(function() {
                    var modalName = $('.modal-overlay .modal.active').data('modal-name');
                    popups.hide(modalName);
                });
                $('.modal-overlay .box, .modal-overlay .title, .modal-overlay .out-box-text').click(function(event){
                    event.stopPropagation();
                });
            },

            show: function(modalName){
                var elmOverlay = $('.modal-overlay'),
                    elmModal = $('.modal-overlay .modal[data-modal-name=' + modalName+']'),
                    elmActiveModal = $('.modal-overlay .modal.active');

                if(elmModal.length <= 0)
                    return false;
                if(popupWorking)
                    return false;

                // Is replace modal
                if(elmActiveModal.length > 0)
                {
                    popupWorking = true;

                    elmActiveModal.animate({opacity: 0}, 600, function() {
                        elmActiveModal.css('display', 'none');
                        elmActiveModal.removeClass('active');
                        // show modal
                        elmModal.css('display', 'table-cell');
                        elmModal.animate({opacity: 1}, 700, function() {
                            elmModal.addClass('active');
                            popupWorking = false;
                        });
                    });
                }
                // Is new modal
                else
                {
                    popupWorking = true;

                    // set real display
                    elmOverlay.css('display', 'table');
                    elmModal.css('display', 'table-cell');

                    // start animate show
                    elmOverlay.animate({opacity: 1}, 700, function() {
                        elmModal.animate({opacity: 1}, 700, function() {
                            elmModal.addClass('active');
                            popupWorking = false;
                        });
                    });
                }
            },

            hide: function(modalName){
                var elmOverlay = $('.modal-overlay'),
                    elmModal = $('.modal-overlay .modal[data-modal-name=' + modalName+']');

                if(elmModal.length <= 0)
                    return false;
                if(popupWorking)
                    return false;

                popupWorking = true;

                // start animate hide
                elmModal.animate({opacity: 0}, 600, function() {
                    elmModal.css('display', 'none');
                    elmOverlay.animate({opacity: 0}, 600, function() {
                        elmOverlay.css('display', 'none');
                        elmModal.removeClass('active');
                        popupWorking = false;
                    });
                });

                // update location hash tag
                var updateHashtag = window.location.hash.substr(1);
                if($('.modal-overlay .modal[data-modal-name=' + updateHashtag+']').length > 0)
                    window.location.hash = 'main';
            },

        }
    }();


//* ===========================
//    ADD COMMAS TO NUMBER
// ===========================*/
    function addNumCommas(nStr)
    {
        nStr += '';
        var x = nStr.split('.');
        var x1 = x[0];
        var x2 = x.length > 1 ? '.' + x[1] : '';
        var rgx = /(\d+)(\d{3})/;
        while (rgx.test(x1)) {
            x1 = x1.replace(rgx, '$1' + ',' + '$2');
        }
        return x1 + x2;
    }






})(jQuery);


