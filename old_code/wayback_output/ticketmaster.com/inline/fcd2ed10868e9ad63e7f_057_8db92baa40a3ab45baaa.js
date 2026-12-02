var onsaleTabs = (function($){
                var $currentTab = $('#js-onsale-tab').find("li").first(),
                    $tabList = $('#js-onsale-tab'),
                    $wrapper = $('#onSaleWrap');
            
                var tabs = {
                    showTab: function($tab){                       
                        if($currentTab[0] == $tab[0]){
                            return false;
                        }
                        $currentTab.attr('aria-selected', false)
                                   .removeClass($currentTab.attr("data-activeClass"))
                                   .addClass($currentTab.attr("data-disabledClass"))
                                   .attr("tabindex", "-1");

                        $tab.attr('aria-selected', true)
                            .removeClass($tab.attr("data-disabledClass"))
                            .addClass($tab.attr("data-activeClass"))
                            .attr('tabindex', '0');
                        
                        $("#"+ $tab.attr("aria-controls")).attr('aria-hidden', false)
                                                          .show(); 

                        $("#"+ $currentTab.attr("aria-controls")).hide()
                                                                 .attr('aria-hidden', true);

                        $currentTab = $tab;
                        $currentTab.focus();
                        omniTracking.navigation_link('tm_homeA_'+ $tab.attr("data-omn"));
                    },
                    showNext: function(){
                            this.showTab(this.getNext());
                    },
                    showPrev: function(){
                            this.showTab(this.getPrev());
                    },
                    getNext: function($tab){
                        $tab = $tab || $currentTab;
                        if( $tab.is( ":last-child" ) ){
                            return $tabList.find("li").first();
                        } else {
                            return $tab.next();
                        }
                    },
                    getPrev: function($tab){
                        $tab = $tab || $currentTab;
                        if( $tab.is( ":first-child" )){
                            return $tabList.find("li").last();
                        } else {
                            return $tab.prev();
                        }
                    },
                    getCurrentTab: function(){
                        return $currentTab;
                    },
                    attachEvents: function(){
                        var self = this;

                        $tabList.delegate("li", "click", function(){
                           self.showTab($(this));
                        }).delegate("li", "keydown",function(event){
                            var isCtrl = (event.ctrlKey ? true : false),
                                prevent = false;
                            switch(event.which){
                                case 13: case 32: // enter key | spacebar
                                    self.showTab($(this));
                                    prevent = true;
                                    break;
                                case 37: case 38: // arrow-left | arrow-down
                                    if (isCtrl){
                                        self.getPrev($(this)).focus();
                                    } else {
                                        self.showPrev();
                                    }
                                    prevent = true;
                                    break;
                                case 39: case 40: // arrow-right | arrow-top
                                    if (isCtrl){
                                        self.getNext($(this)).focus();
                                    } else {
                                        self.showNext();
                                    }
                                    prevent = true;
                                    break;
                            }
                            return !prevent; 
                        });
                    }
                };

                tabs.attachEvents();
                return tabs;
            })(jQuery)