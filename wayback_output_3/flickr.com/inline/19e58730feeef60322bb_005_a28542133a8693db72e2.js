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
					params: {"isOwner":false,"UA":{"isBot":true,"isSharingBot":false,"isUnsupportedBrowser":false,"isMobileBrowser":false,"isMobileOrTablet":false,"isFacebook":false,"isReallyUnsupportedBrowser":false,"os":"","isWebview":false,"isGooglePageSpeedMobile":false,"isGooglePageSpeedDesktop":false},"isMobile":false},
					spaceId: 792600582
				},
				modelExport: {"legend":[],"main":{"sohp-slideshow-photo-models":[{"_flickrModelRegistry":"sohp-slideshow-photo-models","photoList":[{"id":"34319591242","title":"say goodbye...","userName":"Iwona Podlasinska","photoUrl":"photos\/iwonapodlasinska\/38054858802","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/1-SayGoodbye-IwonaPodlasinska.jpg"},{"id":"32033888625","title":"The Elephant Walks at Night","userName":"Wayne Pinkston","photoUrl":"photos\/70992083@N07\/32033888625","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/2-TheElephantWalksAtNight-WaynePinkston.jpg"},{"id":"36545779865","title":"Light of Glory","userName":"icemanphotos","photoUrl":"photos\/42957889@N05\/36545779865","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/3-LightofGlory-icemanphotos.jpg"},{"id":"31812080833","title":"Slipping Away","userName":"Jerry Fryer","photoUrl":"photos\/113231763@N07\/31812080833","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/4-SlippingAway-JerryFryer.jpg"},{"id":"31349554603","title":"Finally","userName":"nils stefan püschel","photoUrl":"photos\/109417155@N07\/31349554603","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/5-Finally-NilsStefanPuschel.jpg"},{"id":"31983881811","title":"Mi fuego","userName":"Albert Dros","photoUrl":"photos\/albertdros\/33589584740","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/6-MiFuego-AlbertDros.jpg"},{"id":"32342543326","title":"Eekhoorn \/ Red squirrel \/ Écureuil","userName":"Gladys Klip","photoUrl":"photos\/84179858@N06\/32342543326","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/7-RedSquirrel-GladysKlip2.jpg"},{"id":"32827256931","title":"Stairway to heaven","userName":"Koen Jacobs","photoUrl":"photos\/96039744@N08\/32827256931","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/8-StairwaytoHeaven-KoenJacobs2.jpg"},{"id":"33662312735","title":"***","userName":"Elena Shumilova","photoUrl":"photos\/75571860@N06\/33662312735","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/9-Untitled-ElenaShumilova.jpg"},{"id":"32057235240","title":"Big and bigger","userName":"Chris Frank","photoUrl":"photos\/chrisnaton\/34880385211","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/10-BigandBigger-ChrisFrank.jpg"},{"id":"32936864910","title":"Milky Way over Harvey Dam, Western Australia","userName":"inefekt69","photoUrl":"photos\/23409752@N08\/32936864910","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/11-MilkyWayOverHarveyDam-inefekt69.jpg"},{"id":"32472422561","title":"Mont Saint-Michel puddle mirrored","userName":"Loïc Lagarde","photoUrl":"photos\/32553078@N08\/32472422561","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/12-MontSaintMichelPuddleMirrored-LoicLagarde.jpg"},{"id":"33944129722","title":"Braving the Weather","userName":"Max Gor","photoUrl":"photos\/50416730@N00\/33944129722","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/13-BravingTheWeather-MaxGor.jpg"},{"id":"33593348660","title":"Oh oooooh!","userName":"Salah Baazizi","photoUrl":"photos\/11241265@N04\/33593348660","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/14-Ohoooooh-SalahBaazizi2.jpg"},{"id":"35456881653","title":"Vestrahorn Islande","userName":"RUFF Etienne","photoUrl":"photos\/95403249@N06\/35456881653","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/15-VestrahornIslande-RuffEtienne.jpg"},{"id":"32323873402","title":"Aurora borealis","userName":"Jonathan Le Borgne","photoUrl":"photos\/111919763@N07\/32323873402","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/16-AuroraBorealis---JonathanLeBorgne.jpg"},{"id":"31779220804","title":"Solitude","userName":"Ania Tuzel Photography","photoUrl":"photos\/54086289@N03\/31779220804","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/17-Solitude-AniaTuzelPhotography.jpg"},{"id":"34943640193","title":"Hallstatt Residential","userName":"Hans-Peter Deutsch","photoUrl":"photos\/78918407@N08\/34943640193","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/18-HallstattResidential-HansPeterDeutsch.jpg"},{"id":"32046262091","title":"Lion City","userName":"Alexander Lauterbach","photoUrl":"photos\/blueminds\/33875114652","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/19-LionCity-AlexanderLauterbach.jpg"},{"id":"31624477363","title":"flow","userName":"Paul","photoUrl":"photos\/86832534@N03\/31624477363","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/20-Flow-Paul.jpg"},{"id":"31340603494","title":"Winter Fairytale","userName":"Achim Thomae","photoUrl":"photos\/40252249@N00\/31340603494","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/21-WinterFairytale-ArchimTomae.jpg"},{"id":"32116715896","title":"An attempt to convey cold","userName":"Brad Eide","photoUrl":"photos\/58071954@N08\/32116715896","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/22-AnAttempttoConveyCold-BradEide.jpg"},{"id":"32016882671","title":"Epiphany","userName":"Sapna Reddy","photoUrl":"photos\/66041906@N05\/32016882671","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/23-Epiphany-SapnaReddy.jpg"},{"id":"32028811530","title":"Melancholia","userName":"Alicja Zmysłowska","photoUrl":"photos\/110044247@N08\/32028811530","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/24-Melancholia-AlicjaZmyslowska.jpg"},{"id":"33638036605","title":"Lookkk deeeply into my eyes....","userName":"Earl Reinink","photoUrl":"photos\/45523282@N07\/33638036605","url":"https:\/\/s.yimg.com\/uy\/build\/images\/sohp\/2017\/25-Lookkkdeeeplyintomyeyes-EarlReinink.jpg"}],"id":"1"}]},"version":"cyclical-json@2.1.3"},
				auth: auth,
				reqId: reqId,
				params: {"bucket":43,"normalizedProtocol":"https","buckets":{"photo_page":"scrappy_beta_signed_out","https_all":"ssl_redirect_enabled","search_page":"unified_page_plus","photostream_page":"reboot","albums_page":"reboot","favorites_page":"reboot","groups_page":"reboot_groups_members","explore_page":"reboot","celeb_search":"celeb_search","advanced_search_page":"unified_page_redesign","unified_groups_search_page":"unified_page_redesign","unified_people_search_page":"unified_page_redesign","android_ads":"no_ad","zoom":"zoom","enable_wallart":"no_wallart_group","enable_subscription_discounts":"enabled","enable_personalized_group_recommendations":"coldstart_no_perso","rebuild_photo_count_star_photo_search_shard":"disabled","enable_aggregation":"no_agg_group","camera_roll":"show_cameraroll_with_download_magic_youmenu_onboarding_and_warning","embedr_v2":"embedr_v1","lh_edge_pod":"normal","native_sharing":"native_sharing","autosync_notifications":"autosync_pn_off","new_stats":"new_stats","public_domain":"public_domain_enabled","feed_reskin":"reskin","autotags_mdbm":"current","windows_uploader":"show_banner","photo_page_autotags":"show_autotags","shared_entity_views":"enabled","magic_view_cache_side":"side_a","magic_view_date_taken_sort":"date_taken","mobile_photo_page":"new_page","curation_tools":"default","gn_upload_icon":"enabled","embedr_v3":"embedr-v3","rebootify-tags":"rebootv2","rebootify-places":"classic","refetch_on_navigate":"enabled","share_modal_restyle":"enabled","signup_download_modal_test":"enabled","csp_violations_test":"enforcement","enable_album_sort_on_reboot":"disabled","flickvr":"enabled","follow_spam":"disabled","tumblr_embed_share":"enabled","mini_signup_footer":"enabled_avatar_cancellable","camera_roll_preview":"no-cr-preview","photoscore_rank_in_search":"enable_photoscore_rank","buy_button_tests":"buyButton","photo_list_buy_button_tests":"buy","reboot_xhr_lib_tests":"new","reboot_view_loading_tests":"blocking","rebootify_feed":"classic","reboot_notes":"notes","css_rollups":"rollups","html5_video":"video","activitybot":"signups","signed_out_home_page":"optimized","signed_out_home_page_view_counting":"enabled","email_verify":"disabled","similarity_search":"similarity_search_photo_page","rebootify_profile":"rebootwhelp","flickr_reactions":"normal","comment_flagging":"normal","flickr_photo_editor":"disabled","partner_account_banner":"disabled","fluid_404_pages":"enabled","offline_download":"disabled","feed_static_content":"disabled","privacy_footer":"enabled","add_to_curations_views":"disabled","photostream_edit":"enabled","intl_numbers":"enabled","blurb":"enabled","new_photoset_counts":"enabled","wallet":"enabled","new_group_opt_out":"enabled","feedback_modal":"disabled","rebootify_galleries":"classic","continuation_galleries":"disabled"},"slice":71,"referrer":"default","flipper":{"buckets":true,"reboot_photo_page_optin_type":"forced_in","global-nav-enabled":true,"enable-photopage-autotags-beta-label":true,"enable-license-search":true,"rename-set-to-album":true,"rebootify-groups-list":true,"rebootify-group-home":true,"rebootify-group-pool":true,"rebootify-group-discussion":true,"rebootify-group-discussions-list":true,"rebootify-group-members":true,"enable-scrappy-photo-page":true,"enable-scrappy-notes":true,"enable-scrappy-notes-deleting":true,"enable-scrappy-notes-editing":true,"enable-scrappy-notes-adding":true,"enable-ad-security-malware-removal-header":true,"enable-groups-optout":true,"rebootify-stats":1,"enable-shared-entity-view":true,"browser-upgrade-interstitial":true,"zoom-proxy-prefix":"","enable-hover-account-menu":true,"enable-groups-discussion-optout":true,"enable-search-optout":true,"enable-max-editing-limit":true,"enable-payouts":true,"native-sharing":true,"enable-album-download":true,"enable-just-your-album-download":true,"search-tiles":true,"search-exclude-people":true,"evict-models-on-navigate":true,"enable-viewer-nsid-check":true,"enable-new-pro":true,"enable-pro-badge":1,"enable-new-empty-state-pages":1,"upload-in-cameraroll":1,"enable-people-groups":true,"enable_secure_redirect":true,"enable-slender-advanced-search":true,"enable-full-share-entity-page-rendering-for-bots":true,"enable-embedr-in-share":true,"enable-embedr-in-albums":true,"enable-non-blocking-css":true,"enable-shared-entity-download":true,"enable-new-mobile-photo-page":1,"enable-album-pagination":true,"enable-cedexis-beacon":true,"rebootify-tags":true,"enable-signed-out-cta-test":true,"enable-signed-out-download-cta-test":true,"enable-mini-sign-up-footer":true,"mini-signup-footer-avatar":true,"mini-signup-footer-cancellable":true,"enable-tag-page-link-on-photo-page":true,"enable-share-restyle":true,"enable-vr":true,"enable-vr-landing":true,"enable-static-tags-data":true,"enable-healthjs-beaconing":true,"enable-reboot-group-invite-modal":true,"enable-tumblr-embed-share":true,"enable-signed-out-commenting":true,"enable-resource-performance-timing":true,"enable-hosted-fields":true,"enable-v2-tags":true,"enable-v2-public-searches":true,"disable-uploadr-ads":true,"enable-pro-2016-redesign":true,"buy-button-in-photolist":true,"enable-mocking-pro":"0","enable-pro-only-desktop-uploadr":true,"enable-adobe-discount":true,"enable-lighthouse-and-rapid-performance-beaconing":true,"enable-xhr-lib-for-client-xhrs":true,"enable-always-bind-mouse-events-zoom-view":true,"enable-developer-panel":true,"enable-enhanced-mpp-tools":true,"enable-similarity-search":true,"enable-similarity-search-from-photo-page":true,"enable-similarity-search-safety":true,"enable-adobe-2017-april1-terms":true,"enable-fluid-error-pages":true,"enable-feed-banner-ad":true,"enable-privacy-footer":true,"enable-photostream-edit":true,"enable-blurb-landing-page":true,"enable-blurb-photobooks-links":true,"enable-intl-numbers":true,"enable-top-25-sohp-2017":true},"lang":"en-US"},
				routeTiming: 1,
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