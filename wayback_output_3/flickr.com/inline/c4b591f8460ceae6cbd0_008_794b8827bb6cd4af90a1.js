var comboRetry = 0,	
		    initOk = false,	
		    clientAppVerifier,	
		    clientAppTimeLimit = 5 * 1000; 
	
		
		var displayError = function(){
			var dialogWrapper = document.createElement('div');
			dialogWrapper.classList.add('pageLoadingDialogWrapper');
		
			var dialog = document.createElement('div');
			dialog.classList.add('pageLoadingDialog');
		
			dialog.innerHTML = '<h1>Oops!</h1><br/>An issue occurred while loading.<br/><br/>Please refresh the page.';
		
			dialogWrapper.appendChild(dialog);
			(document.body || document.getElementsByTagName('body')[0]).appendChild(dialogWrapper);
			dialog.onclick = function(){
				document.location.reload();
			};
		}
		
		function beaconHealth(metric) {
			if (window.Health && window.YUI_config && window.YUI_config.flickr) {
				try {
					var health = window.Health(window.YUI_config.flickr.healthjs);
		
					health.beacon({
						name: metric || 'crashes.client',
						type: 'TYPE_NUMBER',
						aggregation: 'AGG_SUM',
						value: 1
					});
				} catch (e) {
					// beacon problem, just let it go
				}
			}
		}
		var initFcn = function(Y) {
		
			Y.ClientApp.init({
				initialView: {
					name: 'sohp-view',
					params: {"useGlobalNavRestyle":true,"isOwner":false},
					spaceId: 792600582
				},
				modelExport: {},
				auth: auth,
				reqId: reqId,
				params: {"bucket":69,"normalizedProtocol":"https","buckets":{"photo_page":"scrappy_beta_signed_out","https_all":"ssl_redirect_enabled","search_page":"unified_page_plus","photostream_page":"reboot","albums_page":"reboot","favorites_page":"reboot","groups_page":"reboot_groups_members","explore_page":"reboot","celeb_search":"celeb_search","advanced_search_page":"unified_page_redesign","unified_groups_search_page":"unified_page_redesign","unified_people_search_page":"unified_page_redesign","android_ads":"no_ad","zoom":"zoom","enable_wallart":"no_wallart_group","enable_subscription_discounts":"enabled","enable_aggregation":"no_agg_group","camera_roll":"show_cameraroll_with_download_magic_youmenu_onboarding_and_warning","embedr_v2":"embedr_v1","lh_edge_pod":"normal","flickrecs":"no_flickrecs","native_sharing":"native_sharing","autosync_notifications":"autosync_pn_off","new_stats":"new_stats","public_domain":"public_domain_enabled","feed_reskin":"reskin","autotags_mdbm":"current","windows_uploader":"show_banner","photo_page_autotags":"show_autotags","shared_entity_views":"enabled","magic_view_cache_side":"side_a","magic_view_date_taken_sort":"date_taken","new_autosuggest":"enabled","mobile_photo_page":"new_page","curation_tools":"default","join_licensing_marketplace_photos":"remove_single_quotes_and_join","gn_upload_icon":"enabled","embedr_v3":"embedr-v3","rebootify-tags":"rebootv2","rebootify-places":"classic","refetch_on_navigate":"disabled","share_modal_restyle":"enabled","signup_download_modal_test":"enabled","csp_violations_test":"enforcement","enable_album_sort_on_reboot":"disabled","flickvr":"enabled","follow_spam":"disabled","tumblr_embed_share":"enabled","mini_signup_footer":"enabled_avatar_cancellable","camera_roll_preview":"no-cr-preview","photoscore_rank_in_search":"enable_photoscore_rank","buy_button_tests":"licenseButton","photo_list_buy_button_tests":"buy","reboot_xhr_lib_tests":"new","reboot_view_loading_tests":"blocking","rebootify_feed":"classic","reboot_notes":"notes","new_group_activity_types":"disabled"},"slice":80,"referrer":"default","flipper":{"buckets":true,"reboot_photo_page_optin_type":"forced_in","moneyball_kill_switch":true,"moneyball":true,"global-nav-enabled":true,"enable-photopage-autotags-beta-label":true,"enable-license-search":true,"rename-set-to-album":true,"rebootify-groups-list":true,"rebootify-group-home":true,"rebootify-group-pool":true,"rebootify-group-discussion":true,"rebootify-group-discussions-list":true,"rebootify-group-members":true,"enable-scrappy-photo-page":true,"enable-scrappy-notes":true,"enable-scrappy-notes-deleting":true,"enable-scrappy-notes-editing":true,"enable-scrappy-notes-adding":true,"enable-scrappy-zoom":true,"enable-ad-security-malware-removal-header":true,"enable-groups-optout":true,"rebootify-stats":1,"enable-shared-entity-view":true,"browser-upgrade-interstitial":true,"zoom-proxy-prefix":"","enable-hover-account-menu":true,"enable-groups-discussion-optout":true,"enable-search-optout":true,"creative-commons-wallart":true,"enable-max-editing-limit":true,"enable-payouts":true,"global-nav-restyle":true,"native-sharing":true,"enable-album-download":true,"enable-just-your-album-download":true,"search-tiles":true,"search-exclude-people":true,"enable-new-photo-selector":true,"enable-marketing-curated-hero":true,"enable-non-destructive-edits":true,"enable-viewer-nsid-check":true,"enable-new-pro":true,"enable-pro-badge":1,"enable-new-empty-state-pages":1,"upload-in-cameraroll":1,"enable-people-groups":true,"enable_secure_redirect":true,"enable-slender-advanced-search":true,"enable-full-share-entity-page-rendering-for-bots":true,"enable-embedr-in-share":true,"enable-embedr-in-albums":true,"enable-non-blocking-css":true,"enable-shared-entity-download":true,"enable-new-mobile-photo-page":1,"enable-svg-sprites-everywhere":true,"enable-album-pagination":true,"enable-new-autosuggest":true,"enable-search-pills":true,"enable-global-nav-upload-icon":true,"enable-empty-search-text-transfer":true,"display-marketplace-licensable":true,"enable-cedexis-beacon":true,"enable-embedr-video":true,"rebootify-tags":true,"enable-signed-out-cta-test":true,"enable-signed-out-download-cta-test":true,"enable-darla-beacon":true,"enable-mini-sign-up-footer":true,"mini-signup-footer-avatar":true,"mini-signup-footer-cancellable":true,"enable-tag-page-link-on-photo-page":true,"enable-share-restyle":true,"enable-vr":true,"enable-vr-landing":true,"enable-static-tags-data":true,"enable-healthjs-beaconing":true,"enable-reboot-group-invite-modal":true,"enable-tumblr-embed-share":true,"enable-signed-out-commenting":true,"enable-resource-performance-timing":true,"enable-hosted-fields":true,"enable-v2-tags":true,"enable-v2-public-searches":true,"disable-uploadr-ads":true,"licensing-button-placement":"licenseButton","enable-pro-2016-redesign":true,"buy-button-in-photolist":true,"enable-mocking-pro":"0","enable-pro-only-desktop-uploadr":true,"enable-adobe-discount":true,"enable-lighthouse-and-rapid-performance-beaconing":true,"enable-xhr-lib-for-client-xhrs":true,"enable-always-bind-mouse-events-zoom-view":true,"enable-pride-day-flair":true},"lang":"en-US"},
				routeTiming: 0,
				routeConfig: {"module":"home-route","path":"\/","affinity":"server","public":true}
			})
		
			.then(function() {
				clearTimeout(clientAppVerifier);
			})
		
			.then(function() {
				initOk = true;
				if (window.pageTiming) {
					window.pageTiming.jsDone = new Date().getTime();
				}
			}, function (ex) {
		
				try {
					var isUnsupportedBrowser = (document.getElementById('banner-unsupported-browser-bc') === undefined ? false : true);
		
					if (isUnsupportedBrowser) {
						sendRequest('flickr.hermes.clientapp.unsupportedbrowserinitfail', 'client app init fail on unsupported browser');
						beaconError('Client app failure on unsupported browser: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
						beaconHealth();
					} else {
						sendRequest('flickr.hermes.clientapp.initfail', 'client app init fail');
						beaconError('Client app failure: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
						beaconHealth();
		
					}
				}
				catch (e) {
					sendRequest('flickr.hermes.clientapp.initfail', 'client app init fail');
					beaconError('Client app failure: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
					beaconHealth();
		
				}
		
			});
		};
	
		var useSuccess = function (Y, status) {
		
			if (status && !status.success) {
		
				if (comboRetry === 0) {
					comboRetry++;
		
					if (typeof console !== 'undefined' && console.warn) {
						console.warn('There was an error loading client modules, retrying: ' + status.msg);
					}
		
					if (sendRequest) {
						sendRequest('flickr.hermes.clientapp.moduleretry', 'client app module loading fail, retrying');
					}
		
					Y.use('client-app', 'sohp-view',  useSuccess);
		
				} else {
		
					if (typeof console !== 'undefined' && console.error) {
						console.error('There was an error loading client modules: ' + status.msg);
					}
		
					if (sendRequest) {
						sendRequest('flickr.hermes.clientapp.modulefail', 'client app module loading fail');
					}
					if (beaconHealth) {
						beaconHealth('modules.loading.failures');
					}
					beaconError('There was an error loading client modules: ' + JSON.stringify(typeof status === 'object' ? status : {}));
		
					displayError();
		
				}
			} else {
				initFcn(Y);
			}
		};
	
			
			function dynamicallyLoadCSS(path) {
				var linkElement = document.createElement("link");
				linkElement.setAttribute("type", "text/css");
				linkElement.setAttribute("rel", "stylesheet");
				linkElement.setAttribute("href", path);
				linkElement.setAttribute("data-origin", "dynamically-added");
				linkElement.onerror = onLinkElementError;
				// let the thread continue
				setTimeout(function () {
					document.getElementsByTagName('head')[0].appendChild(linkElement);
				}, 1);
			}
			
			
			function loadCSS() {
					dynamicallyLoadCSS("https://s.yimg.com/zz/combo?uy/build/hermes-1.1.755/pure-css/pure-css-min.css&uy/build/hermes-1.1.755/holidays-css/holidays-css-min.css&uy/build/hermes-1.1.755/loaded-state-css/loaded-state-css-min.css&uy/build/hermes-1.1.755/sohp-css/sohp-css-min.css&uy/build/hermes-1.1.755/global-nav-css/global-nav-css-min.css&uy/build/hermes-1.1.755/util-css/util-css-min.css&uy/build/hermes-1.1.755/search-autosuggest-field-css/search-autosuggest-field-css-min.css&uy/build/hermes-1.1.755/search-autosuggest-items-list-css/search-autosuggest-items-list-css-min.css&uy/build/hermes-1.1.755/autosuggest-css/autosuggest-css-min.css&uy/build/hermes-1.1.755/notifications-menu-css/notifications-menu-css-min.css&uy/build/hermes-1.1.755/fluid-css/fluid-css-min.css&uy/build/hermes-1.1.755/fluid-animations-css/fluid-animations-css-min.css&uy/build/hermes-1.1.755/fluid-tables-css/fluid-tables-css-min.css&uy/build/hermes-1.1.755/fluid-toggles-css/fluid-toggles-css-min.css&uy/build/hermes-1.1.755/fluid-subnav-css/fluid-subnav-css-min.css&uy/build/hermes-1.1.755/fluid-chalkboard-css/fluid-chalkboard-css-min.css&uy/build/hermes-1.1.755/fluid-modal-css/fluid-modal-css-min.css&uy/build/hermes-1.1.755/fluid-modal-nav-bar-css/fluid-modal-nav-bar-css-min.css&uy/build/hermes-1.1.755/fluid-balls-css/fluid-balls-css-min.css&uy/build/hermes-1.1.755/fluid-droparound-css/fluid-droparound-css-min.css&uy/build/hermes-1.1.755/fluid-util-css/fluid-util-css-min.css&uy/build/hermes-1.1.755/fluid-dots-css/fluid-dots-css-min.css&uy/build/hermes-1.1.755/fluid-notification-css/fluid-notification-css-min.css&uy/build/hermes-1.1.755/fluid-coverphoto-css/fluid-coverphoto-css-min.css&uy/build/hermes-1.1.755/fluid-overlay-css/fluid-overlay-css-min.css&uy/build/hermes-1.1.755/fluid-share-css/fluid-share-css-min.css&uy/build/hermes-1.1.755/account-menu-css/account-menu-css-min.css&uy/build/hermes-1.1.755/flickrui-css/flickrui-css-min.css&uy/build/hermes-1.1.755/person-card-css/person-card-css-min.css");
					dynamicallyLoadCSS("https://s.yimg.com/zz/combo?uy/build/hermes-1.1.755/group-card-css/group-card-css-min.css&uy/build/hermes-1.1.755/signup-modal-css/signup-modal-css-min.css&uy/build/hermes-1.1.755/signup-interstitial-css/signup-interstitial-css-min.css&uy/build/hermes-1.1.755/footer-full-css/footer-full-css-min.css&uy/build/hermes-1.1.755/flickrui-dialogs-css/flickrui-dialogs-css-min.css&uy/build/hermes-1.1.755/account-menu-card-css/account-menu-card-css-min.css");
			}
			loadCSS();
	
	
			clientAppVerifier = setTimeout(function() {
				if (!initOk) {
					var ultImg = document.createElement('img');
					ultImg.src = 'https://geo.yahoo.com/b?s=792600582';
					ultImg.height = 1;
					ultImg.width = 1;
					ultImg.style.position = 'absolute';
					document.getElementsByTagName('body')[0].appendChild(ultImg);
	
					if (beaconHealth) {
						beaconHealth('clientapp.timeout');
					}
				}
			}, clientAppTimeLimit);
	
			app.yui.use('client-app', 'sohp-view',  useSuccess);