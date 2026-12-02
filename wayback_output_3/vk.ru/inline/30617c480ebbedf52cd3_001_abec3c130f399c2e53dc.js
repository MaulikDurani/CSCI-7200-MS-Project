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
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=33f9252f3bde0940ec&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1697382084,"hash":"DUls8ZoLa7QXIM1ZwoETB7w8bL2uMWd4vrrpMvVapVz","reloadVersion":12},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 20764736143,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 32677,
  loginscheme: 'https',
  ip_h: '33f9252f3bde0940ec',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1697382084,
  tz: 10800,
  vcost: 7,
  time: [2023, 10, 15, 18, 1, 24],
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
  push_hash: '9861067eea104320c1',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"links_parsing_square_brackets_enabled":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"web_stories_use_api_mark_seen":1,"registration_item_stat":1,"mute_mvk_err_peaks":1,"web_ord_story":1,"mini_apps_web_call_api_form_data":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_lost_user_info_stats":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"audio_show_upload_real_error_code":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_use_mvk_client_id":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"sls_search_speed_up":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"nospam_new_histogram":1,"market_view_item_analytics_new":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"profile_enable_album_tabs":1,"owner_content_tabs_active_tab_click_transition":1,"marusia_web_music_stats":1,"music_clear_media_type":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"stories_share_playlist":1,"vkcom_app_action_sheet":1,"web_stats_reduce_debounce":1,"mvk_vkapi_throw_full_errors":1,"notify_new_events_box":1,"apps_games_catalog_download_games_on_react":1,"apps_games_catalog_download_games_tab":1,"story_reactions_sending_feature_web":1,"profile_unauth_prefetch_web_fix":1,"profile_fix_bad_execute_response":1,"redesign_web_profile_feature":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"groups_category_gender_choose":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_request_timeouts_feature":1,"sentry_js_web_request_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"mail_fastchat_reforged":1,"messages_reactions_modal":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"apps_games_catalog_my_games_cloud":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"messages_new_empty_dialog_screen":1,"me_fc_message_actions":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_related_items":1,"one_item_post_promotion_entrypoints":1,"longread_tts_web_player":1,"content_multiaccount_web_feature":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"messenger_make_away_link_useful":1,"messages_reactions":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"video_live_pinned_message":1,"video_upload_page_click_logger":1,"video_player_fix_double_click_on_ads":1,"video_front_sort_get_lang":1,"article_text_drag":1,"article_comments_analytics":1,"analytics_web_item_creation":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"stickers.ugc":1,"dynamic_import_new_sticker_picker_module":1,"new_stickers_modal":1,"stickers_random_pack":1,"avatar_component_refactor_web":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"adsedit_replace_stories_link_amp":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_force_update_search_friends_on_filter_change":1,"marusya_web_support_proccess_commands":1,"marusia_send_start_session":1,"marusia_skill_list_new":1,"vkm_widget_attaches":1,"vkm_marusia_chat":1,"vkm_chat_analytics":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"bdate_visibility_settings":1,"webinf_ajax_response_processing_with_promise":1,"webinf_show_force_reload_modal":1,"webinf_forbid_dynamic_import_for_entrypoints":1,"market_categories_v2":1,"video_card_add_playlists_actionsheet":1,"video_postponed_wall_posting":1,"video_showcase_subscriptions_disable_date_separation":1,"sak_multiaccount_switcher":1,"article_tables":1,"article_cover_go_upload":1,"market_web_breadcrumbs_v2":1,"market_web_card_gallery_video":1,"vkconnect_auth_flat_button_unlock":1,"ecomm_web_market_and_groups_single_cart":1,"search_video_catalog_web2":1,"market_community_review_web_photos":1,"vkconnect_auth_hide_tooltip":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"redesign_user_photos_client_only_mode_web_feature":1,"photo_editor_go_upload_web":1,"feed_web_early_feed_js":1,"web_navigation_listeners":1,"feed_web_skeleton_immediate_request":1,"feed_web_skeleton_wait_for_dom":1,"web_spa_router":1,"market_web_item_card_dov":1,"badges_rendering":1,"big_stickers_in_messenger":1,"feed_secondary_attachment_audio_redesign":1,"video_player_track_onestat_errors":1,"video_goods_recognition":1,"video_show_less_msg_in_live":1,"group_recommended_tips_web_api_prefetch":1,"redesign_web_catalog_feature":1,"mini_apps_ads_image_aspect_fix":1,"mini_apps_ads_disable_multiple_shows":1,"web_vitals_inp":1,"friends_list_loading_bugfix":1,"friends_out_requests_loading_bugfix":1,"web_owner_cover_go_upload":1,"web_stories-publisher_move-to-api-and-go-upload":1,"web_groups_stories_manage_go_upload_disable":1,"multi_env_supported":1,"go_uploader_mini_apps_admin_panel":1,"sentry_log_network_errors":1,"new_frame_transport_eval_sentry_log":1,"ads_light_methods_protection":1,"search_groups_confirm_disable_safe_search_web2":1,"account_verified_link":1,"logout_save_user_dialog":1,"feed_primary_attachments_carousel_css_transitions":1,"friends_recommendations_view_time_statistic":1,"show_follow_button_as_add":1,"client_dev_null_video_uploader_errors":1,"audio_special_project_web":1,"static_manager_dynamic_imports":1,"vkid_api_formatted_execute_response":1,"vkm_fc_composer_new":1,"user_write_vkcom_cua_stats":1,"mini_apps_web_show_images_modal_enabled":1,"unlike_archived_post":1,"audio_longtap_web":1,"use_only_black_list_param_to_process_owners":1,"feed_post_track_code_client_web":1,"vkcom_captcha_refresh":1,"vkcom_captcha_resized":1,"unique_adblock_users":1,"apps_limit_init_call":1,"apps_change_fragment_once":1,"nospam_console_aggregate_conditions":1,"mini_apps.web_sdk_community_app_widgets_preview_to_api":1,"mix_friends_followers":1,"wall_postponed_posts_parallel_loading_web":1,"apps_show_app_slides_sheet_no_extra_closes":1,"mini_apps_performance_web":1,"mini_apps_performance_iframe_errors":1,"mini_apps_profile_bridge_fix":1,"mvk_force_execute_callback_when_defer_resolved":1,"web_calls_check_incoming_call_on_start":1,"profile_age_mark":1,"primary_attachment_audio_component_and_services_clean_up":1,"statistics_page_rollout":1,"notifier_no_a_reset_request":1,"feed_content_events_open_post_event_web":1,"ft_forbid_toggle_update":1,"search_auto_logging_v2":1,"feed_content_events_next_prev_click_web":1,"feed_photo_carousel_click_events_web":1,"post_click_analytics_int_ext_link_click_web":1,"feed_content_events_expand_web":1,"web_sw_server_routing":1},
  ex: [],
  acl: [],
  cfg: {"nft_profile_content_count":9},
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.ru',
    apiDomain: 'api.vk.ru',
    loginDomain: 'login.vk.ru',
    connectDomain: 'id.vk.ru',
  },

  isCallsDevEnv: '' ? true : false,
  defaultLayout: {"width":960,"widthDec":165},

  scriptType: 'text/javascript',
};;vk.rv="114821";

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
  'dist/web/common_web.js' : {v: '336'},
  'al/common.7d2427bb0a18bdc00f8f.css':{v:'73a0d8f945848b972efa'},'common.css':{v:1},'al/base.eabda75e0b53de223db7.css':{v:'4d165feab45ae61ceb4f'},'base.css':{v:1},'al/vkui.97c806207af51fc98989.css':{v:'d374faaea3dced93cc29'},'vkui.css':{v:1},'al/fonts_utf.7fa94adac24497ce4d3a.css':{v:'745b79cc2a85b26e6a1f'},'fonts_utf.css':{v:1},'al/fonts_cnt.c7a76efe4d312a46c1b8.css':{v:'cfc16e213f6aaf3cec9f'},'fonts_cnt.css':{v:1}
  ,'dist/common.d62283928ee3fc8dcf07.js':{v:'336ccc89f547efb5c2ae450'},'dist/web/polyfills/cookie_manager.51fed6e4918aa7539c19.js':{v:'33874e7eb90ad396fb58a6261f103bee'},'dist/web/polyfills/intersection_observer.8bd4da036a170090e702.js':{v:'20a5d29285a3ccda1e58'},'dist/web/polyfills/resize_observer.9fcbfdc82ba676f24284.js':{v:'284c9b894b4f943b9f1e'},'dist/web/polyfills/canvas_to_blob.cbb31b2d27cfeea518c5.js':{v:'f4ac557ac9087bcbe50e'},'dist/web/polyfills/element_functions.6fe8e0465710129f03a0.js':{v:'dde04bac98aaec5ba56e'},'dist/web/polyfills/other_functions.c410abe35a405bf3dc24.js':{v:'a80694e0a479167254c1'},'dist/react.aaab134ea5a7d2cfea2e.js':{v:'219e767d9680249b8357'},'dist/vkcom-kit.416f27e17d46b5a4bac2.css':{v:''},'dist/vkcom-kit.8df0d64d078b70bb88a5.js':{v:'c8fb98c9f784be57f754'},'dist/vkui.16249d7b74dd15648b61.js':{v:'4effcaf438db8193150a'},'dist/palette.095664c96ca15aa65335.css':{v:''},'dist/palette.ca7ef8b6921bee69205e.js':{v:'8dc3c29e254fae6ab308'},'dist/state-management.83aaf822639d23168b5c.js':{v:'9f08be07e3ccc296e6b7'},'dist/audioplayer.2b29d1b83eadf30365ae.css':{v:''},'dist/audioplayer.deb9a1d1f2770203d109.js':{v:'336f6ce648abd6f6640ca28'},'dist/polyfills.1fd8e8861c59b4aa1377.js':{v:'34e997da8728ae62a474'},'dist/web/common_web.92cfe78ca480cb4c90a3.css':{v:''},'dist/web/common_web.f1f7c0be5c6ea1f6e592.js':{v:''},'lang3_0.js': {v: 28289701},'al/index.47eccd0a70277d6e2669.css':{v:'ff559dc506069f8f77c0'},'index.css':{v:1},'dist/web/index.7965f6735e8e39fbbe73.css':{v:''},'dist/web/index.a90e1d628a758c314ab6.js':{v:'0b375562a2bd6e5e3fcaad05597fd0d3'},'dist/web/index.js':{v:1},'al/login.bbd2a1658405c17c478e.css':{v:'08303082b97ae69807d8'},'login.css':{v:1},'dist/web/language.33e7f36ce2332b11d261.js':{v:'5a7034a31bd33e1c28e28410629ea695'},'dist/web/language.js':{v:1},'dist/web/join.7965f6735e8e39fbbe73.css':{v:''},'dist/web/join.9882f4b4b9f443402cbd.js':{v:'c0605c5e1d8aa7ab9af15c4f440f66b3'},'dist/web/join.js':{v:1},'al/join.be5c85324ae52365b8f1.css':{v:'b4ca63290e423b1da0a2'},'join.css':{v:1},'ui_controls.js':{v:194},'ui_controls.800a3192ccb48fb3ae4d.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.1201f4c9f553a83dbd33.css':{v:'fad6a1719a1eb08554c6'},'ui_gallery_core.css':{v:1},'dist/web/ui_components.1760ec6bd9a2f3bd52ae.js':{v:'8af0e3bc9054b576c8aedc6e81dc14d8'},'dist/web/ui_components.js':{v:1},'dist/web/site_layout.7965f6735e8e39fbbe73.css':{v:''},'dist/web/site_layout.c1d80ddc53cf3a8745ab.js':{v:'a1403801f8a27ac6a0495943ab7a3802'},'dist/web/site_layout.js':{v:1},'dist/72098.d35749b4b94bc9822375.js':{v:'6b40059c99bb5ea99cc3'},'dist/web/sentry.isolated.1403a912438fe10ba5e6.js':{v:'7dffefc83851ec638f868c44b00d226d'},'dist/web/sentry.isolated.js':{v:1},'dist/web/performance_observers.8184aa450591593061d1.js':{v:'4e3c1381e27d00467b95802144630e4c'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.acdbe62641c410e1be95.js':{v:'4d9820d8527189b66bee'},'dist/web/css_types.js':{v:1},'al/vk_sans_display_faux.bc8c0faeb80505760589.css':{v:'b889aa97b4fed8c24f8c'},'vk_sans_display_faux.css':{v:1},'al/vk_sans_display.608c67775ff748738c90.css':{v:'e337ac2420ea5b1fb72d'},'vk_sans_display.css':{v:1},'dist/web/vk_sans_observer.d1908ff2f46d542fb42b.js':{v:'9b7fd2eb4cb4e0d299459fb992824cbe'},'dist/web/vk_sans_observer.js':{v:1},'dist/web/unauthorized.7965f6735e8e39fbbe73.css':{v:''},'dist/web/unauthorized.1eeab5482ad91e71fcdb.js':{v:'251b5fa4d4c93cae99571344e077f9d8'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.0f3c1e74ace1220017e0.js':{v:'0df703ef0258e45e75f330d75de6454b'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.084ed67a4528bcf0e362.js':{v:'5f5881e80aafc7af7605301cefb50e64'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.7965f6735e8e39fbbe73.css':{v:''},'dist/web/ui_common.210b8be9f421f89b2bf6.js':{v:'b92d8eb60f74101c7afb0a475da5b282'},'dist/web/ui_common.js':{v:1},'al/ui_common.9f66c7aa05641cf72889.css':{v:'c7ffd905d9d7628f037d'},'ui_common.css':{v:1},'dist/web/likes.7965f6735e8e39fbbe73.css':{v:''},'dist/web/likes.19291fe73f82c8dbe999.js':{v:'c0f8d8aef9e25b08e2e06dd3483b3862'},'dist/web/likes.js':{v:1},'dist/web/grip.a3ef4fc172db674a4ad6.js':{v:'f034568ee6510985344b9c3db99ecf7c'},'dist/web/grip.js':{v:1}
}
window.abp = void 0;