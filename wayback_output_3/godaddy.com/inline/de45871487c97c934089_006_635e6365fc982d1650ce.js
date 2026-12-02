(function () {
    var lazyContentLoader = function () {
      var init = function () {
        (function() {
          var windowHeight = window.innerHeight;
          
          window.lazyContent = {
            version: '1.0.0',
            items: [],
            loadThresholdBottom: 200,
            checkInterval: 200,
            status: {
              playing: 'PLAYING'
            }
          };

          var _canLoadItem = function(lazyItem) {
            return lazyItem && lazyItem.offsetParent !== null && lazyItem.getBoundingClientRect().top - windowHeight <= lazyContent.loadThresholdBottom;
          }

          var _checkPosition = function (keepInterval) {
            lazyContent.items = [];
            var videos = window.document.getElementsByClassName('autoplay-video-container'),
              videoCount = videos.length;

            for (var i = 0; i < videoCount; i++) {
              var item = videos[i];
              if (item.getAttribute('data-autoplay-status') !== lazyContent.status.playing) {
                lazyContent.items.push(item);
              }
            }
            if (keepInterval.type && keepInterval.type === 'scroll' && lazyContent.checkInterval) {
              clearInterval(lazyContent.checkInterval);
              lazyContent.checkInterval = null;
            }

            var count = lazyContent.items.length;
            for (var i = 0; i < count; i++) {
              var lazyItem = lazyContent.items[i];
              if (_canLoadItem(lazyItem)) {
                var video = lazyItem.querySelector('video');
                if (video) {
                  var srcVids = video.querySelectorAll('source');
                  for (var videoSrcIndex = 0; videoSrcIndex < srcVids.length; videoSrcIndex++) {
                    var srcVideo = srcVids[videoSrcIndex];
                    if (srcVideo.hasAttributes('data-lazy-video-src')) {
                      srcVideo.setAttribute("src", srcVideo.getAttribute("data-lazy-video-src"));
                    }
                  }

                  if (video.readyState === 0) {
                    video.load();

                    if (!lazyItem.classList.contains("cms-bgvideo-disable-autoplay")) {
                      video.play();
                    }

                    lazyItem.setAttribute('data-autoplay-status', lazyContent.status.playing);
                  }
                }
              }
            }
          }

          var _addEventHandlers = function() {
            window.addEventListener('scroll', _checkPosition);
            window.addEventListener('resize', init);
          }

          var _initialize = function() {
            _addEventHandlers();
            lazyContent.checkInterval = setInterval(function () { _checkPosition(true); }, window.lazyContent.checkInterval);
          }
          
          _initialize();

          /* Public Methods */
          lazyContent.check = function() {
            _checkPosition();
          };
        })();
      }

      return {
        init: init
      }
    }

    lazyContentLoader().init();      

    window.cms = window.cms || {};
    window.cms.plugins = window.cms.plugins || {};
    window.cms.plugins.lazyContentLoader = lazyContentLoader;
  })();