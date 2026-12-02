require(['foundation/main'], function() {
  require(['jquery/nyt', 'foundation/views/page-manager'], function($, pageManager){

      var timesCastFlexData = {};
      var flexType = "Home Page Live Video - YouTube";
      var youTubeUrl = '';

      // Used for a different type of Freeform
      // ================================================
       for(var i = 0; i < NYTD.FlexTypes.length; i++) {
         if (NYTD.FlexTypes[i].type === flexType) {
           timesCastFlexData = NYTD.FlexTypes[i].data;
           break;
         }
       }

       if (timesCastFlexData.streamUrl) {
          youTubeUrl = timesCastFlexData.streamUrl.replace('https://www.youtube.com/watch?v=', 'https://www.youtube-nocookie.com/embed/') + '?rel=0&amp;controls=0&amp;showinfo=0';

       }

      fillDetails();


      function wrapnbsp(txt) {
        if (!txt || txt === '') {
          return txt;
        }

        return '&nbsp;' + txt + '&nbsp;';
      }

      function fillDetails() {
        var $photoSpotRegion = $("#photoSpotRegion");

        $photoSpotRegion.find(".youTubeLivePlayer").attr('src', youTubeUrl);
        $photoSpotRegion.find(".timesCastLiveHeadline").html((timesCastFlexData.headline || ''));
        $photoSpotRegion.find(".timesCastLiveSummary").html(wrapnbsp(timesCastFlexData.summary || ''));

        window.setInterval(function () {
          pageManager.trigger('nyt:inactivity-timer-disable');
        }, 30000);

      }
  });
});