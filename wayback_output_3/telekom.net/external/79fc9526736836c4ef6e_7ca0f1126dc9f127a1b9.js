// For Download pages - syncs checkboxes in list and preview, writes description to big image caption (via "title1")
function loadPlayer() {
	$('.audio_player').each(function(index, element) {
		var audioPlayerLink = $('#data-audioplayer td').text();
                                           audioPlayerLink = $.trim(audioPlayerLink); 
		var playerDiv = $(element).parent().find('.jp-jplayer');
		var parentID = $(element).find(".audio_player_module");
		parentID = parentID.attr('id');
		
		var width = $(element).width();
		
		var seekWidth = width - 74;
		var mutePos = width - 41;
		var volumePos = width - 26;
		
		$('#'+playerDiv.attr('id')).jPlayer({
			swfPath: audioPlayerLink,
			cssSelectorAncestor: '#'+parentID,
			supplied: 'mp3',
			solution: 'flash, html'
		});
		
		$(element).find('.jp-mute').css('left', mutePos+'px');
		$(element).find('.jp-unmute').css('left', mutePos+'px');
		$(element).find('.jp-volume-bar').css('left', volumePos+'px');
		$(element).find('.jp-volume-value').css('left', volumePos+'px');
		$(element).find('.jp-volume-value').css('left', volumePos+'px');
		$(element).find('.seek-wrapper').css('width', seekWidth+'px');
		
		$(element).find('.bg_mid').css('width', (width-9-17)+'px');
		$(element).find('.bg_right').css('left', (width-17)+'px');
		
		if ($(element).hasClass("white")) {
			var img = $(element).find('.bg_left').css('background-image');
			img = img.substring(0, img.lastIndexOf('.'))+'_white.png';
			$(element).find('.bg_left').css('background-image', img);

			img = $(element).find('.bg_mid').css('background-image');
			img = img.substring(0, img.lastIndexOf('.'))+'_white.png';
			$(element).find('.bg_mid').css('background-image', img);
			
			img = $(element).find('.bg_right').css('background-image');
			img = img.substring(0, img.lastIndexOf('.'))+'_white.png';
			$(element).find('.bg_right').css('background-image', img);

			$(element).find('.jp-mute').css('top', '3px');
			$(element).find('.jp-unmute').css('top', '3px');
			$(element).find('.jp-volume-bar').css('top','3px');
			$(element).find('.jp-volume-value').css('top', '3px');
			$(element).find('.jp-volume-value').css('top', '3px');
			$(element).find('.seek-wrapper').css('top', '3px');

			$(element).find('.jp-play').css('top', '3px');
			$(element).find('.jp-pause').css('top', '3px');
		}
		
		var wrapperDiv = $(element).find('.audio_player_module');
		var tracks = $(element).find('.audio_player_link');
		
		tracks.each(function(index, linkElement) {
			$(linkElement).click(function(event) {
				$('.jp-jplayer').jPlayer('pause');
				$('.audio_player_link').parent().parent().find('a').removeClass('active');
				$(event.currentTarget).addClass('active');
				wrapperDiv.show();
				url = $(this).attr('href');
				$('#'+playerDiv.attr('id')).jPlayer("setMedia", {
					mp3: url
				}).jPlayer('play');

				wrapperDiv.parent().find('.jp-download').find('a').attr('href', url);
				return false;
			});
		});
	});
}


$(document).ready(function(){
	loadPlayer();
});