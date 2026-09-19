var tmlink_count = 1;
        var xmlDisplay = ""
  var prevPos = 0;
  var pos = 0;
  var slots = 4;
  var highestCounter = slots + 1;
  var isAnimating = false; 
  var fromPrevOrNext = false;
        var firstRun = false;
  var rs_countdown;
        var maxbtn = 4;
  //CHECK FOR IE6
  function is_ie6(){ return ((window.XMLHttpRequest == undefined) && (ActiveXObject != undefined)); }
  function rs_choose(i, override) {
    if (!fromPrevOrNext){
      prevPos = pos;
    }
    if ( ( pos != i-1 || override ) && !isAnimating ) {     
      //reset 
      $$("#spotlight-buttons li").each(function(btn){
        btn.removeClassName("selected");  
      });
                if(firstRun == false){
                    firstRun = true;
                   }
      pos = i-1;
      $$("#list-spotlight li").each(function(s){ s.style.zIndex = highestCounter-2;  });
      $$("#list-spotlight li")[prevPos].style.zIndex = highestCounter-1;
      $$("#list-spotlight li")[pos].style.zIndex = highestCounter;
      $$("#list-spotlight li")[pos].hide();      $$("#list-spotlight .shade-module")[prevPos].slideUp( {
      duration:0.3,
      beforeSetup:function(){ 
        isAnimating = true;         
             },
      afterFinish:function(){       
        shadeFilters("disable");
        $$("#list-spotlight li")[pos].appear({
            duration:0.5,
            afterFinish: function(){              
              $$("#list-spotlight .shade-module")[pos].slideDown( {       
                  duration:0.3, 
                  beforeSetup:function() { 
                    shadeFilters();                   
                  },
                  afterFinish:function() { 
                    isAnimating = false; 
                    fromPrevOrNext = false;
                  }             
                }
              );          
            }           
          }
        );        
      }
    });                     if($$("#spotlight-buttons li")[pos]){
      $$("#spotlight-buttons li")[pos].addClassName("selected");
                     }
      sendSpotlightViewPixel(); 
    }
  }
  
  function shadeFilters(option) {
    if (is_ie6()) {
      //alert("IE 6 Mode");
      var shade = $$("#list-spotlight .shade-module b");
      if (option == "disable") {
        for (i=0; i<shade.length; i++){
          shade[i].style.filter = "none";
        }
      }
      else {
        for (i=0; i<shade.length; i++){
          shade[i].style.filter = "alpha(opacity=75)";
        }
      }
    }
  }
  
  function rs_next() {  
    fromPrevOrNext = true;
    if (!isAnimating) {
      prevPos = pos;
      pos++;
      if(pos > slots-1) {
        pos = 0
        rs_choose(pos+1, true); 
      }
      else { 
        rs_choose(pos+1, true);
      }
      
    }
  }
  
  function rs_prev() {  
    fromPrevOrNext = true;
    if(!isAnimating) {
      prevPos = pos;
      pos--;
      if(pos < 0) {
        pos = slots-1;
        rs_choose(pos+1, true);
      }
      else {
        rs_choose(pos+1, true);
      }
    }
  }


  $$(".shade-module").invoke('hide');
        $$(".shade-module")[0].show();  function rs_countdown_init() {  
    rs_countdown = setTimeout( function(){ 
      rs_next(); 
      rs_countdown_init(); 
    }, 7000);
  }

  function rs_countdown_clear() { clearTimeout(rs_countdown); }
  function rs_remove_blur() { jQuery("#spotLite").undelegate("a", "blur"); }

  function rs_countdown_clear_on_focus () {
      var block_on_focus = false;
      
      jQuery("#spotLite").delegate("a", "focus", function () {
          if (!block_on_focus) {
              block_on_focus = true; 
              rs_countdown_clear();
          } 
      }).delegate("a", "blur", function (){
          rs_get_active(function () {
              if (jQuery(document.activeElement) == jQuery("body") || !jQuery(document.activeElement).closest("#spotLite").length){
                  block_on_focus = false;
                  rs_countdown_init(); 
              }
          }, 0);
      }); 

  };

  function rs_get_active (callback, time){
      setTimeout(callback, time);
  };

  function sendSpotlightViewPixel()
  {
    var slot         = pos + 1;
    var scheduleId   = jQuery('#spotlightentry' + slot).attr('data-storyid');
    var scheduleSlot = jQuery('#spotlightentry' + slot).attr('data-slot');
    var data         = { data : scheduleSlot + '|' + scheduleId };
    window.TM.audienceSolutions = window.TM.audienceSolutions || [];
    window.TM.audienceSolutions.push(['sptLght_view', data]);
  }

        sendSpotlightViewPixel(); // sending spotlight view pixel for the first slot (when page loads), before slot button click or rotation occurs.

        rs_countdown_init();
        rs_countdown_clear_on_focus();
           
                
                     

                        $("rs-btn1").observe("click", function(){rs_countdown_clear(); rs_choose(1);} ); 
                     

                        $("rs-btn2").observe("click", function(){rs_countdown_clear(); rs_choose(2);} ); 
                     

                        $("rs-btn3").observe("click", function(){rs_countdown_clear(); rs_choose(3);} ); 
                     

                        $("rs-btn4").observe("click", function(){rs_countdown_clear(); rs_choose(4);} ); 
                     
                   

                             $("rs-prev").observe("click", function(){rs_countdown_clear(); rs_prev();} );
                             $("rs-next").observe("click", function(){rs_countdown_clear(); rs_next();} );
                             $("rs-pause").observe("click", function(){rs_countdown_clear(); rs_remove_blur(); });