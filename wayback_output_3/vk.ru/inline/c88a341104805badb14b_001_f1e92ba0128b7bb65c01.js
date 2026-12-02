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
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=1ea7b10afeec7a76f2&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1692794359,"hash":"ktO4UaSBxY2GI3Jq6mru4ZipaZob5gA6Ljeeg0cVlBL","reloadVersion":11},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 207112576931,
  stDomains: 0,
  stDomain: 'https://st6-23.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 31389,
  loginscheme: 'https',
  ip_h: '1ea7b10afeec7a76f2',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1692794359,
  tz: 10800,
  vcost: 7,
  time: [2023, 8, 23, 15, 39, 19],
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
  push_hash: '55506fd6411c78344c',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"links_parsing_square_brackets_enabled":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"web_stories_use_api_mark_seen":1,"registration_item_stat":1,"mute_mvk_err_peaks":1,"mini_apps_web_call_api_form_data":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_lost_user_info_stats":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"audio_show_upload_real_error_code":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_unauthorized_force_logout":1,"loginvk_use_mvk_client_id":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"nospam_new_histogram":1,"market_view_item_analytics_new":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"owner_content_tabs_active_tab_click_transition":1,"marusia_web_music_stats":1,"music_clear_media_type":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"stories_share_playlist":1,"vkcom_app_action_sheet":1,"web_stats_reduce_debounce":1,"mvk_vkapi_throw_full_errors":1,"notify_new_events_box":1,"apps_games_catalog_download_games_tab":1,"story_reactions_sending_feature_web":1,"profile_unauth_prefetch_web_fix":1,"profile_fix_bad_execute_response":1,"redesign_web_profile_feature":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"groups_category_gender_choose":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_request_timeouts_feature":1,"sentry_js_web_request_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"mail_fastchat_reforged":1,"messages_reactions_modal":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"apps_games_catalog_my_games_cloud":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"messages_new_empty_dialog_screen":1,"me_fc_message_actions":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_related_items":1,"one_item_post_promotion_entrypoints":1,"longread_tts_web_player":1,"content_multiaccount_web_feature":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"messenger_make_away_link_useful":1,"messages_reactions":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"video_live_pinned_message":1,"video_player_fix_double_click_on_ads":1,"article_text_drag":1,"article_comments_analytics":1,"analytics_web_item_creation":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"stickers.ugc":1,"dynamic_import_new_sticker_picker_module":1,"new_stickers_modal":1,"stickers_random_pack":1,"avatar_component_refactor_web":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_force_update_search_friends_on_filter_change":1,"marusya_web_support_proccess_commands":1,"marusia_send_start_session":1,"marusia_skill_list_new":1,"vkm_widget_attaches":1,"vkm_marusia_chat":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"bdate_visibility_settings":1,"webinf_ajax_response_processing_with_promise":1,"webinf_show_force_reload_modal":1,"market_categories_v2":1,"video_user_privacy_by_link":1,"video_postponed_posting":1,"video_showcase_subscriptions_disable_date_separation":1,"sak_multiaccount_switcher":1,"article_tables":1,"article_cover_go_upload":1,"market_web_breadcrumbs_v2":1,"market_web_card_gallery_video":1,"vkconnect_auth_flat_button_unlock":1,"ecomm_web_market_and_groups_single_cart":1,"search_video_catalog_web2":1,"market_item_review_web_photos":1,"vkconnect_auth_hide_tooltip":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"redesign_user_photos_client_only_mode_web_feature":1,"photo_editor_go_upload_web":1,"web_navigation_listeners":1,"feed_web_skeleton_immediate_request":1,"web_spa_router":1,"market_web_item_card_dov":1,"feed_secondary_attachment_audio_redesign":1,"video_player_track_onestat_errors":1,"video_goods_recognition":1,"video_show_less_msg_in_live":1,"group_recommended_tips_web_api_prefetch":1,"redesign_web_catalog_feature":1,"mini_apps_ads_disable_multiple_shows":1,"web_vitals_inp":1,"friends_list_loading_bugfix":1,"friends_out_requests_loading_bugfix":1,"web_owner_cover_go_upload":1,"web_stories-publisher_move-to-api-and-go-upload":1,"web_groups_stories_manage_go_upload_disable":1,"multi_env_supported":1,"games_invite_friends_redesign":1,"sentry_log_network_errors":1,"new_frame_transport_eval_sentry_log":1,"ads_light_methods_protection":1,"search_groups_confirm_disable_safe_search_web2":1,"account_verified_link":1,"logout_save_user_dialog":1,"feed_primary_attachments_carousel_css_transitions":1,"friends_recommendations_view_time_statistic":1,"show_follow_button_as_add":1,"client_dev_null_video_uploader_errors":1,"audio_special_project_web":1,"static_manager_trailing_check":1,"static_manager_dynamic_imports":1,"vkid_api_formatted_execute_response":1,"vkm_fc_composer_new":1,"user_write_vkcom_cua_stats":1,"mini_apps_web_show_images_modal_enabled":1,"unlike_archived_post":1,"friends_recommendations_old_fix_show_user_rec":1,"use_only_black_list_param_to_process_owners":1,"feed_post_track_code_client_web":1,"vkcom_captcha_refresh":1,"vkcom_captcha_resized":1,"unique_adblock_users":1,"apps_change_fragment_once":1,"mini_apps.web_sdk_community_app_widgets_preview_to_api":1,"mix_friends_followers":1,"wall_postponed_posts_parallel_loading_web":1,"mini_apps_performance_web":1,"mvk_force_execute_callback_when_defer_resolved":1},
  ex: [],
  acl: [],
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.ru',
    apiDomain: 'api.vk.ru',
    loginDomain: 'login.vk.ru',
    connectDomain: 'id.vk.ru',
  },

  isCallsDevEnv: '' ? true : false,
  defaultLayout: {"width":960,"widthDec":165},
};;vk.rv="114460";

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
  'dist/web/common_web.js' : {v: '334'},
  'al/common.4f70e38e82f36dbba17f.css':{v:'3567af96ea3b678dc196'},'common.css':{v:1},'al/base.75c547c1964bba059f4d.css':{v:'f0fb853982221e10b8c3'},'base.css':{v:1},'al/vkui.a6e22ccd163f6873bb90.css':{v:'46d9ee78f138133e0fb5'},'vkui.css':{v:1},'al/fonts_utf.7fa94adac24497ce4d3a.css':{v:'745b79cc2a85b26e6a1f'},'fonts_utf.css':{v:1},'al/fonts_cnt.c7a76efe4d312a46c1b8.css':{v:'cfc16e213f6aaf3cec9f'},'fonts_cnt.css':{v:1}
  ,'dist/common.0c05edc0e7588688b1c3.js':{v:'3343da4ad13a79ce4b205f7'},'dist/web/polyfills/cookie_manager.1c82c2e86a97aef4d7e1.js':{v:'de1cd518799ac56c905374b5a220f9d8'},'dist/web/polyfills/intersection_observer.8bd4da036a170090e702.js':{v:'20a5d29285a3ccda1e58'},'dist/web/polyfills/resize_observer.9fcbfdc82ba676f24284.js':{v:'284c9b894b4f943b9f1e'},'dist/web/polyfills/canvas_to_blob.cbb31b2d27cfeea518c5.js':{v:'f4ac557ac9087bcbe50e'},'dist/web/polyfills/element_functions.6fe8e0465710129f03a0.js':{v:'dde04bac98aaec5ba56e'},'dist/web/polyfills/other_functions.c410abe35a405bf3dc24.js':{v:'a80694e0a479167254c1'},'dist/react.aaab134ea5a7d2cfea2e.js':{v:'219e767d9680249b8357'},'dist/vkcom-kit.19d4685618b867f5ddb7.css':{v:''},'dist/vkcom-kit.fb189a71efa42c64e0e9.js':{v:'4df41c04bacfe545b2e0'},'dist/vkui.1980fdd18555e6e47787.js':{v:'57425a8b604f91d00b03'},'dist/palette.ab89cf6796f211a41208.css':{v:''},'dist/palette.55207364b844cd8fd250.js':{v:'9cc8c3fafadebfa1a6df'},'dist/state-management.7333781aa04aee2d3f74.js':{v:'650b49342ad9f36bea51'},'dist/audioplayer.0f968f2911c7a0d197e7.css':{v:''},'dist/audioplayer.14ecc9c5fa3c3cbc01ce.js':{v:'334956d802bcf1e82125f4b'},'dist/polyfills.115a9d8f7526cd28cc65.js':{v:'0740eda875765008b92a'},'dist/web/common_web.92cfe78ca480cb4c90a3.css':{v:''},'dist/web/common_web.8cbc4aefc82adea97a6e.js':{v:''},'lang3_0.js': {v: 28213239},'al/index.a53454e09fafd52b7f80.css':{v:'73f93f69e4984a18aa59'},'index.css':{v:1},'dist/web/index.a27601056372858df8a7.js':{v:'5b7d69cb130a0fffe60161af5b6c55d8'},'dist/web/index.js':{v:1},'al/login.d8bbae1a4bc7905455d9.css':{v:'c197f20be9db0353b86d'},'login.css':{v:1},'dist/web/language.4346df683e290e61519b.js':{v:'683d9bee24c312b60dc9070f849ada27'},'dist/web/language.js':{v:1},'dist/web/join.70687f6df54f687b96b6.js':{v:'2a805bab731cd36ecd7dca5034bb91c3'},'dist/web/join.js':{v:1},'al/join.5c5401fcc1afbcb97fc0.css':{v:'13f6bd39721fe6e70833'},'join.css':{v:1},'ui_controls.js':{v:193},'ui_controls.f7159f6b66c24148ec61.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.1201f4c9f553a83dbd33.css':{v:'fad6a1719a1eb08554c6'},'ui_gallery_core.css':{v:1},'dist/web/ui_components.7bd3386466c090d0f5d6.js':{v:'44f75089222707c394003e13b5417ce6'},'dist/web/ui_components.js':{v:1},'dist/web/site_layout.bd9c44e6c74e5252fe15.js':{v:'110266039b1854fc72ba074afc6bee20'},'dist/web/site_layout.js':{v:1},'dist/b5c9c491384cad5bff37ba6c51978bcd.7a5202c5fa6f7f24d3da.js':{v:'6382a7f82a5cedfa8196'},'dist/bbd3772e7186114b708bce2cac0c3676.6b745a8f3037cf368aec.js':{v:'be34c40c17cdd733e772'},'dist/web/sentry.bf05c7dce81c0afc2d2f.js':{v:'f0aa1e96ea2c6496a4179f4517d084e1'},'dist/web/sentry.js':{v:1},'dist/web/performance_observers.17c648f6771bfabcb238.js':{v:'cf61ad815df6dcf5350c909ffaee0f00'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.3a3ef6f004ff7c7abd95.js':{v:'57da0c1894d29c433852'},'dist/web/css_types.js':{v:1},'al/vk_sans_display_faux.bc8c0faeb80505760589.css':{v:'b889aa97b4fed8c24f8c'},'vk_sans_display_faux.css':{v:1},'al/vk_sans_display.608c67775ff748738c90.css':{v:'e337ac2420ea5b1fb72d'},'vk_sans_display.css':{v:1},'dist/web/vk_sans_observer.b03e74b51e075de92c53.js':{v:'fed00f728a3a6eb255749ef0b1f11a84'},'dist/web/vk_sans_observer.js':{v:1},'dist/web/unauthorized.4c8852be681add10b031.js':{v:'d211e90ad289dc5fed92694fba0577a3'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.b4497d8194acff55a9ea.js':{v:'319de8ec6cbd6cd411a56d8da7c1ca4f'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.9829aaa826aa81a3443e.js':{v:'7b03dfe4fec644bca675ef28712f7d17'},'dist/web/page_layout.js':{v:1},'dist/60487d5cd5cc1d8bb0a6fa44ccfd9904.3419191dff6bee3f599b.js':{v:'fbe4bf1c98cfc20c7cd1'},'dist/web/ui_common.57eb09db07886c6cdfcc.js':{v:'8cfbb587d8d05cff7397d078a50073c3'},'dist/web/ui_common.js':{v:1},'al/ui_common.a47b9607559fc0f376b3.css':{v:'e12cfb8b3a6976ffcb4a'},'ui_common.css':{v:1},'dist/web/likes.7cd61ca465d7e7331be4.js':{v:'52d0bcd07967e326a66066d5b39eb7a5'},'dist/web/likes.js':{v:1},'dist/web/grip.90fea263ff2b5c6423e1.js':{v:'1828b8874b6b3f15fd1f2253835e5461'},'dist/web/grip.js':{v:1}
}
window.abp = void 0;