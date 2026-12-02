(function() {
var elemId = 'vbwrapper-nytintvb-1444761941001';
var config = {
  slug: 'dem_debate_one',
  configUrl: null,
  layout: '',
  contentType: 'quote',
  feedType: 'data_vault',
  feedUrl: 'https://static01.nyt.com/packages/js/newsgraphics/2016/03/10-readercomments.js',
  referUrl: 'http://www.nytimes.com/2016/10/15/nytnow/top-10-comments-i-regret-not-standing-up-to-him-for-that.html',
  effect: 'fade',
  autoplay: true,
  effectSpeed: '900',
  effectPause: '7900',
  limit: '',
  title: "Readers' Reactions",
  containerTemplate: 'container-template-nytintvb-1444762651012',
  slideTemplate: 'slide-template-nytintvb-1444762651013'
};
if (typeof define === "function" && define.amd) {
  require(['foundation/main'], function(main) {
    require(['voicebox','jquery/nyt'], function(Voicebox,$) {
      Voicebox.vox(elemId, config);
      $(document).on('click',"#"+elemId,function(e){
console.debug("click",elemId);
window.location.href="http://www.nytimes.com/2016/10/15/nytnow/top-10-comments-i-regret-not-standing-up-to-him-for-that.html"
});
    });
  });
} else {
  NYTD.NYTINT.Voicebox.vox(elemId, config);
}
})();