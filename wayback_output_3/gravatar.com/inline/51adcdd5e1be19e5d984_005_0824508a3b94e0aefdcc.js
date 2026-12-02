window._tkq = window._tkq || [];
		window.gravatar = window.gravatar || {};
		
		window._tkq.push(
			[
				'storeContext',
				 {
					 'blog_id': '0',
					 'blog_tz': '0',
					 'user_lang': navigator?.language,
					 'blog_lang': 'en',
					 'user_id': '0',
					 'is_new_user': String( document.querySelector( 'body' ).classList.contains( 'gravatar-is-new-user' ) ),
				 }
			]
		);

		window.gravatar.recordTrackEvent = function ( name, properties = {} ) {
			window._tkq.push( [ 'recordEvent', name, properties ] );
		};