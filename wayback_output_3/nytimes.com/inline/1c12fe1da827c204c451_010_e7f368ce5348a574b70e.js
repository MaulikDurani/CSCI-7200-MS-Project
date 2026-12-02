var _gaq = _gaq || [];
  define("_nytg/2018-02-14-florida-school-shooting/assets", function() { return "https://static01.nyt.com/newsgraphics/2018/02/14/florida-school-shooting/69c668bc2fd713557a5d7bd9bc2b717514128341/"; });
  define("_nytg/2018-02-14-florida-school-shooting/big-assets", function() { return "https://static01.nyt.com/newsgraphics/2018/02/14/florida-school-shooting/assets/"; });
  define("_nytg/2018-02-14-florida-school-shooting/slides", function() { return {"page_template":"hp-acol","publish_system":"scoop_freeform","slide_effect":"no_effect","slide_transition_time":"1000","scoop_username":"wilson.andrews","scoop_slug":"florida-shooting-map-177","scoop_asset_id":"100000005742156","scoop_external_edit_key":"F1KKNJO/mk2jbFjmkFIsmydCUjXicpMR7/9bxXr3/pt3HSu9v52GDYo/GRfarRGFvQ8BVHyyKUM3zkPgT7jwcA==","slides":[{"asset":"promo-mediumFlexible177"}]}; });

  require(["foundation/main"], function() {
    require([
      "jquery/nyt",
      "_nytg/2018-02-14-florida-school-shooting/slides",
    ], function($, slides) {

      if (slides.slides.length > 1) {

        var slide_effect = slides.slide_effect;
        var slide_transition_time = +slides.slide_transition_time;
        slides = slides.slides;
        var counter = 0;
        var totalDuration = 0;
        slides.forEach(function(slide){
          slide.duration = slide.duration ? slide.duration : slide_transition_time;
          totalDuration += +slide.duration;
        });

        if (slide_effect == "flip") {
          $("body").addClass("g-body-slide-flip");
          $(".g-slide-" + counter).addClass("on-top").css({
            transform: "perspective(1000px) scale(1) rotateY(0deg)"
          });

          function run() {
            var timeout = 0;
            slides.forEach(function(slide){
              timeout += +slide.duration;
              setTimeout(function(){
                $(".g-slide-" + counter).removeClass("on-top").css({
                transform: "perspective(1000px) scale(1) rotateY(180deg)"
              });
              prevCounter = counter;
              counter = counter < slides.length - 1 ? counter + 1 : 0;
              $(".g-slide-" + counter).addClass("on-top").css({
                transform: "perspective(1000px) scale(1) rotateY(0deg)"
              });
              }, timeout);
            });
          }
        }

        if (slide_effect.indexOf("slide") > -1) {
          var slide_direction = slide_effect.split("_")[1];
          var left = slide_direction && slide_direction == "right" ? "375px" : "-375px";
          $(".g-slide-" + counter).addClass("on-top").css({ left: 0 });

          function run() {
            var timeout = 0;
            slides.forEach(function(slide){
              timeout += +slide.duration;
              setTimeout(function(){
                $(".g-slide-" + counter).css({ left: left });
                prevCounter = counter;
                counter = counter < slides.length - 1 ? counter + 1 : 0;
                $(".g-slide-" + counter).addClass("on-second-top");
                $(".g-slide-" + counter).css({ left: 0 });
                setTimeout(function(){
                  $(".g-slide-" + prevCounter).removeClass("on-top");
                  $(".g-slide-" + counter).removeClass("on-second-top");
                  $(".g-slide-" + counter).addClass("on-top");
                }, 1500)
              }, timeout);
            });
          }
        }

        if (slide_effect == "fade") {
          function run() {
            var timeout = 0;
            slides.forEach(function(slide){
              timeout += +slide.duration;
              setTimeout(function(){
                var prev = counter;
                counter = counter < slides.length - 1 ? counter + 1 : 0;
                $(".g-slide-" + counter).addClass("g-slide-active");
                setTimeout(function(){
                  $(".g-slide-" + prev).removeClass("g-slide-active");
                }, 500)
              }, timeout);
            });
          }
        }

        if (no_effect = slide_effect == "no_effect") {
          function run() {
            var timeout = 0;
            slides.forEach(function(slide){
              timeout += +slide.duration;
              setTimeout(function(){
                var prev = counter;
                counter = counter < slides.length - 1 ? counter + 1 : 0;
                $(".g-slide-" + counter).addClass("g-slide-active");
                $(".g-slide-" + prev).removeClass("g-slide-active");
              }, timeout)
            })
          }
        }

        run();
        setInterval(function(){
          run();
        },totalDuration+1000);

      }
    });
  });