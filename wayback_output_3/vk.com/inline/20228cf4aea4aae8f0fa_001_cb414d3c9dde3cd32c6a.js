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
  host: 'vk.com',
  __domain: 'vk.com',
  loginDomain: 'https://login.vk.com/',
  logoutUrl: 'https://login.vk.com/?act=logout&hash=f5639a03252e45c04a&_origin=https%3A%2F%2Fvk.com&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1708039772,"hash":"b7VZQZbQRXZ1DKzBm2dW8bNRprLl11VRKQUmCGgUUz8","reloadVersion":14},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 20887289253,
  stDomains: 0,
  stDomain: 'https://st6-23.vk.com',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 32818,
  loginscheme: 'https',
  ip_h: 'f5639a03252e45c04a',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1708039772,
  tz: 10800,
  vcost: 7,
  time: [2024, 2, 16, 2, 29, 32],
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
    sseUrl: 'https://papi.vk.com/pushsse/ruim'
  },

  pr_tpl: "<div class=\"pr %cls%\" id=\"%id%\"><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><\/div>",
  push_hash: '99b35eabcddc85e185',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"send_navigation_stats_in_spa":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"mini_apps_allow_geo_web":1,"mini_apps_methods_config":1,"mini_apps_bridge_stats_bridge_log_field":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"links_parsing_latin_domain_enabled":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mute_mvk_err_peaks":1,"mini_apps_web_call_api_form_data":1,"stories_web_acts_to_api_1":1,"stories_web_acts_to_api_2":1,"stories_web_best_friends":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_lost_user_info_stats":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"audio_show_upload_real_error_code":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_use_mvk_client_id":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"sls_search_speed_up":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"market_view_item_analytics_new":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"profile_enable_album_tabs":1,"owner_content_tabs_active_tab_click_transition":1,"marusia_web_music_stats":1,"music_clear_media_type":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"vkcom_app_action_sheet":1,"web_stats_reduce_debounce":1,"donut_event_filter":1,"donut_event_style_fixes":1,"notify_new_events_box":1,"apps_games_catalog_download_games_on_react":1,"apps_games_catalog_download_games_tab":1,"story_reactions_sending_feature_web":1,"profile_unauth_prefetch_web_fix":1,"profile_fix_bad_execute_response":1,"redesign_web_profile_feature":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_request_timeouts_feature":1,"sentry_js_web_request_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"messages_fastchats":1,"messages_reactions_modal":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"hide_unused_element_in_posting":1,"clips_web_redesign":1,"apps_games_catalog_my_games_cloud":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"messages_new_empty_dialog_screen":1,"me_fc_message_actions":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_related_items":1,"one_item_post_promotion_entrypoints":1,"longread_tts_web_player":1,"content_multiaccount_web_feature":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"messenger_make_away_link_useful":1,"messages_reactions":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"video_fix_load_more_uploaded_videos":1,"article_text_drag":1,"article_comments_analytics":1,"analytics_web_item_creation":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"stickers.ugc":1,"vmoji.promo.avatar_suggestion.promo_counter":1,"dynamic_import_new_sticker_picker_module":1,"new_stickers_modal":1,"stickers_random_pack":1,"avatar_component_refactor_web":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"adsedit_replace_stories_link_amp":1,"ajax_request_parse_html_error":1,"marusya_web_support_proccess_commands":1,"marusia_send_start_session":1,"marusia_skill_list_new":1,"vkm_widget_attaches":1,"vkm_marusia_chat":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"mini_apps_filter_method_params":1,"mini_apps_duplicate_recommend_modal":1,"webinf_show_force_reload_modal":1,"webinf_enable_ajax_loader_nav":1,"market_categories_v2":1,"video_playlist_create_bugfix":1,"video_stat_log_show_video_card":1,"migrate_thumb_to_go_uploader":1,"video_showcase_subscriptions_disable_date_separation":1,"video_dashboard_in_workspace":1,"video_dashboard_events_logging":1,"video_legacy_video_card_popover_infinite_scroll":1,"sak_multiaccount_switcher":1,"article_tables":1,"article_cover_go_upload":1,"notifications_events_to_api":1,"market_web_card_gallery_video":1,"vkconnect_auth_flat_button_unlock":1,"ecomm_web_market_and_groups_single_cart":1,"market_item_review_report_web":1,"vkconnect_auth_hide_tooltip":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"redesign_user_photos_web_feature":1,"redesign_user_photos_client_only_mode_web_feature":1,"posting_track_event_count":1,"web_photostream_virtual":1,"posting_hashtags_web":1,"photo_editor_go_upload_web":1,"photo_editor_redesign_web":1,"feed_web_early_feed_js":1,"feed_web_async_right_block":1,"feed_web_page_skeleton_remove_vk_calls":1,"web_navigation_listeners":1,"web_navigation_handlers":1,"web_spa_router":1,"web_spa_router_check_full_loc_enabled":1,"web_spa_router_docs":1,"web_spa_router_friends_check_full_loc_enabled":1,"is_security_settings_hidden":1,"disable_push_equal_history_location":1,"groups_one_time_donut_without_badges":1,"market_web_item_card_dov":1,"badges_rendering":1,"badges":1,"donut_one_time_payments_users":1,"big_stickers_in_messenger":1,"feed_secondary_attachment_audio_redesign":1,"video_player_track_onestat_errors":1,"video_goods_recognition":1,"group_recommended_tips_web_api_prefetch":1,"redesign_web_catalog_feature":1,"mini_apps_ads_image_aspect_fix":1,"mini_apps_ads_disable_multiple_shows":1,"mini_apps_ads_skip_resize_on_banner_update":1,"mini_apps_ads_banner_redesign":1,"mini_apps_ads_new_sign":1,"web_vitals_inp":1,"friends_list_loading_bugfix":1,"friends_out_requests_loading_bugfix":1,"web_owner_cover_go_upload":1,"web_stories-publisher_move-to-api-and-go-upload":1,"web_groups_stories_manage_go_upload_disable":1,"multi_env_supported":1,"go_uploader_mini_apps_admin_panel":1,"sentry_log_network_errors":1,"new_frame_transport_eval_sentry_log":1,"ads_light_methods_protection":1,"storage_bridge_events_to_api":1,"search_groups_confirm_disable_safe_search_web2":1,"account_verified_link":1,"logout_save_user_dialog":1,"feed_primary_attachments_carousel_css_transitions":1,"friends_recommendations_view_time_statistic":1,"show_follow_button_as_add":1,"client_dev_null_video_uploader_errors":1,"audio_special_project_web":1,"static_manager_dynamic_imports":1,"vkid_api_formatted_execute_response":1,"vkm_fc_composer_new":1,"user_write_vkcom_cua_stats":1,"mini_apps_web_show_images_modal_enabled":1,"unlike_archived_post":1,"audio_longtap_web":1,"use_only_black_list_param_to_process_owners":1,"feed_post_track_code_client_web":1,"vkcom_captcha_refresh":1,"vkcom_captcha_resized":1,"unique_adblock_users":1,"mini_apps.web_sdk_community_app_widgets_preview_to_api":1,"mini_apps.web_app_get_friends_with_api":1,"mix_friends_followers":1,"wall_postponed_posts_parallel_loading_web":1,"apps_show_app_slides_sheet_no_extra_closes":1,"mini_apps_performance_web":1,"mini_apps_performance_iframe_errors":1,"mini_apps_profile_bridge_fix":1,"mini_apps_send_session_uuid":1,"mini_apps_send_my_tracker_activity":1,"mini_apps_send_session_uuid_bridge_events":1,"web_calls_enable_missing_call_snackbar":1,"profile_age_mark":1,"primary_attachment_audio_component_and_services_clean_up":1,"statistics_page_rollout":1,"feed_content_events_open_post_event_web":1,"feed_content_events_report_web":1,"ft_forbid_toggle_update":1,"search_auto_logging_v2":1,"feed_content_events_next_prev_click_web":1,"search_communities_geo_section_page_enabled":1,"post_click_analytics_int_ext_link_click_web":1,"feed_content_events_expand_web":1,"notify_screen_reader_fix_enabled":1,"photo_stream_select_all_available":1,"feed_author_replies_new_reply_fast_web":1,"video_player_minimize_fix":1,"web_sw_server_routing":1,"vk_web_app_open_report_form":1,"users_wasm_support":1,"sboard_stats_tooltip_help_523":1,"web_mytracker_collect_post_stats":1,"close_triggers_widgets":1,"spam_message_types":1,"cleanup_friends_show_delete_friends_modal":1,"suggest_for_group_mvk":1,"search_search_all_video_logging_web":1,"audio_search_suggestions_api_web":1,"vkcom_audio_captcha_enabled":1,"feed_content_events_caption_link_click_web":1,"vkprotect_security_recommendation":1,"audio_tooltip_copy_link_web":1,"audio_my_music_api_web_enabled":1,"group_join_track_event_count":1,"clips_playlists_web":1,"vkidexp_1823_fix_deleted_selector":1,"collect_ttlb":1,"clips_web_my_tracker":1,"vkm_log_message_send_in_mytracker":1},
  ex: [],
  acl: [],
  cfg: {"nft_profile_content_count":15},
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.com',
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
    connectDomain: 'id.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
  defaultLayout: {"width":960,"widthDec":165},

  scriptType: 'text/javascript',
};;vk.rv="115876";

window.locDomain = vk.host.match(/[a-zA-Z]+\.[a-zA-Z]+\.?$/)[0];
window._ua = navigator.userAgent.toLowerCase();
if (/opera/i.test(_ua) || !/msie 6/i.test(_ua) || document.domain != locDomain) document.domain = locDomain;
!(function() {
  var ___htest = (location.toString().match(/#(.*)/) || {})[1] || '';
  var ___to;
  ___htest = ___htest.split('#').pop();
  if (vk.al != 1 && ___htest.length && ___htest.substr(0, 1) == vk.navPrefix) {
    if (vk.al != 3 || vk.navPrefix != '!') {
      ___to = ___htest.replace(/^(\/|!)/, '');
      if (___to.match(/^([^\?]*\.php|login|mobile|away)([^a-z0-9\.]|$)/)) ___to = '';
      location.replace(location.protocol + '//' + location.host + '/' + ___to);
    }
  }
})();

window.StaticFiles = {
  'dist/web/common_web.js':{v:'345'},'dist/web/chunks/common.b510add3.js':{v:''},'dist/web/cookie_manager.f9a54180.js':{v:''},'dist/web/intersection_observer.8bd4da03.js':{v:''},'dist/web/resize_observer.9c79ef10.js':{v:''},'dist/web/canvas_to_blob.1f525b18.js':{v:''},'dist/web/element_functions.486be286.js':{v:''},'dist/web/other_functions.e2f0fde3.js':{v:''},'dist/web/chunks/react.f8231ef2.js':{v:''},'dist/web/chunks/vkcom-kit.f2abfd84.css':{v:''},'dist/web/chunks/vkcom-kit.194b5a2a.js':{v:''},'dist/web/chunks/vkcom-kit-icons.0706545e.js':{v:''},'dist/web/chunks/polyfills.2ec6737b.js':{v:''},'dist/web/chunks/vkui.18eb14e6.js':{v:''},'dist/web/chunks/state-management.98a8d4c3.js':{v:''},'dist/web/chunks/palette.361d379a.css':{v:''},'dist/web/chunks/palette.8b40ef13.js':{v:''},'dist/web/chunks/audioplayer-lib.93b52d88.css':{v:''},'dist/web/chunks/audioplayer-lib.4454e0d4.js':{v:''},'dist/web/common_web.4b623ab6.css':{v:''},'dist/web/common_web.71f1f8cf.js':{v:''},'lang3_0.js': {v: 28467329},'al/index.b7cc2e0b.css':{v:'5db20e77'},'dist/web/index.20074c02.css':{v:''},'dist/web/index.2df87e7f.js':{v:''},'al/login.99696423.css':{v:'2f687510'},'dist/web/language.cae24f56.js':{v:''},'dist/web/join.20074c02.css':{v:''},'dist/web/join.3d035a62.js':{v:''},'al/join.4dc67311.css':{v:'bfe8f5e0'},'ui_controls.js':{v:194},'ui_controls.f7df960e.css':{v:''},'al/ui_gallery_core.dfa51f9d.css':{v:'432d09d2'},'dist/web/ui_components.f8f75e5a.js':{v:''},'dist/web/site_layout.20074c02.css':{v:''},'dist/web/site_layout.cffe9303.js':{v:''},'dist/web/raven_logger.0bea7940.js':{v:''},'dist/web/sentry.isolated.27359741.js':{v:''},'dist/web/performance_observers.2f8bb317.js':{v:''},'dist/web/css_types.d98c551d.js':{v:''},'al/vk_sans_display_faux.7d208ecb.css':{v:'957d308c'},'al/vk_sans_display.5625d45f.css':{v:'44283d09'},'dist/web/vk_sans_observer.4c5bcd7c.js':{v:''},'dist/web/unauthorized.20074c02.css':{v:''},'dist/web/unauthorized.ec7c2bef.js':{v:''},'dist/web/jobs_devtools_notification.f37edf24.js':{v:''},'dist/web/page_layout.2ca910fc.js':{v:''},'dist/web/ui_common.20074c02.css':{v:''},'dist/web/ui_common.4edc1704.js':{v:''},'al/ui_common.eebaf9c8.css':{v:'88dce70a'},'dist/web/likes.20074c02.css':{v:''},'dist/web/likes.36fe1a66.js':{v:''},'dist/web/grip.67440ef9.js':{v:''},
  'al/common.c0c35da5.css':{v:'b602456a'},'common.css':{v:1},'al/base.7c74f023.css':{v:'3da9cb2c'},'base.css':{v:1},'al/vkui.43318ab6.css':{v:'027696c6'},'vkui.css':{v:1},'al/fonts_utf.7fa94ada.css':{v:'ce2a599c'},'fonts_utf.css':{v:1},'al/fonts_cnt.c7a76efe.css':{v:'016d80c4'},'fonts_cnt.css':{v:1}
}
window.abp = void 0;