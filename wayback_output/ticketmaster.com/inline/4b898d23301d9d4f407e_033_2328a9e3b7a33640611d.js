googletag.cmd.push(function() {

                //enable async
                    googletag.pubads().enableSingleRequest();
                    googletag.pubads().enableAsyncRendering();
                    googletag.pubads().collapseEmptyDivs();

                //Set targeting for all ad slots

                    googletag.pubads().setTargeting("dmaid","382")
                            .setTargeting("lang","en-us")
                            .setTargeting("page","home")
                            .setTargeting("brand","0")                            .setTargeting("kuid", (typeof Krux != "undefined" && Krux.user) ? Krux.user : "0")                        ;

                    googletag.defineSlot('/6025/us/home',                             [[1,1],[728, 90]], 'div-gpt-ad-slot-501')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "501");

                    googletag.defineSlot('/6025/us/home',                            [[300, 250], [300, 600]]                        , 'div-gpt-ad-slot-502')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "502");


                    googletag.defineSlot('/6025/us/home',                                        [970, 66],                        'div-gpt-ad-slot-559')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "559");
                    
                    googletag.defineSlot('/6025/us/home', [465, 40], 'div-gpt-ad-slot-573')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "573");
                    
                    googletag.defineSlot('/6025/us/home',  [300, 50] , 'div-gpt-ad-slot-503')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "503");
                    
                    googletag.defineSlot('/6025/us/home',                             [300, 100],                         'div-gpt-ad-slot-504')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "504");
                    
                    googletag.defineSlot('/6025/us/home', [300, 250], 'div-gpt-ad-slot-522')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "522");
                    
                    googletag.defineOutOfPageSlot('/6025/us/home', 'div-gpt-ad-slot-555')
                        .addService(googletag.pubads())
                        .setTargeting('pagepos',"555"); 
                    


                    googletag.defineSlot('/6025/us/home', [300, 35],'div-gpt-ad-slot-595')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "595");

                    googletag.defineSlot('/6025/us/home', [300, 60],'div-gpt-ad-slot-596')
                        .addService(googletag.pubads())
                        .setTargeting("pagepos", "596");
                                        
                    googletag.pubads().addEventListener('slotRenderEnded', function(event) {
                        jQuery("div.gpt-ad-container iframe").attr("title","Advertisement content");
                        if(event.slot && event.slot.d && event.slot.d.pagepos[0] == 501){
                            var leaderboard = jQuery("#div-gpt-ad-slot-501");
                            if(leaderboard.height() <= 1){
                                leaderboard.hide();
                            }else{
                                leaderboard.addClass('leaderboard-padd');
                            }
                        }

                        if(event.slot && event.slot.getTargeting('pagepos') == '505'){
                            if(!event.isEmpty){
                                jQuery("#tr-gpt-ad-slot-505").show();

                                var table = jQuery("#tr-gpt-ad-slot-505").parent();
                                table.find('td.lft5,td.rt10')
                                .attr('rowspan', function(i, rs) {
                                    return +rs + 1;
                                });
                            }
                        }
                    });
                    googletag.enableServices();
                });