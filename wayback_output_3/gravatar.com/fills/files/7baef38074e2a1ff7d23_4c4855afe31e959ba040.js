document.addEventListener( 'DOMContentLoaded', function () {
	const searchForm = document?.getElementById( 'searchProfile' );
	if ( !searchForm ) {
		return;
	}

	const searchButton = searchForm.querySelector( 'button' );
	const searchInput = document.getElementById( 'searchInput' );
	const searchResponse = document.getElementById( 'searchResponse' );
	const freeForEveryone = document.getElementById( 'freeForEveryone' );
	const claimNow = document.getElementById( 'claimNow' );

	if ( !searchResponse || !searchInput || !searchButton ) {
		return;
	}

	const noUserFound = searchResponse.dataset?.noUserFound;
	const invalidEmailAddress = searchResponse.dataset?.invalidEmailAddress;

	const setResponseStatus = ( isSettled = false, isInputError = false, responseText = '' ) => {
		if ( claimNow ) {
			claimNow.style.display = 'none';
		}

		if ( isSettled ) {
			searchInput.removeAttribute( 'disabled' );
			searchButton.removeAttribute( 'disabled' );
		} else {
			searchInput.setAttribute( 'disabled', 'disabled' );
			searchButton.setAttribute( 'disabled', 'disabled' );
		}

		if ( isInputError ) {
			searchInput.classList.add( 'is-error' );
		} else {
			searchInput.classList.remove( 'is-error' );
		}

		searchResponse.innerText = responseText;

		if ( responseText === noUserFound ) {
			if ( freeForEveryone ) {
				freeForEveryone.style.display = 'none';
			}

			if ( claimNow ) {
				claimNow.style.display = 'block';
			}
		}
	};

	searchForm.addEventListener( 'submit', function ( event ) {
		event.preventDefault();

		setResponseStatus(); // In progress

		// Validate the input
		const inputValue = searchInput.value.trim().toLowerCase();
		let emailRegex = /^[\w.+-]+@[a-zA-Z\d_-]+?(?:\.[a-zA-Z]{2,63})+$/;
		if ( !emailRegex.test( inputValue ) ) {
			setResponseStatus( true, true, invalidEmailAddress );
			return;
		}

		const hash = sha256( inputValue );

		window.gravatar.recordTrackEvent( 'gravatar_search_profile', { search: inputValue } );

		// Send the request
		fetch( `https://secure.gravatar.com/${ hash }.json`, {
			method: 'GET',
		} )
			.then( response => {
				switch ( response.status ) {
					case 200:
						// Redirect on success
						window.location.href = '/' + hash;
						break;

					case 404:
						// Handle no user found
						setResponseStatus( true, false, noUserFound );
						break;

					default:
						// Handle generic error response
						setResponseStatus( true, false, 'Error: ' + response.statusText );
						break;
				}
			} )
			.catch( error => {
				// Handle network errors
				setResponseStatus( true, false, 'Network error: ' + error );
			} )
	} );
} );
