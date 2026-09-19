jQuery(document).ready(function($) {

  var caretPos = $("#site-nav li:first-child").width() - 15;
     $("#site-nav .top-caret").css("left", caretPos);

     var MenuSiteNavNFB = function(opts)
     {
         var sn = Class.create(MenuSiteNavNFB.prototype);
         sn.options = {
             navContainer  : $('#site-header'),
             menuContainer : opts,
             parentMenu    : $(opts).find('[data-navmenu-parent]'),
             button        : $(opts).find('[data-navmenu-button]'),
             timer         : {subref : {}, ref : {}, num : 400, xnum : 1000},
             timeExtension : { location : true }
         };
         sn.keyPresses = {
             toggleKeyCodes : [39, 27, 37],
             selectKeyCodes : [38, 40]
         };
         var nC = sn.options.navContainer, mC = sn.options.menuContainer, tmr = sn.options.timer;
         /* create the handlers & class */
         sn.eventsSetup = function(){
           
             sn.options.button.bind('click', function(e) {
               e.stopPropagation();
               clearTimeout(tmr.ref);
                $(this).addClass('on').attr('aria-expanded', true);
                ('.dd-list',sn.options.parentMenu).not(':visible').toggle();
                sn.options.parentMenu.find(".dd-list:visible").toggle();
                sn.options.parentMenu.find('ul li:first > a').addClass('on').focus();
                if(!member_name){
                    sn.options.parentMenu.find('.padded-action a').focus();
                }
                sn.options.parentMenu.find('input[type=text]').focus();                
              });
              
              
              sn.options.button.bind('focus', function(e) {
                e.stopPropagation();
                clearTimeout(tmr.ref);
                sn.hideParentMenu();
              });
           
             sn.options.button.bind('focusin mouseenter',function(e) {
                 e.stopPropagation();
                 clearTimeout(tmr.ref);
                 tmr.ref = setTimeout(function(){
                      ('.dd-list',sn.options.parentMenu).not(':visible').toggle()
                      sn.options.parentMenu.find(".dd-list:visible").toggle();
                 }, tmr.num);
             $(mC).bind('mouseleave',function(event){
                     event.stopPropagation();
                     sn.hideParentMenu();
                 }).mouseenter(function(){
                     clearTimeout(tmr.ref);
                 })
             $(nC).find('a,button,input').not($(mC).find('*'))
                 .bind('focusin mouseenter',function(event){
                     sn.hideParentMenu(100);
                 });
                 sn.subMenuPrep();
             })
         };

         /* hide main dropdown & any sub/menus & class */
         sn.hideParentMenu = function(options,e){
             clearTimeout(tmr.ref);
             var options = options || false;
             var uniqueNum = options ? options : (sn.options.timeExtension[$(mC).attr('data-navmenu-control')] ? tmr.xnum : tmr.num);
             tmr.ref = setTimeout(function(){
                 sn.options.button.removeClass('on').attr('aria-expanded', false);
                 if(sn.options.parentMenu.attr("id")=="cat-options"){
                     $("#cat-options .dd-listener>a.on").removeClass("on");
                 }
                 $(mC).find('.dd-list:visible').toggle();
             }, uniqueNum);
         };

         /* bind any sub|child menus & class */
         sn.subMenuPrep = function(){
             subMenus = sn.options.parentMenu.find("ul").eq(0).children() || {};
            // Remove any current event handlers
            $(".dd-listener").find("a,input").unbind('keydown');
            $(subMenus).unbind();

            // Event for escape key
             $(".dd-listener").find("a,input").bind('keydown', function(e){
                if(e.which === 27) {
                  sn.hideParentMenu();
                  $(this).parents(".dd-listener").find(".nav-theme").focus();
                  return false;
                }
              });
             
             $.each(subMenus, function(){
                 // remove focus event. Tabing should not auto open submenu
                 $(this).bind('mouseover',function(event){
                     clearTimeout(tmr.ref);
                     event.stopPropagation();
                     sn.options.button.addClass('on');
                     if($(this).closest(".dd-list").attr("id") == "cat-options") {
                        $(".dd-listener >a.on").removeClass("on");
                        $(this).find(">a").addClass("on");
                     }
                     if(!$.isEmptyObject(tmr.subref)){
                         $.each(tmr.subref, function (idx, val) { 
                             clearTimeout(val); });
                     }
                     var that = this;
                     tmr.subref.one = setTimeout(function(){ 
                         subMenus.find(".dd-list:visible").not($(that).find('div.dd-list')).toggle();
                         $(that).find('.dd-list:hidden').toggle() 
                      }, tmr.num);
                });

                // Keyboard controls
                $(this).bind('keydown', function(event) {
                  var keyCode = event.which;
                  // Open / Close menu
                  if(sn.keyPresses.toggleKeyCodes.indexOf(keyCode) != -1) {
                    event.preventDefault();
                    sn.toggleMenu(event, keyCode);
                  }
                  // Traverse menu
                  if(sn.keyPresses.selectKeyCodes.indexOf(keyCode) != -1) {
                    event.preventDefault();
                    sn.selectMenu($(event.target), keyCode);
                  }
                });
             });
         };
          // Control menu position with up / down arrow keys
          // Also determines if it needs to jump to other sub-cols navs
          sn.selectMenu = function($target, keyCode) {
            var $catListItems = $target.closest('ul').find('>li');
            var $element = $target.parent();
            var $isSubCol;
            $catListItems.find('>a')
              .attr('tabindex', -1)
              .removeClass('on');
            if(keyCode == 38) {
              if(!$element.is(':first-child')) {
                $element = $target.parent().prev();
              } else {
                $isSubCol = $target.closest('.sub-col').prev();
                $element = sn.selectSubMenu($element, $isSubCol);
                $element = $element.last();
              }
            }
            if(keyCode == 40) {
              if(!$element.is(':last-child')) {
                $element = $target.parent().next();
              } else {
                $isSubCol = $target.closest('.sub-col').next();
                $element = sn.selectSubMenu($element, $isSubCol);
                $element = $element.first();
              }
            }
            $element.find('>a')
              .attr('tabindex', 0)
              .addClass('on')
              .focus();
          }
          // Jump into next sub-col nav if available
          sn.selectSubMenu = function($element, $subCol) {
            if($subCol.find('ul').length) {
              $element = $subCol.find('ul li');  
            }
            return $element;
          }
          // Open / Close based on right / left arrow keys
          sn.toggleMenu = function(event, keyCode){
            var $element = $(event.target).parent();
            var $listItem = $(event.currentTarget);
            var $sublist = $element.find('.dd-list');
            if(keyCode == 39) {
              $sublist.attr({'aria-expanded': true}).show();
              $element.find('ul[role="menu"]:first li:first a').focus();
            }
            if(keyCode == 27 || keyCode == 37) {
              $(event.currentTarget).find('.dd-list').attr({'aria-expanded': false}).hide();
              $(event.target).removeClass('on');
              $listItem.find('a:first-child').focus();  
            }
          } 

         sn.init = function(){
             $.extend(sn.options, opts);
             sn.eventsSetup();
         };

         sn.init();
         return sn;
     };

     var activateMenusDisplay = $(document).find("[data-navmenu-control]").toArray().map(MenuSiteNavNFB);
})