(function() {
    if (localStorage.getItem('userId') && (localStorage.getItem('userId') !== String(0))) {
        ["videoplayer_auth_token"].forEach((configKey) => {
            Object.keys(sessionStorage).forEach((key) => {
                if (key.includes(configKey)) {
                sessionStorage.removeItem(key);
                }
            });
        });

        ["videoplayer_auth_token","6363684:vkui-common:auth"].forEach((configKey) => {
            Object.keys(localStorage).forEach((key) => {
                if (key.includes(configKey)) {
                localStorage.removeItem(key);
                }
            });
        });
    }
})();
window.vk = {
  ads_rotate_interval: 120000,
  al: parseInt('3') || 4,
  id: 0,
  sex: 0,
  intnat: '1' ? true : false,
  host: 'vk.ru',
  __domain: 'vk.ru',
  loginDomain: 'https://login.vk.ru/',
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=94f96a22fe56a79e33&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1718798799,"hash":"X2s9M5LTzHwKqbLnGk0KACMYCG5QYO9pCrNFzs1BXDo","reloadVersion":18},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 21092482303,
  stDomains: 0,
  stDomain: 'https://st6-20.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 32848,
  loginscheme: 'https',
  ip_h: '94f96a22fe56a79e33',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1718798799,
  tz: 10800,
  vcost: 7,
  time: [2024, 6, 19, 15, 6, 39],
  sampleUser: -1, spentLastSendTS: new Date().getTime(),
  a11y: 0,
  statusExportHash: '',
  audioAdsConfig: {"_":"_"},
  longViewTestGroup: "every_view",
  cma: 1,
  lpConfig: {
    enabled: 0,
    key: '',
    ts: 0,
    url: '',
    lpstat: 0,
    sseUrl: 'https://papi.vk.ru/pushsse/ruim'
  },

  pr_tpl: "<div class=\"pr %cls%\" id=\"%id%\"><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><\/div>",
  push_hash: '26f54168cc273d0163',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"send_navigation_stats_in_spa":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"mini_apps_share_enrich_web":1,"mini_apps_send_stat_arguments_bridge_events":1,"mini_apps_track_event_extra_call":1,"mini_apps_get_friends_mvk":1,"mini_apps_performance_close_app_empty_event":1,"mini_apps_show_qr_code_title_fix":1,"mini_apps_send_stat_arguments_bridge_events_sdk":1,"mini_apps_sdk_launch":1,"mini_apps_sdk_together_several_modals":1,"mini_apps_sdk_collect_stats":1,"mini_apps_sdk_v2":1,"mini_apps_methods_config":1,"vk_app_notifications_act_to_api":1,"mini_apps_bridge_stats_bridge_log_field":1,"mini_apps_sdk_fix_pay_form":1,"mini_apps_add_color_scheme_to_app_iframe":1,"apps_fix_double_init_js_sdk":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"links_parsing_latin_domain_enabled":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mute_mvk_err_peaks":1,"mini_apps_web_call_api_form_data":1,"stories_web_api":1,"stories_web_acts_to_api_1":1,"stories_web_acts_to_api_2":1,"feed_post_menu_stats":1,"stories_web_best_friends":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"web_narrative_cover_extended_upload":1,"open_app_bridge_event_to_api":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"audio_show_upload_real_error_code":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_use_mvk_client_id":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"sls_search_speed_up":1,"waf_ajax_request_enabled":1,"add_to_menu_event_to_api":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"web_api_fork":1,"profile_enable_album_tabs":1,"owner_content_tabs_active_tab_click_transition":1,"landing_vkpay_form_prod_env":1,"marusia_web_music_stats":1,"music_clear_media_type":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"web_stats_reduce_debounce":1,"web_stats_device_id":1,"donut_event_filter":1,"donut_event_style_fixes":1,"notify_new_events_box":1,"apps_games_catalog_download_games_on_react":1,"apps_games_catalog_download_games_tab":1,"story_reactions_sending_feature_web":1,"profile_unauth_prefetch_web_fix":1,"profile_fix_bad_execute_response":1,"redesign_web_profile_feature":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_request_timeouts_feature":1,"sentry_js_web_request_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"messages_fastchats":1,"messages_reactions_modal":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"apps_games_catalog_my_games_cloud":1,"test_folder_masks":1,"clips_publish_videos_to_clips_web":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"messages_new_empty_dialog_screen":1,"me_fc_message_actions":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"longread_tts_web_player":1,"content_multiaccount_web_feature":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"vmoji_web2_show_share_box":1,"messenger_make_away_link_useful":1,"messages_reactions":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"video_live_comments_from_api":1,"video_fix_load_more_uploaded_videos":1,"video_player_support_new_live_links":1,"video_playlist_page_redesign":1,"video_playlist_page_search":1,"video_card_controls_focus_fix":1,"video_created_playlist_snackbar_bugfix":1,"video_playlist_page_search_scroll_top":1,"video_minimized_player_infinity_loading_bugfix":1,"video_player_hide_settings_before_expand":1,"video_add_to_community_playlist":1,"video_show_group_crop_cover_hint":1,"article_text_drag":1,"article_comments_analytics":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"stickers.ugc":1,"vmoji.promo.avatar_suggestion.promo_counter":1,"dynamic_import_new_sticker_picker_module":1,"new_stickers_modal":1,"stickers_random_pack":1,"avatar_component_refactor_web":1,"adsedit_replace_stories_link_amp":1,"ajax_request_parse_html_error":1,"marusya_web_support_proccess_commands":1,"marusia_send_start_session":1,"marusia_skill_list_new":1,"vkm_widget_attaches":1,"vkm_marusia_chat":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"mini_apps_filter_method_params":1,"mini_apps_duplicate_recommend_modal":1,"games_widescreen_cleanup_body_classlist":1,"webinf_show_force_reload_modal":1,"market_categories_v2":1,"web_market_cta_chat_bot":1,"video_card_added_icon_bugfix":1,"video_bookmarks_renaming_to_watch_later":1,"video_stat_log_show_video_card":1,"video_vars_module_fix":1,"video_can_show_playlist_popover_with_watch_later":1,"video_dashboard_events_logging":1,"video_dashboard_charts_refactoring":1,"video_delete_from_system_playlist":1,"video_legacy_video_card_popover_infinite_scroll":1,"video_legacy_card_removing_from_playlist_bugfix":1,"video_verified_badge_fix":1,"article_tables":1,"article_cover_go_upload":1,"notifications_events_to_api":1,"vkconnect_auth_flat_button_unlock":1,"market_item_review_report_web":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"redesign_user_photos_web_feature":1,"profile_snowballs_web":1,"redesign_user_photos_client_only_mode_web_feature":1,"posting_track_event_count":1,"posting_web_input_stats":1,"web_photostream_virtual":1,"photos_move_in_album_web":1,"posting_hashtags_web":1,"photo_editor_go_upload_web":1,"photo_editor_redesign_web":1,"avatar_cropper_fix":1,"photo_editor_upscale_web":1,"feed_web_early_feed_js":1,"feed_web_async_right_block":1,"web_navigation_listeners":1,"web_navigation_handlers":1,"web_spa_router_check_full_loc_enabled":1,"bugs_redesign_product_catalog":1,"web_spa_router_docs":1,"web_spa_router_docs_on_mobx":1,"web_spa_friends_sameuser_redirect":1,"web_spa_router_friends_check_full_loc_enabled":1,"friends-visible-hidden-header":1,"is_security_settings_hidden":1,"disable_push_equal_history_location":1,"badges_rendering":1,"badges":1,"donut_one_time_payments_users":1,"big_stickers_in_messenger":1,"feed_secondary_attachment_audio_redesign":1,"feed_open_audio_stats_for_react":1,"feed_focus_returner":1,"video_player_track_onestat_errors":1,"video_send_view_history_record":1,"video_player_error_stat_log":1,"video_goods_recognition":1,"group_recommended_tips_web_api_prefetch":1,"redesign_web_catalog_feature":1,"mini_apps_modal_stack_fix":1,"mini_apps_ads_image_aspect_fix":1,"mini_apps_ads_disable_multiple_shows":1,"mini_apps_ads_check_focus_for_banner_update":1,"mini_apps_ads_skip_resize_on_banner_update":1,"mini_apps_ads_banner_redesign":1,"mini_apps_ads_banner_align":1,"mini_apps_ads_banner_hide_fix":1,"mini_apps_ads_requests_fpid":1,"mini_apps_ads_banner_update_use_all_slots":1,"mini_apps_ads_new_sign":1,"web_vitals_inp":1,"friends_list_loading_bugfix":1,"friends_out_requests_loading_bugfix":1,"web_stories-publisher_move-to-api-and-go-upload":1,"web_groups_stories_manage_go_upload_disable":1,"multi_env_supported":1,"web_story_publisher_cover_extended_upload":1,"go_uploader_mini_apps_admin_panel":1,"sentry_log_network_errors":1,"new_frame_transport_eval_sentry_log":1,"ads_light_methods_protection":1,"ads_light_disable_pixel_reininzialization":1,"ads_light_add_fpid_to_request":1,"ads_use_vk_community_video_portrait_4_5":1,"ads_app_form_link_redirect":1,"storage_bridge_events_to_api":1,"search_groups_confirm_disable_safe_search_web2":1,"account_verified_link":1,"logout_save_user_dialog":1,"feed_primary_attachments_carousel_css_transitions":1,"show_follow_button_as_add":1,"client_dev_null_video_uploader_errors":1,"audio_special_project_web":1,"static_manager_dynamic_imports":1,"vkid_api_formatted_execute_response":1,"vkm_fc_composer_new":1,"user_write_vkcom_cua_stats":1,"mini_apps_web_show_images_modal_enabled":1,"unlike_archived_post":1,"audio_page_snippets_tq":1,"audio_my_tracker_web":1,"audio_longtap_web":1,"use_only_black_list_param_to_process_owners":1,"feed_post_track_code_client_web":1,"vkcom_captcha_refresh":1,"vkcom_captcha_resized":1,"unique_adblock_users":1,"mini_apps.web_sdk_community_app_widgets_preview_to_api":1,"mini_apps_save_hash_on_language_change":1,"mini_apps_disable_recommendation_modal_positioning":1,"mini_apps.web_app_get_friends_with_api":1,"mix_friends_followers":1,"wall_postponed_posts_parallel_loading_web":1,"video_modal_refactoring_of_info":1,"video_modal_author_link_bugfix":1,"video_modal_unauth_like_bugfix":1,"video_modal_back_action_fixes":1,"apps_show_app_slides_sheet_no_extra_closes":1,"mini_apps_performance_web":1,"mini_apps_performance_iframe_errors":1,"mini_apps_profile_bridge_fix":1,"mini_apps_send_session_uuid":1,"mini_apps_send_my_tracker_activity":1,"mini_apps_redirect_after_delete_mini_app":1,"mini_apps_send_session_uuid_bridge_events":1,"mini_apps_parse_webview_url_for_launch_ref":1,"mini_apps_hide_loading_app_with_splash_screen":1,"mini_apps_app_friends_tt_react_api":1,"games_js_sdk_use_api":1,"games_send_track_visitor_activity":1,"fixit_links_fix_in_ecomm_item_description":1,"profile_age_mark":1,"primary_attachment_audio_component_and_services_clean_up":1,"feed_content_events_open_post_event_web":1,"feed_content_events_report_web":1,"ft_forbid_toggle_update":1,"search_communities_geo_section_page_enabled":1,"post_click_analytics_int_ext_link_click_web":1,"feed_content_events_expand_web":1,"feed_author_replies_new_reply_fast_web":1,"video_web_similars_nav_screen":1,"web_sw_server_routing":1,"vk_web_app_open_report_form":1,"users_wasm_support":1,"web_mytracker_collect_post_stats":1,"catalog_new_friends_search_nps_triggers":1,"close_triggers_widgets":1,"spam_message_types":1,"cleanup_friends_show_delete_friends_modal":1,"suggest_for_group_mvk":1,"market_community_reviews_friends_web":1,"create_item_form_without_php_act":1,"market_community_reviews_confirm_create_form":1,"market_album_create_photo_by_go_uploader":1,"search_mini_apps_catalog_enabled":1,"search_games_catalog_enabled":1,"search_global_titles_redesign":1,"feed_link_snippet_encoding_fix":1,"search_enable_catalog_search_groups":1,"audio_search_suggestions_api_web":1,"posting_removed_poster_web":1,"search_search_global_client_rendering_only_enabled":1,"vkcom_audio_captcha_enabled":1,"feed_content_events_caption_link_click_web":1,"vkprotect_security_recommendation":1,"wall_posting_share_media_hidden":1,"audio_tooltip_copy_link_web":1,"spamfeed_snackbar_alerts":1,"reports_form_away_link":1,"web_fix_profile_cover_modal_langs":1,"web_profile_avatar_extended_upload":1,"audio_my_music_api_web_enabled":1,"web_profile_cover_extended_upload":1,"group_join_track_event_count":1,"clips_open_direct_link":1,"eager_error_monitoring":1,"search_video_community_catalog":1,"vkidexp_1823_fix_deleted_selector":1,"collect_ttlb":1,"clips_new_dislike_logic_web":1,"redesign_audio_player_tooltip_dislikes_web_enabled":1,"clips_web_my_tracker":1,"strike_system_web_interface_access":1,"clips_web_badges":1,"clips_add_is_short_video_ready_flag_web":1,"search_disable_new_text_parser":1,"add_audio_to_effector_web":1,"audio_recoms_onboarding_entry_points":1,"audio_page_anchor_scroll":1,"search_global_people_catalog":1,"audio_page_add_playlist_spinner":1,"extended_static_loading_errors":1,"web_api_fix_exception":1,"web_api_handle_network_errors":1,"web_api_token_fetch_retry":1,"react_layers_render":1,"support_reading_new_rate":1,"mass_claim_geo_walls":1,"search_subscriptions_management_modal":1},
  ex: [],
  acl: [],
  cfg: {"nft_profile_content_count":15,"error_monitoring_config":{"beforeSend":{"custom":true,"local":true,"unloading":true},"breadcrumbsLimit":5,"dsn":"https:\/\/09ea366a0eb4412aaa815a831a5686a8@stacks.vk-portal.net\/25","ignore":{"errors":{"base":true,"custom":true,"emergency":["AdBlock abort-on-property-read"],"recommended":true},"urls":{"custom":true,"recommended":true}},"integrations":{"AlreadySent":true,"ContextLines":true,"Deduplication":true,"ExtraErrorData":true,"KnownIssues":true},"version":1},"short_video_upload_duration_min":1,"short_video_upload_duration_max":180,"clip_description_max_length":4000,"reforged_in_vkcom_video_autoplay_enabled":true},
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.ru',
    apiDomain: 'api.vk.ru',
    loginDomain: 'login.vk.ru',
    connectDomain: 'id.vk.ru',
  },

  isCallsDevEnv: '' ? true : false,
  defaultLayout: {"width":960,"widthDec":165},

  scriptType: 'module',
  pageCacheState: '%%pageCacheState%%',
};;vk.rv="117191";



window.locDomain = vk.host.match(/[a-zA-Z]+\.[a-zA-Z]+\.?$/)[0];
window._ua = navigator.userAgent.toLowerCase();
if (/opera/i.test(_ua) || !/msie 6/i.test(_ua) || document.domain != locDomain) document.domain = locDomain;

window.StaticFiles = {
  'dist/web/common_web.js':{v:'355'},'dist/web/polyfills.isolated.cad2d702.js':{v:''},'dist/web/error_monitoring.isolated.6222ea28.js':{v:''},'dist/web/chunks/react.6a15a5cc.js':{v:''},'dist/web/chunks/vkcom-kit.42572474.css':{v:''},'dist/web/chunks/vkcom-kit.67b14bc2.js':{v:''},'dist/web/chunks/vkui.55891411.js':{v:''},'dist/web/chunks/vkcom-kit-icons.780e6c65.js':{v:''},'dist/web/chunks/architecture-mobx.b1015542.js':{v:''},'dist/web/chunks/state-management.94ab436a.js':{v:''},'dist/web/chunks/audioplayer-lib.93b52d88.css':{v:''},'dist/web/chunks/audioplayer-lib.3149cb88.js':{v:''},'dist/web/chunks/common.fad8e256.js':{v:''},'dist/web/common_web.d69510ea.css':{v:''},'dist/web/common_web.3db9fe2c.js':{v:''},'lang3_2.js': {v: 28646646},'al/index.28994dc0.css':{v:'e6171cf9'},'dist/web/chunks/5441c5ed.4aafa0df.js':{v:''},'dist/web/index.b1037836.css':{v:''},'dist/web/index.dc54ef0b.js':{v:''},'al/login.d25526e1.css':{v:'a6c296c7'},'dist/web/language.b822385c.js':{v:''},'dist/web/join.b1037836.css':{v:''},'dist/web/join.e29c5a19.js':{v:''},'al/join.4dc67311.css':{v:'0e11c37e'},'ui_controls.js':{v:200},'ui_controls.f7df960e.css':{v:''},'al/ui_gallery_core.dfa51f9d.css':{v:'952461d0'},'dist/web/ui_components.82f34389.js':{v:''},'dist/web/site_layout.3fab6ed2.css':{v:''},'dist/web/site_layout.f1b656f1.js':{v:''},'dist/web/performance_observers.1d84027c.js':{v:''},'dist/web/css_types.3c7624dc.js':{v:''},'al/vk_sans_display_faux.7d208ecb.css':{v:'59a669f5'},'al/vk_sans_display.5625d45f.css':{v:'13e8c23c'},'dist/web/vk_sans_observer.f501c70a.js':{v:''},'dist/web/unauthorized.3255ae93.js':{v:''},'dist/web/jobs_devtools_notification.1c80b303.js':{v:''},'dist/web/page_layout.8a5cd387.js':{v:''},'dist/web/chunks/7f463667.2f09ffd3.js':{v:''},'dist/web/ui_common.b1037836.css':{v:''},'dist/web/ui_common.abfb082c.js':{v:''},'al/ui_common.54e472db.css':{v:'72e40208'},'dist/web/chunks/aa3c5e05.1a400e87.js':{v:''},'dist/web/likes.33883160.css':{v:''},'dist/web/likes.06385e72.js':{v:''},'dist/web/grip.9a9f735f.js':{v:''},
  'al/common.a532912c.css':{v:'e903abee'},'common.css':{v:1},'al/base.ec2ae8ae.css':{v:'498e934c'},'base.css':{v:1},'al/vkui.388c7a16.css':{v:'21c88d32'},'vkui.css':{v:1},'al/fonts_utf.7fa94ada.css':{v:'9eaa5ca3'},'fonts_utf.css':{v:1},'al/fonts_cnt_async.4881739c.css':{v:'a5df680b'},'fonts_cnt_async.css':{v:1}
}
window.abp = void 0;