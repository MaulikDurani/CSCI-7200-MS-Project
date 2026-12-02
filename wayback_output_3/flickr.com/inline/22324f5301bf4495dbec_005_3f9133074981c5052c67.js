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
					name: 'sohp-slideshow-view',
					params: {"isOwner":false,"UA":{"isBot":false,"isSharingBot":false,"isUnsupportedBrowser":false,"isMobileBrowser":false,"isMobileOrTablet":false,"isFacebook":false,"isReallyUnsupportedBrowser":false,"os":"","isWebview":false,"isGooglePageSpeedMobile":false,"isGooglePageSpeedDesktop":false},"isMobile":false},
					spaceId: 792600582
				},
				modelExport: {"legend":[],"main":{"sohp-slideshow-photo-models":[{"_flickrModelRegistry":"sohp-slideshow-photo-models","photoList":[{"id":"32732270066","title":"Taking a Bow","userName":"Patricia Ware","photoUrl":"\/photos\/pware\/32732270066\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/patriciaware_takingabow.jpg"},{"id":"28807287271","title":"80| 100","userName":"Three Little Birds","photoUrl":"\/photos\/124794122@N07\/28807287271\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/threelittlebirds_80100.jpg"},{"id":"13153720115","title":"Tower Bridge, Morning Fog","userName":"{Laura McGregor}","photoUrl":"\/photos\/laurabot_\/13153720115\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/lauramcgregor_towerbridge.jpg"},{"id":"33982725494","title":"If I had a voice like the sea.","userName":"Aleah Michele","photoUrl":"\/photos\/-si-tu-savais-\/33982725494\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/aleahmichele_ifihadavoice.jpg"},{"id":"38010952594","title":"Veil Falls","userName":"Heather West","photoUrl":"\/photos\/heatherpeaches\/38010952594\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/heatherwest_veilfalls.jpg"},{"id":"39446898795","title":"The Grimm 7\/52\/2018","userName":"Katie McLellan","photoUrl":"\/photos\/22020982@N05\/39446898795\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/katiemclellan_thegrimm.jpg"},{"id":"38365845672","title":"Alpe di Siusi","userName":"marina weishaupt","photoUrl":"\/photos\/xminaa\/38365845672\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/marinaheiswaupt_alpedisiusi.jpg"},{"id":"39205957495","title":"White paradise","userName":"Bettina Dupont","photoUrl":"\/photos\/bettyphotographie\/39205957495\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/betinadupont_whiteparadise.jpg"},{"id":"34297040313","title":"Home","userName":"Lichon","photoUrl":"\/photos\/lichon\/34297040313\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/lichon_home.jpg"},{"id":"14245333804","title":"Bliss","userName":"Yuliya Bahr","photoUrl":"\/photos\/ulinea\/14245333804\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/yuliyabahr_bliss.jpg"},{"id":"19339725924","title":"To These Memories I Will Hold","userName":"Anna Kwa","photoUrl":"\/photos\/annakwa\/19339725924\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/anakwa_tothesememories.jpg"},{"id":"36861972402","title":"Cavendish Lookout, PEI at sunset","userName":"Angela House","photoUrl":"\/photos\/26156338@N07\/36861972402\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/angelahouse_cavendish.jpg"},{"id":"25675568818","title":"Untitled","userName":"Lamb Loves Fox","photoUrl":"\/photos\/lamblovesfox\/25675568818\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/lamblovesfox_untitled.jpg"},{"id":"36473518422","title":"the city sleeps in flames","userName":"Kasia Derwinska","photoUrl":"\/photos\/kasia_derwinska\/36473518422\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/kasiaderwinska_thecitysleeps.jpg"},{"id":"39754533505","title":"Tolmer Falls","userName":"Louise Denton","photoUrl":"\/photos\/lou1003\/39754533505\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/louisedenton_tolmerfalls.jpg"},{"id":"39714153475","title":"Window Dressing","userName":"Photo Oleo","photoUrl":"\/photos\/photo_oleo\/39714153475\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/photooleo_windowdressing.jpg"},{"id":"29046821691","title":"two seconds of seriousness","userName":"Justine Shachar","photoUrl":"\/photos\/132247073@N08\/29046821691\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/justinesachar_twoseconds.jpg"},{"id":"38228912932","title":"***","userName":"Polina Washington","photoUrl":"\/photos\/polina_washington\/38228912932","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/polinawashington_untitled.jpg"},{"id":"26511988609","title":"Hallstatt","userName":"Angelika Hörschläger","photoUrl":"\/photos\/desomnis\/26511988609\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/angelika_hallstatt.jpg"},{"id":"24544241987","title":"Snowy Owl preparing for lift off","userName":"Nicole Watson","photoUrl":"\/photos\/129524245@N08\/24544241987\/","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/womens-month-mar-2018\/nicolewatson_snowyowl.jpg"}],"id":"1"}]},"version":"cyclical-json@2.1.3"},
				auth: auth,
				reqId: reqId,
				params: {"bucket":10,"normalizedProtocol":"https","buckets":{"photo_page":"scrappy_beta_signed_out","https_all":"ssl_redirect_enabled","search_page":"unified_page_plus","photostream_page":"reboot","albums_page":"reboot","favorites_page":"reboot","groups_page":"reboot_groups_members","explore_page":"reboot","celeb_search":"celeb_search","advanced_search_page":"unified_page_redesign","unified_groups_search_page":"unified_page_redesign","unified_people_search_page":"unified_page_redesign","android_ads":"no_ad","zoom":"zoom","enable_wallart":"no_wallart_group","enable_subscription_discounts":"enabled","enable_personalized_group_recommendations":"coldstart_no_perso","rebuild_photo_count_star_photo_search_shard":"disabled","enable_aggregation":"no_agg_group","camera_roll":"show_cameraroll_with_download_magic_youmenu_onboarding_and_warning","embedr_v2":"embedr_v1","lh_edge_pod":"normal","native_sharing":"native_sharing","autosync_notifications":"autosync_pn_off","new_stats":"new_stats","public_domain":"public_domain_enabled","feed_reskin":"reskin","autotags_mdbm":"current","windows_uploader":"show_banner","photo_page_autotags":"show_autotags","shared_entity_views":"enabled","magic_view_cache_side":"side_a","magic_view_date_taken_sort":"date_taken","mobile_photo_page":"new_page","curation_tools":"default","gn_upload_icon":"enabled","embedr_v3":"embedr-v3","rebootify-tags":"rebootv2","rebootify-places":"classic","refetch_on_navigate":"enabled","share_modal_restyle":"enabled","signup_download_modal_test":"enabled","csp_violations_test":"enforcement","enable_album_sort_on_reboot":"disabled","flickvr":"enabled","follow_spam":"disabled","tumblr_embed_share":"enabled","mini_signup_footer":"enabled_avatar_cancellable","camera_roll_preview":"no-cr-preview","photoscore_rank_in_search":"enable_photoscore_rank","buy_button_tests":"licenseButton","photo_list_buy_button_tests":"buy","reboot_xhr_lib_tests":"new","reboot_view_loading_tests":"blocking","rebootify_feed":"classic","reboot_notes":"notes","css_rollups":"rollups","html5_video":"video","activitybot":"signups","signed_out_home_page":"optimized","signed_out_home_page_view_counting":"enabled","email_verify":"disabled","similarity_search":"similarity_search_photo_page","rebootify_profile":"rebootwhelp","flickr_reactions":"normal","comment_flagging":"normal","flickr_photo_editor":"disabled","partner_account_banner":"disabled","fluid_404_pages":"enabled","offline_download":"enabled-s3-no-atlas","feed_static_content":"disabled","privacy_footer":"enabled","add_to_curations_views":"disabled","photostream_edit":"enabled","intl_numbers":"enabled","blurb":"enabled","new_photoset_counts":"enabled","wallet":"enabled","newcheckout":"enabledwtrial","new_group_opt_out":"enabled","feedback_modal":"disabled","rebootify_galleries":"classic","continuation_galleries":"disabled","new_cache_groups":"disabled","photo_perm_recheck":"enabled"},"slice":95,"referrer":"default","flipper":{"buckets":true,"reboot_photo_page_optin_type":"forced_in","global-nav-enabled":true,"enable-photopage-autotags-beta-label":true,"enable-license-search":true,"rename-set-to-album":true,"rebootify-groups-list":true,"rebootify-group-home":true,"rebootify-group-pool":true,"rebootify-group-discussion":true,"rebootify-group-discussions-list":true,"rebootify-group-members":true,"enable-scrappy-photo-page":true,"enable-scrappy-notes":true,"enable-scrappy-notes-deleting":true,"enable-scrappy-notes-editing":true,"enable-scrappy-notes-adding":true,"enable-ad-security-malware-removal-header":true,"enable-groups-optout":true,"rebootify-stats":1,"enable-shared-entity-view":true,"browser-upgrade-interstitial":true,"zoom-proxy-prefix":"","enable-hover-account-menu":true,"enable-groups-discussion-optout":true,"enable-search-optout":true,"enable-max-editing-limit":true,"enable-payouts":true,"native-sharing":true,"enable-album-download":true,"enable-just-your-album-download":true,"search-tiles":true,"search-exclude-people":true,"evict-models-on-navigate":true,"enable-viewer-nsid-check":true,"enable-new-pro":true,"enable-pro-badge":1,"enable-new-empty-state-pages":1,"upload-in-cameraroll":1,"enable-people-groups":true,"enable_secure_redirect":true,"enable-slender-advanced-search":true,"enable-full-share-entity-page-rendering-for-bots":true,"enable-embedr-in-share":true,"enable-embedr-in-albums":true,"enable-non-blocking-css":true,"enable-shared-entity-download":true,"enable-new-mobile-photo-page":1,"enable-album-pagination":true,"enable-cedexis-beacon":true,"rebootify-tags":true,"enable-signed-out-cta-test":true,"enable-signed-out-download-cta-test":true,"enable-mini-sign-up-footer":true,"mini-signup-footer-avatar":true,"mini-signup-footer-cancellable":true,"enable-tag-page-link-on-photo-page":true,"enable-share-restyle":true,"enable-vr":true,"enable-vr-landing":true,"enable-static-tags-data":true,"enable-healthjs-beaconing":true,"enable-reboot-group-invite-modal":true,"enable-tumblr-embed-share":true,"enable-signed-out-commenting":true,"enable-resource-performance-timing":true,"enable-hosted-fields":true,"enable-v2-tags":true,"enable-v2-public-searches":true,"disable-uploadr-ads":true,"enable-pro-2016-redesign":true,"buy-button-in-photolist":true,"enable-mocking-pro":"0","enable-pro-only-desktop-uploadr":true,"enable-adobe-discount":true,"enable-lighthouse-and-rapid-performance-beaconing":true,"enable-xhr-lib-for-client-xhrs":true,"enable-always-bind-mouse-events-zoom-view":true,"enable-developer-panel":true,"enable-enhanced-mpp-tools":true,"enable-similarity-search":true,"enable-similarity-search-from-photo-page":true,"enable-similarity-search-safety":true,"enable-adobe-2017-april1-terms":true,"enable-fluid-error-pages":true,"enable-feed-banner-ad":true,"enable-privacy-footer":true,"enable-offline-downloadr":true,"enable-photostream-edit":true,"enable-blurb-landing-page":true,"enable-blurb-photobooks-links":true,"enable-intl-numbers":true,"enable-top-25-sohp-2017":true,"enable-wallet-new-payment-methods":true,"enable-simplified-checkout":true,"enable-pro-trial-checkout-page-changes":true,"enable-trial-checkout":true,"enable-2018-tos":true},"lang":"en-US"},
				routeTiming: 0,
				routeConfig: {"module":"home-route","path":"\/","public":true}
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
					var isUnsupportedBrowser = !!document.getElementById('banner-unsupported-browser-bc');
		
					if (isUnsupportedBrowser) {
						sendRequest('flickr.hermes.clientapp.unsupportedbrowserinitfail', 'client app init fail on unsupported browser');
						beaconError('Client app failure on unsupported browser: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
						beaconHealth();
					} else {
						sendRequest('flickr.hermes.clientapp.initfail', 'client app init fail');
						beaconError('Client app failure: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
						beaconHealth();
		
					}
				} catch (e) {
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
		
					Y.use('client-app', 'sohp-slideshow-view', 'sohp-slideshow-photo-models',  useSuccess);
		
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
	
			app.yui.use('client-app', 'sohp-slideshow-view', 'sohp-slideshow-photo-models',  useSuccess);