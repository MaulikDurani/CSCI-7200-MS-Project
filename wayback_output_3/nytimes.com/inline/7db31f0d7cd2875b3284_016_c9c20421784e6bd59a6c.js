var _gaq = _gaq || [];
  define("_nytg/2018-06-15-portugal-spain-promo/assets", function() { return "https://static01.nyt.com/newsgraphics/2018/06/15/portugal-spain-promo/6517fa21b111857b9cb532b64fc389256ef193c6/"; });
  define("_nytg/2018-06-15-portugal-spain-promo/big-assets", function() { return "https://static01.nyt.com/newsgraphics/2018/06/15/portugal-spain-promo/assets/"; });
  define("_nytg/2018-06-15-portugal-spain-promo/slides", function() { return {"page_template":"hp-acol","publish_system":"scoop_freeform","slide_effect":"fade","slide_transition_time":"2500","scoop_username":"wilson.andrews","scoop_slug":"spain-portugal-promo-177","scoop_asset_id":"100000005957598","scoop_external_edit_key":"F1KKNJO/mk2jbFjmkFIsm8SV7stZ9879uJv0NzXzd2h3HSu9v52GDYo/GRfarRGFvQ8BVHyyKUM3zkPgT7jwcA==","slides":[{"asset":"promo-slide1.jpg"},{"asset":"promo-slide2.jpg"},{"asset":"promo-slide3.jpg"},{"asset":"promo-slide4.jpg"}]}; });

  require(["foundation/main"], function() {
    require([
      "jquery/nyt",
      "_nytg/2018-06-15-portugal-spain-promo/slides",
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
          $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("on-top").css({
            transform: "perspective(1000px) scale(1) rotateY(0deg)"
          });

          function run() {
            var timeout = 0;
            slides.forEach(function(slide){
              timeout += +slide.duration;
              setTimeout(function(){
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).removeClass("on-top").css({
                transform: "perspective(1000px) scale(1) rotateY(180deg)"
              });
              prevCounter = counter;
              counter = counter < slides.length - 1 ? counter + 1 : 0;
              $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("on-top").css({
                transform: "perspective(1000px) scale(1) rotateY(0deg)"
              });
              }, timeout);
            });
          }
        }

        if (slide_effect.indexOf("slide") > -1) {
          var slide_direction = slide_effect.split("_")[1];
          var left = slide_direction && slide_direction == "right" ? "177px" : "-177px";
          $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("on-top").css({ left: 0 });

          function run() {
            var timeout = 0;
            slides.forEach(function(slide){
              timeout += +slide.duration;
              setTimeout(function(){
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).css({ left: left });
                prevCounter = counter;
                counter = counter < slides.length - 1 ? counter + 1 : 0;
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("on-second-top");
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).css({ left: 0 });
                setTimeout(function(){
                  $("#g-2018-06-15-portugal-spain-promo .g-slide-" + prevCounter).removeClass("on-top");
                  $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).removeClass("on-second-top");
                  $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("on-top");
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
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("g-slide-active");
                setTimeout(function(){
                  $("#g-2018-06-15-portugal-spain-promo .g-slide-" + prev).removeClass("g-slide-active");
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
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + counter).addClass("g-slide-active");
                $("#g-2018-06-15-portugal-spain-promo .g-slide-" + prev).removeClass("g-slide-active");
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