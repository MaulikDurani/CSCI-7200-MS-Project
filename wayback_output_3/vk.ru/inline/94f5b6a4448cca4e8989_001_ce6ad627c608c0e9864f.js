(function() {
var alertCont;
function trackOldBrowserEvent(event) {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', '/badbrowser_stat.php?act=track&event=' + event);
  xhr.send();
}
function exposeGlobals() {
  window.hideOldBrowser = function() {
    alertCont.remove();
    var date = new Date();
    date.setTime(date.getTime() + (7 * 24 * 60 * 60 * 1000));
    var expiresDate = date.toGMTString();
    var domain = window.locDomain;
    document.cookie = 'remixoldbshown=1; expires=' + expiresDate + '; path=/' + (domain ? '; domain=.' + domain : '') + ';secure';
    trackOldBrowserEvent('hideAlert');
  }
}
function checkOldBrowser() {
  if(!document.body) {
    setTimeout(checkOldBrowser, 100);
    return;
  }

  try {
    if ((true || !('noModule' in HTMLScriptElement.prototype)) && !false) {
      exposeGlobals();
      var alert = '<div class="OldBrowser__container">  Your browser is outdated. Update it or install a different one so VK works faster and more stably. <a href="/badbrowser.php?source=old_browser_alert" target="_self">Learn more</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      localStorage.setItem('remixoldbshown', location.href);
      trackOldBrowserEvent('showAlert');
    }
  } catch(e) {}
}
setTimeout(checkOldBrowser, 0);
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
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=71b6ab2788f1fdedc1&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1687140943,"hash":"xGumezehnLpJVkbH79dTAvmYbkf6rHEGYTmJdECvw5g","reloadVersion":9},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 2090385382,
  stDomains: 0,
  stDomain: 'https://st6-23.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 31217,
  loginscheme: 'https',
  ip_h: '71b6ab2788f1fdedc1',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1687140943,
  tz: 10800,
  vcost: 7,
  time: [2023, 6, 19, 5, 15, 43],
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
  push_hash: '32d578c68abc365443',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"web_stories_use_api_mark_seen":1,"registration_item_stat":1,"mute_mvk_err_peaks":1,"mini_apps_web_call_api_form_data":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_inline_scripts":1,"sentry_js_reference_errors":1,"sentry_js_lost_user_info_stats":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_unauthorized_force_logout":1,"loginvk_use_mvk_client_id":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"nospam_new_histogram":1,"market_view_item_analytics_new":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"marusia_web_music_stats":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"stories_share_playlist":1,"vkcom_app_action_sheet":1,"web_stats_reduce_debounce":1,"mvk_vkapi_throw_full_errors":1,"notify_new_events_box":1,"story_reactions_sending_feature_web":1,"profile_fix_bad_execute_response":1,"redesign_web_profile_feature":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"groups_category_gender_choose":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"mail_fastchat_reforged":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"messages_new_empty_dialog_screen":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_related_items":1,"one_item_post_promotion_entrypoints":1,"market_new_delete_modal":1,"longread_tts_web_player":1,"content_multiaccount_web_feature":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"messenger_make_away_link_useful":1,"messages_reactions":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"video_live_pinned_message":1,"article_text_drag":1,"article_comments_analytics":1,"analytics_web_item_creation":1,"market_product_create_new_categories":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"dynamic_import_new_sticker_picker_module":1,"avatar_component_refactor_web":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_force_update_search_friends_on_filter_change":1,"marusya_web_support_proccess_commands":1,"marusia_send_start_session":1,"marusia_skill_list_new":1,"vkm_widget_attaches":1,"vkm_marusia_chat":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"vkconnect_auth_security_error_popup":1,"bdate_visibility_settings":1,"webinf_ajax_response_processing_with_promise":1,"webinf_show_force_reload_modal":1,"market_categories_v2":1,"video_groups_redesign":1,"video_groups_redesign_force":1,"video_stream_optional_title_and_category":1,"article_tables":1,"market_web_breadcrumbs_v2":1,"market_web_card_gallery_video":1,"vkconnect_auth_flat_button_unlock":1,"search_video_catalog_web2":1,"market_item_review_web_photos":1,"vkconnect_auth_hide_tooltip":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"photo_editor_go_upload_web":1,"feed_web_performance_stats":1,"feed_web_skeleton_is_document_request":1,"web_spa_router":1,"market_web_item_card_dov":1,"feed_secondary_attachment_audio_redesign":1,"video_player_track_onestat_errors":1,"video_goods_recognition":1,"group_recommended_tips_web_api_prefetch":1,"redesign_web_catalog_feature":1,"mini_apps_ads_disable_multiple_shows":1,"web_vitals_inp":1,"friends_list_loading_bugfix":1,"friends_out_requests_loading_bugfix":1,"web_owner_cover_go_upload":1,"web_stories-publisher_move-to-api-and-go-upload":1,"web_groups_stories_manage_go_upload_disable":1,"multi_env_supported":1,"sentry_log_network_errors":1,"new_frame_transport_eval_sentry_log":1,"feed_web_multiaccount_ls":1,"ads_light_methods_protection":1,"search_groups_confirm_disable_safe_search_web2":1,"account_verified_link":1,"feed_primary_attachments_carousel_css_transitions":1,"friends_recommendations_view_time_statistic":1,"show_follow_button_as_add":1,"vkid_api_formatted_execute_response":1,"user_write_vkcom_cua_stats":1,"mini_apps_web_show_images_modal_enabled":1,"use_only_black_list_param_to_process_owners":1,"unique_adblock_users":1},
  ex: [],
  acl: [],
  countryISO: 'DE',
  apiConfigDomains: {
    domain: 'vk.ru',
    apiDomain: 'api.vk.ru',
    loginDomain: 'login.vk.ru',
    connectDomain: 'id.vk.ru',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="113982";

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
  'dist/web/common_web.js' : {v: '325'},
  'al/common.596b0b07cd291f74786c.css':{v:'c0736804f8502bab4f13'},'common.css':{v:1},'al/base.6266473288185c65cf53.css':{v:'a4145930019a7365c78f'},'base.css':{v:1},'al/vkui.f7e8fc2bd88405f8868f.css':{v:'a9c1ea2a244723f1d692'},'vkui.css':{v:1},'al/fonts_utf.2546d253c69649b0561c.css':{v:'2c60e9d5017b68227a8a'},'fonts_utf.css':{v:1},'al/fonts_cnt_mac.4838e9efc87cdac2ab9f.css':{v:'b2f80163277061a5d504'},'fonts_cnt_mac.css':{v:1}
  ,'dist/polyfills.e3106e211841741a2acb.js':{v:'f83cade2621bd13e09ad'},'dist/common.871ab041454c13d2ae94.js':{v:'32558c8d39f6fa858d1e17f'},'dist/web/polyfills/cookie_manager.5252c95f008d30d4b72c.js':{v:'352d83b3d947855df93fcdaebe030a88'},'dist/web/polyfills/intersection_observer.0062cad0ff26ba906a55.js':{v:'5f2aefcae6dde0878a7a'},'dist/web/polyfills/resize_observer.ec614c70294644183de3.js':{v:'0e46dac4b3f7e065c471'},'dist/web/polyfills/canvas_to_blob.d4be72f3eea3829b3233.js':{v:'b46c0cf24005ca1773bd'},'dist/web/polyfills/element_functions.fc702d3240ec27d445a4.js':{v:'eb4331e87b88eedea399'},'dist/web/polyfills/other_functions.bef58415583a3b4f3175.js':{v:'8616673465ebdced5150'},'dist/react.165cef4649bd8a815147.js':{v:'5b0798c43d15c788b7f4'},'dist/vkui.14dbc837e2e5cbdf178b.js':{v:'110fde3d0cdd727632dd'},'dist/vkcom-kit.7daaec0017c50c263545.css':{v:''},'dist/vkcom-kit.3f4d8f85df288e787617.js':{v:'1772c664f93888d9fc63'},'dist/palette.776b25502ec925245d58.css':{v:''},'dist/palette.1c04f72b0e7027a657d2.js':{v:'ef9a36772ea203e9907a'},'dist/state-management.0775fe18152624c498c8.js':{v:'b3cf94acd8559204b1fd'},'dist/audioplayer.fdd3250e1b09fb6a94c9.css':{v:''},'dist/audioplayer.4fc9794bcf978d2606b9.js':{v:'325325fabbeccfe7e003543'},'dist/web/common_web.cd0e7db0311071ecbe29.css':{v:''},'dist/web/common_web.0aaa8339e92510ac1d2d.js':{v:''},'lang3_0.js': {v: 28119015},'al/index.208c807b2a17a3820cda.css':{v:'e871ec2a2826851f0e38'},'index.css':{v:1},'dist/web/index.fd6eb468b52ccb268aff.js':{v:'1a37ac03e6226793ad6caec0e2ac6377'},'dist/web/index.js':{v:1},'al/login.1fb16561ba7cf389ea79.css':{v:'783c1177121c2c4ed6af'},'login.css':{v:1},'dist/web/language.ebffe252a6dc68e581a2.js':{v:'3c84fb224b060a6cb12f8ef0b9aa09d9'},'dist/web/language.js':{v:1},'dist/web/join.af74c663b773d7895377.js':{v:'774fff774a7deca093fe74e01fd6e731'},'dist/web/join.js':{v:1},'al/join.415ade30fd7fb57704e9.css':{v:'42d45441b707bde5da24'},'join.css':{v:1},'ui_controls.js':{v:193},'ui_controls.9aa4438b92765499d1d6.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.1e07893f2ac6ccbba84b.css':{v:'5346087744fb84366e33'},'ui_gallery_core.css':{v:1},'dist/web/ui_components.a412e0009324a9635573.js':{v:'981f78c9c8cbaac612fd8b2ee9c68a14'},'dist/web/ui_components.js':{v:1},'dist/web/site_layout.9e67d8e333352ebf03cc.js':{v:'428ba6e53085283249f1d8542477439f'},'dist/web/site_layout.js':{v:1},'dist/b5c9c491384cad5bff37ba6c51978bcd.b39c33df464e814849fa.js':{v:'65261d370b27f8ca64b9'},'dist/bbd3772e7186114b708bce2cac0c3676.d7463f913385407210a9.js':{v:'cdfd5e2db769f51e8504'},'dist/web/sentry.ceec68fffb09510e7877.js':{v:'baa11e3f4cbacb660e42e51cdc42887c'},'dist/web/sentry.js':{v:1},'dist/web/performance_observers.11fd5c6f5c867a0c7ffb.js':{v:'1d3ed37f0e427e367f1ce3f09d1293ac'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.3c013cff97e3b75bb4f7.js':{v:'a4b3d052d9977fc8691f'},'dist/web/css_types.js':{v:1},'al/vk_sans_display_faux.0620d4786eea3c244337.css':{v:'1ad0c828a1072585d29d'},'vk_sans_display_faux.css':{v:1},'al/vk_sans_display.a27c2a29f976bd96ba45.css':{v:'99af966ad6f8a905b6ca'},'vk_sans_display.css':{v:1},'dist/web/vk_sans_observer.3ada7efb5c0c1cc28da5.js':{v:'a393126ad5ec07f90b2c9d0a07047566'},'dist/web/vk_sans_observer.js':{v:1},'dist/web/unauthorized.04bbc022b6ac89f4e348.js':{v:'a49691ff6ce961b6e85f27d7e005e5e8'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.17713ccca7cc6b04752f.js':{v:'8e7b8f5aff311c74e1f8fb48dbc1898a'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.601a0c815facca8e39a1.js':{v:'030961c7f73aea66b8ec649081fb5762'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.390880d12cf5e98fa7a6.js':{v:'8a6b240914dd2c79ff9318c65852788d'},'dist/web/ui_common.js':{v:1},'al/ui_common.13c13fdde8cf70b8af9b.css':{v:'e3832f3ecea4ecc670d1'},'ui_common.css':{v:1},'dist/web/likes.daae05b1b6fac1016df5.js':{v:'2cc5a38fa201f2904447ee2a9a475604'},'dist/web/likes.js':{v:1},'dist/web/grip.ea055ab1e8e35ec32d8e.js':{v:'865a911c749df25ffb5505a49a00962e'},'dist/web/grip.js':{v:1}
}
window.abp = void 0;