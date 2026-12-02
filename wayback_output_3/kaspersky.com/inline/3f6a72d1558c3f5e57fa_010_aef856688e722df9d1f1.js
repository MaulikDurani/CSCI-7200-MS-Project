$(function(){
$(".bazaarvoice > a > span").css("font-size", "14px").css("vertical-align", "text-bottom");
$(".bazaarvoice > a > img").css("vertical-align", "baseline");
});
//fancybox call
$("a.fancybox").fancybox({
      fitToView: false,
      helpers : { 
	overlay: {
		css: {'background': "url('../resources/img/fancybox_overlay.png')"} 
	} 
      },
      afterLoad: function(){
      this.width = $(this.element).data("width");
      this.height = $(this.element).data("height");
     }
  });