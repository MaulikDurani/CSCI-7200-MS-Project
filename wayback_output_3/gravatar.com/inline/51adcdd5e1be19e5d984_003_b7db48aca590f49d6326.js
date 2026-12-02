var setupDoNotSellCallback = function() {

		window.doNotSellCallback = function( $ ) {
			if ( typeof jQuery === 'undefined' ) {
				return false;
			}

			var privacyLink = jQuery( '<li><a class="g-footer__external-link" href="https://automattic.com/privacy/#california-consumer-privacy-act-ccpa">Privacy Notice for California Users</a></li>' );
			var menuContainer = jQuery( '.g-footer__links ul' );

			if ( 0 === menuContainer.length ) {
				return false;
			}

			menuContainer.append(privacyLink);
			return true;
		}
	};

	setupDoNotSellCallback();