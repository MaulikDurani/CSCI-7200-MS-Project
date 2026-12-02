var comboRetry = 0,	
		    initOk = false,	
		    clientAppVerifier,	
		    clientAppTimeLimit = 7 * 1000; 
	
		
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
		
		var initFcn = function(Y) {
		
			Y.ClientApp.init({
				initialView: {
					name: 'sohp-slideshow-sohp-e-view',
					params: {"whichTabIsActiveOnRender":"none","isOwner":false,"UA":{"isBot":true,"isSharingBot":false,"isUnsupportedBrowser":false,"isMobileBrowser":false,"isMobileOrTablet":false,"isFacebook":false,"isReallyUnsupportedBrowser":false,"os":"","isWebview":false,"isGooglePageSpeedMobile":false,"isGooglePageSpeedDesktop":false,"isEdge":false,"isOldWindows":false},"isMobile":false,"adConfig":{"billboard":[{"desc":"feed_billboard","name":"\/21833886396\/Flickr_FeedBillboard_Desktop_970x250","ad_div":"gpt-feed-billboard","ad_unit_desktop":"\/21833886396\/Flickr_Feed_Desktop_Leaderboard","ad_unit_mobile":"\/21833886396\/Flickr_Feed_Mobile_Leaderboard","ad_sizes":[{"ad_width":970,"ad_height":250}]}],"feed":[{"desc":"feed_card_A","name":"\/21833886396\/Flickr_FeedCard_A_Desktop_300x250","ad_div":"gpt-feed-card-a","ad_unit_desktop":"\/21833886396\/Flickr_FeedCard_A_Desktop_300x250","ad_unit_mobile":"\/21833886396\/Flickr_FeedCard_A_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]},{"desc":"feed_card_B","name":"\/21833886396\/Flickr_FeedCard_B_Desktop_300x250","ad_div":"gpt-feed-card-b","ad_unit_desktop":"\/21833886396\/Flickr_FeedCard_B_Desktop_300x250","ad_unit_mobile":"\/21833886396\/Flickr_FeedCard_B_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]},{"desc":"feed_card_C","name":"\/21833886396\/Flickr_FeedCard_C_Desktop_300x250","ad_div":"gpt-feed-card-c","ad_unit_desktop":"\/21833886396\/Flickr_FeedCard_C_Desktop_300x250","ad_unit_mobile":"\/21833886396\/Flickr_FeedCard_C_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]},{"desc":"feed_card_D","name":"\/21833886396\/Flickr_FeedCard_D_Desktop_300x250","ad_div":"gpt-feed-card-d","ad_unit_desktop":"\/21833886396\/Flickr_FeedCard_D_Desktop_300x250","ad_unit_mobile":"\/21833886396\/Flickr_FeedCard_D_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]},{"desc":"feed_card_E","name":"\/21833886396\/Flickr_FeedCard_E_Desktop_300x250","ad_div":"gpt-feed-card-e","ad_unit_desktop":"\/21833886396\/Flickr_FeedCard_E_Desktop_300x250","ad_unit_mobile":"\/21833886396\/Flickr_FeedCard_E_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]},{"desc":"feed_card_F","name":"\/21833886396\/Flickr_FeedCard_F_Desktop_300x250","ad_div":"gpt-feed-card-f","ad_unit_desktop":"\/21833886396\/Flickr_FeedCard_F_Desktop_300x250","ad_unit_mobile":"\/21833886396\/Flickr_FeedCard_F_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]},{"desc":"feed_sidebar","ad_unit_desktop":"\/21833886396\/Flickr_FeedSidebar_Desktop","ad_unit_mobile":"\/21833886396\/Flickr_FeedSidebar_Mobile","ad_sizes":[{"ad_width":300,"ad_height":250}]}],"interstitials":[{"desc":"photopage","name":"\/21833886396\/Flickr_PhotoStream_Desktop_Multi","ad_div":"gpt-photostream-interstitial","ad_unit_desktop":"\/21833886396\/Flickr_PhotoStream_Desktop_Multi","ad_unit_mobile":"\/21833886396\/Flickr_PhotoStream_Mobile_Multi","ad_sizes":[{"ad_width":300,"ad_height":250},{"ad_width":970,"ad_height":250}],"ad_timer_start_value":5}],"photopage":[{"desc":"photopage-card","name":"\/21833886396\/gpt-photopage-card","ad_div":"div-gpt-ad-1573174822139-0","ad_unit_desktop":"\/21833886396\/Flickr_PhotoPage_Desktop_Sidebar","ad_unit_mobile":"\/21833886396\/Flickr_PhotoPage_Mobile_300x250","ad_sizes":[{"ad_width":300,"ad_height":250}]}],"search":[{"desc":"marquee-search","ad_unit_desktop":"\/21833886396\/Flickr_Search_Desktop","ad_unit_mobile":"\/21833886396\/Flickr_Search_Mobile","ad_sizes":[{"ad_width":300,"ad_height":250},{"ad_width":970,"ad_height":250}]}]}},
					spaceId: 792600582
				},
				modelExport: {"legend":[],"main":{"sohp-slideshow-photo-models":[{"_flickrModelRegistry":"sohp-slideshow-photo-models","photoList":[{"id":"33131928268","title":"undeniable dilemma","userName":"Koen Jacobs","photoUrl":"\/photos\/marikoen\/33425922658\/","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/koen_jacobs_undeniable_dilemma.jpg"},{"id":"32464340707","title":"Untitled","userName":"Kristina Makeeva","photoUrl":"\/photos\/23502952@N03\/32464340707","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Kristina Makeeva_Untitled.jpg"},{"id":"48680180151","title":"in the city of nomads..","userName":"Elena Shumilova","photoUrl":"\/photos\/75571860@N06\/48680180151","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Elena_Shumilova_City_Of_Nomads.jpg"},{"id":"48759596371","title":"Balance","userName":"Jessica Drossin","photoUrl":"\/photos\/20610802@N04\/48759596371","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Jessica_Drossin_Balance.jpg"},{"id":"46602943461","title":"K I S S • T H E • P A W S","userName":"Audrey Bellot","photoUrl":"\/photos\/147016681@N04\/46602943461","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Audrey_Bellot_Kiss_the_paws.jpg"},{"id":"33082570548","title":"Sharpless 308 (the Dolphin Nebula)","userName":"Martin Heigan","photoUrl":"\/photos\/97303475@N00\/33082570548","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Martin_Heigan_Sharpless_308_Dolphin_Nebula.jpg"},{"id":"32249620217","title":"USS John F. Kennedy","userName":"Claire Gentile","photoUrl":"\/photos\/77892185@N03\/32249620217","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Claire Gentile_USSJohnFKennedy.jpg"},{"id":"46213449635","title":"Wintery Wave - Tête-de-Ran - Switzerland","userName":"Guillaume Kaufmann","photoUrl":"\/photos\/128294308@N05\/46213449635","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Guillaume_Kaufmann_Wintery_Wave_Tete_de_Ran_Switzerland.jpg"},{"id":"31914255397","title":"Pure Magic","userName":"Alex Noriega","photoUrl":"\/48512944@N04\/31914255397","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Alex_Noriega_Pure_Magic.jpg"},{"id":"46411415555","title":"Sakrisøy Dreams","userName":"Ramón M. Covelo","photoUrl":"\/photos\/23744757@N00\/46411415555","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Ramon_Covelo_Sakrisoy Dreams.jpg"},{"id":"46362043504","title":"Snowy Owl (Explored 2-13-19)","userName":"Tom Ingram","photoUrl":"\/photos\/77052415@N06\/46362043504","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Snowy_Owl_Tom_Ingram.jpg"},{"id":"46859688531","title":"Hobby...","userName":"Jeff Lack","photoUrl":"\/photos\/64534310@N07\/46859688531","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Jeff_Lack_Hobby.jpg"},{"id":"47036840464","title":"Resurrect","userName":"Jesse Moran","photoUrl":"\/photos\/34246126@N06\/47036840464","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Jesse_Moran_Resurrect.jpg"},{"id":"33029359778","title":"The landing","userName":"monte stinnett","photoUrl":"\/photos\/10113436@N02\/33029359778","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Monte_Stinnett_The_Landing.jpg"},{"id":"47733551991","title":"Dune Light","userName":"Jim Patterson","photoUrl":"\/photos\/59728669@N00\/47733551991","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Jim_Patterson_Dune_Light.jpg"},{"id":"31776091377","title":"Chocolate Mountains","userName":"Perez Alonso Photograph","photoUrl":"\/photos\/31052408@N04\/31776091377","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Perez_Alonso Photography_Chocolate_Mountains.jpg"},{"id":"39682607563","title":"Short-Eared Owl - Those eyes will follow you around the room","userName":"Ann and Chris","photoUrl":"\/photos\/145783492@N07\/39682607563","url":"https:\/\/combo.staticflickr.com\/ap\/build\/images\/sohp\/2019-top-25\/Ann_and_Chris_Short_Eared_Owl.jpg"}],"id":"1"}]},"version":"cyclical-json@2.1.3"},
				auth: auth,
				reqId: reqId,
				params: {"bucket":35,"protocol":"https","buckets":{"photo_page":"scrappy_beta_signed_out","https_all":"ssl_redirect_enabled","search_page":"unified_page_plus","photostream_page":"reboot","albums_page":"reboot","favorites_page":"reboot","groups_page":"reboot_groups_members","explore_page":"reboot","celeb_search":"celeb_search","advanced_search_page":"unified_page_redesign","unified_groups_search_page":"unified_page_redesign","unified_people_search_page":"unified_page_redesign","android_ads":"no_ad","zoom":"zoom","enable_wallart":"no_wallart_group","enable_subscription_discounts":"enabled","enable_personalized_group_recommendations":"coldstart_no_perso","rebuild_photo_count_star_photo_search_shard":"disabled","enable_aggregation":"no_agg_group","embedr_v2":"embedr_v1","lh_edge_pod":"normal","native_sharing":"native_sharing","autosync_notifications":"autosync_pn_off","new_stats":"new_stats","public_domain":"public_domain_enabled","feed_reskin":"reskin","autotags_mdbm":"current","photo_page_autotags":"show_autotags","shared_entity_views":"enabled","magic_view_cache_side":"side_a","magic_view_date_taken_sort":"date_taken","mobile_photo_page":"new_page","curation_tools":"default","gn_upload_icon":"enabled","embedr_v3":"embedr-v3","rebootify-tags":"rebootv1","rebootify-places":"classic","refetch_on_navigate":"enabled","signup_download_modal_test":"enabled","csp_violations_test":"enforcement","enable_album_sort_on_reboot":"disabled","flickvr":"enabled","follow_spam":"disabled","tumblr_embed_share":"enabled","mini_signup_footer":"control","camera_roll_preview":"no-cr-preview","photoscore_rank_in_search":"enable_photoscore_rank","buy_button_tests":"licenseButton","photo_list_buy_button_tests":"buy","reboot_xhr_lib_tests":"new","reboot_view_loading_tests":"blocking","rebootify_feed":"classic","reboot_notes":"notes","css_rollups":"rollups","html5_video":"video","signed_out_home_page":"optimized","signed_out_home_page_view_counting":"enabled","email_verify":"disabled","similarity_search":"disabled","rebootify_profile":"rebootwhelp","flickr_reactions":"normal","comment_flagging":"normal","flickr_photo_editor":"disabled","partner_account_banner":"disabled","offline_download":"enabled-aws-batch","thorn_moderation-videos":"disable-thorn","thorn_moderation_photos":"enable-thorn","feed_static_content":"disabled","privacy_footer":"enabled","add_to_curations_views":"enabled","photostream_edit":"enabled","digitalriver":"prodandrealorder","digitalrivercors":"disabled","checkout":"production","btdrmigration":"optinchargeimmediately","btdrmigrationzerodollar":"disabled","new_group_opt_out":"enabled","feedback_modal":"disabled","rebootify_galleries":"rebootnewlimitbanner","continuation_galleries":"disabled","new_cache_groups":"disabled","photo_perm_recheck":"enabled","gdpr_data_request_ui":"enabled","xmen_double_writes":"disabled","legacy_pro_badge":"enabled","all_pros_unlimited_storage":"enabled","refencing_properk_updates":"enabled","refencing_announcement":"enabled","refencing_announcement_banner":"enabled","gift_pro":"enabled","deprecate_partner_pros":"enabled","new_user_account_card":"enabledwclassic","upload-blocking":"enabled","enable-adobe-analytics":"enabled","enable-fb-pixel-analytics":"enabled","xmen_video_uploads":"enabled","enable_footer_help_link_move":"disabled","enable_bulk_license_change_blocking":"enabled","dynamo_read":"enabled","identity_site":"login_picker","limited_time_pro_text":"disabled","backfill_photos_count_license_0":"disabled","sohp-A-B-C-Test":"E","dedup_web_uploadr":"disabled","enable_thanos_overlay":"enabledv2","use_AWS_DB_for_APIs":"disabled","disable_memcache_use":"disabled","db_latency_testing_timings":"disabled","bypass_cerb":"disabled","enable_psylocke":"disabled","enable_forced_migration":"disabled","enable_print_service":"enabled","enable_gh_jobs_page":"enabled","enable_create_groups":"enabled","enable_aws_account_search":"enabled","enable_aws_photo_search":"enabled","enable_aws_group_search":"enabled","enable_aws_group_discussion_search":"enabled","enable_aws_forums_search":"enabled","enable_events_page":"enabled","enable_black_friday_banner_campaign":"enabled","enable_new_notifications":"disabled","enable_read_new_notifications":"disabled","enable_push_notifications":"enabled","enable_navigator_share":"enabled","enable_sift_explore_photo_workflow":"disabled","enable_notifications_refactor":"disabled","enable_2020_new_notifications":"disabled","enable_prebid_ads":"enabled","enable_explore_v2":"disabled","enable_feed_2020":"disabled","enable_smugmug_perks":"disabled","enable_public_prints":"disabled","enable_ad_interstitial_timer":"enabled","enable_spam_urls":"enabled","enable_search_page_ads":"enabled","enable_photo_editor_v4":"disabled","enable_search_saved_queries":"disabled","enable_saved_searches":"disabled","enable_custom_text_parser":"disabled","enable_new_feed_trim":"disabled","enable_cookie_consent":"disabled","enable_cookie_consent_trustarc_testing":"disabled","enable_photo_page_comments_component":"disabled","enable_upload_notifications":"disabled","enable_stripe_for_gift_pro":"enabled_live","enable_stripe_for_subscriptions":"disabled","enable_alt_fave_ui_tests":"animated","bot_throttle":"block-googlebot","enable_settings_notifications_page":"disabled","enable_group_menu_tools":"disabled"},"slice":89,"referrer":"default","flipper":{"buckets":true,"reboot_photo_page_optin_type":"forced_in","rebootify-groups-list":true,"rebootify-group-home":true,"rebootify-group-pool":true,"rebootify-group-discussion":true,"rebootify-group-discussions-list":true,"rebootify-group-members":true,"enable-scrappy-photo-page":true,"enable-scrappy-notes":true,"enable-scrappy-notes-deleting":true,"enable-scrappy-notes-editing":true,"enable-scrappy-notes-adding":true,"enable-ad-security-malware-removal-header":true,"enable-groups-optout":true,"rebootify-stats":1,"browser-upgrade-interstitial":true,"enable-hover-account-menu":true,"enable-groups-discussion-optout":true,"enable-search-optout":true,"enable-max-editing-limit":true,"enable-payouts":true,"native-sharing":true,"enable-album-download":true,"enable-just-your-album-download":true,"search-tiles":true,"search-exclude-people":true,"evict-models-on-navigate":true,"enable-viewer-nsid-check":true,"enable-pro-badge":1,"enable-people-groups":true,"enable-slender-advanced-search":true,"enable-full-share-entity-page-rendering-for-bots":true,"enable-embedr-in-albums":true,"enable-non-blocking-css":true,"enable-shared-entity-download":true,"enable-new-mobile-photo-page":1,"enable-album-pagination":true,"enable-signed-out-cta-test":true,"enable-signed-out-download-cta-test":true,"enable-tag-page-link-on-photo-page":true,"enable-vr":true,"enable-vr-landing":true,"enable-tumblr-embed-share":true,"enable-signed-out-commenting":true,"enable-resource-performance-timing":true,"disable-uploadr-ads":true,"buy-button-in-photolist":true,"enable-pro-only-desktop-uploadr":true,"enable-adobe-discount":true,"enable-xhr-lib-for-client-xhrs":true,"enable-developer-panel":true,"enable-adobe-2017-april1-terms":true,"enable-photopage-interstitial-ad":true,"enable-photopage-interstitial-ad-for-signedin-free-users":true,"enable-photopage-card-ad":true,"enable-feed-banner-ad":true,"enable-feed-card-ads":true,"rebootify-galleries":true,"enable-megadroparound":true,"enable-privacy-footer":true,"enable-offline-downloadr":true,"enable-photostream-edit":true,"enable-top-25-sohp-2017":true,"enable-2018-tos":true,"enable-adobe-analytics":true,"enable-gdpr-data-request":true,"enable-digital-river":true,"enable-sift-hermes-beacon":true,"enable-payment-methods":true,"featured-gallery-banners":true,"enable-2018-user-account-card":true,"enable-pro-badge-toggle":true,"enable-gift-pro":true,"enable-upload-blocking":true,"enable-upload-limit-messages":true,"disable-bulk-license-changes":true,"enable-sohp-A-B-C-Test":"E","enable-photo-prints":true,"enable-photo-prints-prod-url":true,"enable-mega-limit-overlay":true,"enable-gh-jobs-page":true,"enable-prints-page":true,"enable-events-page":true,"enable-group-creation":true,"enable-braintree-migration-banner":true,"enable-braintree-migration-messaging":true,"enable-two-step-zoom":true,"enable-navigator-share":true,"enable-prebid-ads":true,"enable-ad-timer-lock":true,"enable-snowplow-tracking":true,"enable-search-ads":true,"enable-stripe-live":true,"enable-alt-fave-style":"animated","enable-googlebot-throttle":true},"lang":"en-US"},
				routeTiming: 0,
				routeConfig: {"module":"home-route","path":"\/","public":true}
			})
		
			.then(function() {
				clearTimeout(clientAppVerifier);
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
					} else {
						sendRequest('flickr.hermes.clientapp.initfail', 'client app init fail');
						beaconError('Client app failure: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
					}
				} catch (e) {
					sendRequest('flickr.hermes.clientapp.initfail', 'client app init fail');
					beaconError('Client app failure: ' + (ex && ex.message ? ex.message : ex), window.location.href, ex);
		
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
		
					Y.use('client-app', 'sohp-slideshow-sohp-e-view', 'sohp-slideshow-photo-models',  useSuccess);
		
				} else {
		
					if (typeof console !== 'undefined' && console.error) {
						console.error('There was an error loading client modules: ' + status.msg);
					}
		
					if (sendRequest) {
						sendRequest('flickr.hermes.clientapp.modulefail', 'client app module loading fail');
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
				}
			}, clientAppTimeLimit);
	
			app.yui.use('client-app', 'sohp-slideshow-sohp-e-view', 'sohp-slideshow-photo-models',  useSuccess);