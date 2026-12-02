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
      var alert = '<div class="OldBrowser__container" style="width:960px;">  For speed and stability when using VK, install <a href="/badbrowser.php?source=old_browser_alert" target="_blank">one of these browsers</a>.  <span class="OldBrowser__close" aria-label="Close"  role="button" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      trackOldBrowserEvent('showAlert');
    }
  } catch(e) {}
}
setTimeout(checkOldBrowser, 0);
})();
var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('3') || 4,
  id: 0,
  sex: 0,
  intnat: '1' ? true : false,
  host: 'vk.ru',
  __domain: 'vk.ru',
  loginDomain: 'https://login.vk.ru/',
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=0289c568bfeb505e68&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1675599448,"hash":"NG7ZN0iPV49aDEWdWDXJSV0sESjgiwVbfCTPt1Idzwz","reloadVersion":4},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 451912,
  stDomains: 0,
  stDomain: 'https://st6-22.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 30341,
  loginscheme: 'https',
  ip_h: '0289c568bfeb505e68',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1675599448,
  tz: 10800,
  vcost: 7,
  time: [2023, 2, 5, 15, 17, 28],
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
  push_hash: '3d1f0b5d802ec573ac',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"showServerErrorOfStudio":1,"story_reactions_sending_feature_web":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_audio_fullscreen_banner":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"groups_category_gender_choose":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"expand_web_vitals_grade":1,"page_loading_stat":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"sentry_js_api_errors_mvk_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"sentry_js_inline_scripts":1,"sentry_js_reference_errors":1,"sentry_js_lost_user_info_stats":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_use_web_new_version_lyrics":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"market_suggest_search_queries":1,"mini_apps_action_menu_mvk":1,"direct_games_safari_view_controller":1,"direct_games_install_screen_safari_view_controller":1,"apps_app_share_vk_bridge_event_disable_double_test_and_link":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"loginvk_unauthorized_force_logout":1,"loginvk_api_use_anonymous_token":1,"mail_fastchat_reforged":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests_stats":1,"mail_new_conversation_stickers_hint":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"mail_business_notify":1,"im_message_editable_sync":1,"mail_dialog_list_menu":1,"mail_new_ui_banner":1,"messages_new_empty_dialog_screen":1,"me_fc_pinned_message":1,"me_new_ads_module_detect":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_albums_autopromotion_modal":1,"market_related_items":1,"empty_tab_history_check":1,"mvk_redirect_to_app_without_target_url":1,"mvk_vkui_search":1,"mvk_search_api_prefetch":1,"one_item_post_promotion_entrypoints":1,"redesign_web_market_catalog_carts_feature":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"longread_tts_web_player":1,"mvk_waf_ajax_request_enabled":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"nospam_new_histogram":1,"longread_tts_no_stream_error":1,"messenger_make_away_link_useful":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"apps_skip_lazy_static_reload_mvk":1,"article_text_drag":1,"analytics_web_item_creation":1,"market_view_item_analytics_new":1,"market_import":1,"market_product_create_new_categories":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"stickers_keyboard_visible_reload":1,"avatar_component_refactor_web":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"mvk_profile_redesign_old_posting":1,"get_lang_shared_web":1,"get_lang_shared_mvk":1,"get_lang_shared_diff":1,"lang_sex_shared":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_enable_catalog_communities_search_v2_mvk":1,"search_enable_catalog_people_search_v2_mvk":1,"profile_redesign_onboarding":1,"search_force_update_search_friends_on_filter_change":1,"search_disable_countries_mvk":1,"vkc_app_detection_enabled":1,"mvk_lite_log_connection_listener_error":1,"marusya_web_support_proccess_commands":1,"marusia_web_music_stats":1,"profile_owner_content_tabs_settings":1,"profile_hide_country_field":1,"personal_in_vkidacc":1,"mvk_prefetch_updated_static":1,"onboarding_skip_country":1,"video_custom_tabs":1,"vkconnect_auth_security_error_popup":1,"global_init_layer_with_ge":1,"mvk_profile_cover_redesign":1,"profile_redesign_new_cover_exp":1,"mvk_skins_legacy_settings_OwnerRow":1,"friends_mvk_catalog":1,"friends_friends_mvk_catalog":1,"web_stats_send_beacon":1,"esia_verification_status":1,"mvk_games_history_back_on_exit":1,"article_tables":1,"market_web_breadcrumbs_v2":1,"vkconnect_auth_flat_button_unlock":1,"mvk_skins_legacy_base_TextInput":1,"search_global_catalog_video_suggester":1},
  ex: [],
  acl: [],
  countryISO: 'FI',
  apiConfigDomains: {
    domain: 'vk.ru',
    apiDomain: 'api.vk.ru',
    loginDomain: 'login.vk.ru',
    connectDomain: 'id.vk.ru',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="113244";

window.locDomain = vk.host.match(/[a-zA-Z]+\.[a-zA-Z]+\.?$/)[0];
var _ua = navigator.userAgent.toLowerCase();
if (/opera/i.test(_ua) || !/msie 6/i.test(_ua) || document.domain != locDomain) document.domain = locDomain;
var ___htest = (location.toString().match(/#(.*)/) || {})[1] || '', ___to;
___htest = ___htest.split('#').pop();
if (vk.al != 1 && ___htest.length && ___htest.substr(0, 1) == vk.navPrefix) {
  if (vk.al != 3 || vk.navPrefix != '!') {
    ___to = ___htest.replace(/^(\/|!)/, '');
    if (___to.match(/^([^\?]*\.php|login|mobile|away)([^a-z0-9\.]|$)/)) ___to = '';
    location.replace(location.protocol + '//' + location.host + '/' + ___to);
  }
}

var StaticFiles = {
  'dist/web/common_web.js' : {v: '309'},
  'al/common.910ab324010948c3f552.css':{v:''},'common.css':{v:1},'al/base.fb1f9176f1f18f31fafa.css':{v:''},'base.css':{v:1},'al/vkui.de52b06252859ab51a79.css':{v:''},'vkui.css':{v:1},'al/fonts_utf.2546d253c69649b0561c.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt_mac.c25dced0b5050b804f3c.css':{v:''},'fonts_cnt_mac.css':{v:1}
  ,'dist/polyfills.1881adbf36454e07c9c6.js':{v:'a69ef34dc1979f8d5126'},'dist/common.1cfe9ef5660190880ea1.js':{v:'3094df1778383cc73e82248'},'dist/web/polyfills/cookie_manager.02ec41d147c4ec59b107.js':{v:'0d028a33c5fdd52838e283f2143a60c3'},'dist/web/polyfills/intersection_observer.0062cad0ff26ba906a55.js':{v:'3651dae73da1d676cd37'},'dist/web/polyfills/resize_observer.233e96db629d43de3623.js':{v:'685418a51d9509d705d3'},'dist/web/polyfills/canvas_to_blob.fc52d154353003ac4582.js':{v:'7317b2dae6edf4aa7587e462b23b895a'},'dist/web/polyfills/object_functions.06c76fa223949a027bf2.js':{v:'e8b681406f943258346d7925b82e6243'},'dist/web/polyfills/promise_functions.66c5719129d3a45c5b29.js':{v:'c08a609e174e79347eaf8c692cf63cf3'},'dist/web/polyfills/string_functions.d2f7aff1dc899fb950c4.js':{v:'06c31459c645dd6049c4d07642d01d54'},'dist/web/polyfills/element_functions.aef2155f772e25336d96.js':{v:'149031497da70b8700dd9db7986627ba'},'dist/web/polyfills/other_functions.7ed13e49b775338d1363.js':{v:'cfa8de20d49addb171fe'},'dist/web/polyfills/array_functions.5ed53e616feed60bc4e8.js':{v:'53b5630d9d361c93a7d8a918fd06d21d'},'dist/react.6d787991b51243317269.js':{v:'cb151ae0d77e1fe8ca23'},'dist/palette.9ea530806c09cffdccbb.js':{v:'eb755f4c0ae2d4ccb762'},'dist/vkui.9ce756e79bcf283a954f.js':{v:'1c1533386eeb375c81a5'},'dist/vkcom-kit.72fe64a01981ddba762c.css':{v:'0befb8d3d0d6d17d720b'},'dist/vkcom-kit.e219774a6d53f48889e4.js':{v:''},'dist/state-management.cf1bf926d7c30fabcfb3.js':{v:'6cc8960af75d2d2cf820'},'dist/audioplayer.0851881a4eef18ffc449.js':{v:'3096f39b0abb332841c54da'},'dist/web/common_web.95eccc249ab38cb1e901.css':{v:'e25687629b034342d359823dcd170bf3'},'dist/web/common_web.6fefa188938d63cdb88d.js':{v:''},'lang3_0.js': {v: 27926657},'al/index.aee3fbaac6c198738eb2.css':{v:''},'index.css':{v:1},'dist/web/index.7a2f350114a1dd7018d8.js':{v:'fc65b9fe0fa52b2f5215f319d2e225f3'},'dist/web/index.js':{v:1},'al/login.0f3b13bfbe76343de54c.css':{v:''},'login.css':{v:1},'dist/web/language.15121ec103405bbd0274.js':{v:'778fc945cac3049d969df6a450d78b05'},'dist/web/language.js':{v:1},'dist/web/join.4914a8682d15e514a443.js':{v:'9534c83a56a2d2dc926d6a11891e4b4f'},'dist/web/join.js':{v:1},'al/join.39d28770bc36b7eb0620.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:192},'ui_controls.3c7f30df945e0514f089.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.37c5fe701b478e7ae53d.css':{v:''},'ui_gallery_core.css':{v:1},'dist/web/ui_components.5b8538f5c59cd936c097.js':{v:'a658648277af544a592c00847d33e20c'},'dist/web/ui_components.js':{v:1},'dist/b5c9c491384cad5bff37ba6c51978bcd.176124c4b1b62bc06e6a.js':{v:'6c429cc178fcd1b6a8a5'},'dist/web/sentry.765291c07556413e6600.js':{v:'c08521c00bb7db814632107e0d24f3f0'},'dist/web/sentry.js':{v:1},'dist/web/performance_observers.adac7aabe79fa6aea89a.js':{v:'b90ef4e5fd630559362bbcdcee07aef1'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.dbf33040e87be3719877.js':{v:'fe5f5f2d62cebb8be22a'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.23fba8cbeaa3ed82129d.js':{v:'ad95cc00a3524cb495943e51f4864fd4'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.855ede010bcf23de35b4.js':{v:'84423bea9307843cd614c4ce708a8f47'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.5e06c869b197a635f23b.js':{v:'0796a956023ffdb8f62851868baad644'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.c932de453ebb5522ace5.js':{v:'b44e69867deb3b4ce7e51f288b3282a9'},'ui_common.js':{v:1},'al/ui_common.52af22fe0da9c4f28b25.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.edf7c6de1ec6253b7cfc.js':{v:'795e261db986798394c6e0f0385ac3c7'},'dist/web/likes.js':{v:1},'dist/web/grip.b80e88f54cf2d58a930f.js':{v:'8bb593aa34c87fba0cb8e77b284b0e58'},'dist/web/grip.js':{v:1}
}
var abp;