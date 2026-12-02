var dynamic_styles = '';
	var dynamic_styles_ids = ([] != null) ? [] : [];

	var styleTag = document.createElement('style'),
		head = document.getElementsByTagName('head')[0];

	styleTag.type = 'text/css';
	styleTag.setAttribute('data-ajax', '');
	styleTag.innerHTML = dynamic_styles;
	head.appendChild(styleTag);

	function ajaxStylesInjector() {
		window.$ = jQuery
		$('.mk-dynamic-styles').each(function() {

			var $this = $(this),
				id = $this.attr('id'),
				styles = $this.html();

			if(dynamic_styles_ids.indexOf(id) === -1) {
				$('style[data-ajax]').append(styles);
			}

			dynamic_styles_ids.push(id);
		});
	};