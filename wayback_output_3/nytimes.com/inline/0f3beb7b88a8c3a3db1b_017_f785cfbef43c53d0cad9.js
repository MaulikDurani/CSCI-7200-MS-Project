var _gaq = _gaq || [];
  define("_nytg/2018-08-13-opinion-editorial-pro-press/assets", function() { return "https://static01.nyt.com/newsgraphics/2018/08/13/opinion-editorial-pro-press/d5beeec2ba18d26e65364b30ab481c9ca897ec75/"; });
  define("_nytg/2018-08-13-opinion-editorial-pro-press/big-assets", function() { return "https://static01.nyt.com/newsgraphics/2018/08/13/opinion-editorial-pro-press/assets/"; });
  define("_nytg/2018-08-13-opinion-editorial-pro-press/slides", function() { return {"page_template":"hp-acol","publish_system":"scoop_freeform","slide_effect":"fade","slide_transition_time":"1000","scoop_username":"jessia.ma","scoop_slug":"editorial-free-press","scoop_asset_id":"100000006055955","scoop_external_edit_key":"bXOBmcuj7MmOVJWG0/0yj9Q76xzkMvNuYBR8Gzh29IXcuEqSiOStF/oTdoSimQGA","slides":[{"hed":"The Hillsboro Tribune, The News-Times","text":"The news isn't 'fake' just because you see things differently","duration":"4000"},{"hed":"The Falls City Journal","text":"We hold people in power accountable for their actions. Some think we’re rude to question and challenge. We know it’s our obligation.","duration":"8000"},{"hed":"The Bangor Daily News","text":"Often, if the government doesn’t like journalists, it’s probably because they’re doing their job right.","duration":"6000"},{"hed":"The Ripon Commonwealth Press","text":"Power corrupts even the best leaders. That’s why James Madison realized government needed independent voices to check its worst instincts.","duration":"8000"}]}; });

  require(["foundation/main"], function() {
    require([
      "jquery/nyt",
      "_nytg/2018-08-13-opinion-editorial-pro-press/slides",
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