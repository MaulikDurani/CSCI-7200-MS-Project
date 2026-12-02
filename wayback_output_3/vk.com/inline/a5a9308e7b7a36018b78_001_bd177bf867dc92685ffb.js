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
    trackOldBrowserEvent('hideAlert_atom');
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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3245029_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505022%26utm_source%3Dvk%26utm_medium%3Dbanner%26utm_campaign%3DExpVKGameLine_all_all_all_standart%26utm_content%3Datom%26rfr%3D505022&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3245029_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505022%26utm_source%3Dvk%26utm_medium%3Dbanner%26utm_campaign%3DExpVKGameLine_all_all_all_standart%26utm_content%3Datom%26rfr%3D505022&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      trackOldBrowserEvent('showAlert_atom');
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
  host: 'vk.com',
  __domain: 'vk.com',
  loginDomain: 'https://login.vk.com/',
  logoutUrl: 'https://login.vk.com/?act=logout&hash=29659447be35a0b9a9&_origin=https%3A%2F%2Fvk.com&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1676496603,"hash":"0AKZX5oZ0Wj4zs8XDbqW7cfbufOzKFHEtMKsdZwF4Dk","reloadVersion":4},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 6086445,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.com',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 32515,
  loginscheme: 'https',
  ip_h: '29659447be35a0b9a9',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1676496603,
  tz: 10800,
  vcost: 7,
  time: [2023, 2, 16, 0, 30, 3],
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
  push_hash: '2a93bb705b93a77b5b',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_m_web_new_stub_page":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"showServerErrorOfStudio":1,"story_reactions_sending_feature_web":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_audio_fullscreen_banner":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"groups_category_gender_choose":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"expand_web_vitals_grade":1,"page_loading_stat":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"sentry_js_api_errors_mvk_integration":1,"sentry_js_static_errors_mvk_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"sentry_js_inline_scripts":1,"sentry_js_reference_errors":1,"sentry_js_lost_user_info_stats":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"audio_unauth_preview":1,"audio_use_web_new_version_lyrics":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"market_suggest_search_queries":1,"mini_apps_action_menu_mvk":1,"direct_games_safari_view_controller":1,"direct_games_install_screen_safari_view_controller":1,"apps_app_share_vk_bridge_event_disable_double_test_and_link":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"loginvk_unauthorized_force_logout":1,"loginvk_api_use_anonymous_token":1,"mail_fastchat_reforged":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests_stats":1,"apps_games_catalog_my_games_cloud":1,"mail_new_conversation_stickers_hint":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"mail_business_notify":1,"im_message_editable_sync":1,"mail_dialog_list_menu":1,"mail_new_ui_banner":1,"messages_new_empty_dialog_screen":1,"me_fc_pinned_message":1,"me_new_ads_module_detect":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_albums_autopromotion_modal":1,"market_related_items":1,"empty_tab_history_check":1,"mvk_redirect_to_app_without_target_url":1,"mvk_vkui_search":1,"mvk_search_api_prefetch":1,"one_item_post_promotion_entrypoints":1,"redesign_web_market_catalog_carts_feature":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"longread_tts_web_player":1,"mvk_waf_ajax_request_enabled":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"nospam_new_histogram":1,"longread_tts_no_stream_error":1,"messenger_make_away_link_useful":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"apps_skip_lazy_static_reload_mvk":1,"article_text_drag":1,"analytics_web_item_creation":1,"market_view_item_analytics_new":1,"market_import":1,"market_product_create_new_categories":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"avatar_component_refactor_web":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"mvk_profile_redesign_old_posting":1,"get_lang_shared_web":1,"get_lang_shared_mvk":1,"get_lang_shared_diff":1,"lang_sex_shared":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_enable_catalog_communities_search_v2_mvk":1,"search_enable_catalog_people_search_v2_mvk":1,"profile_redesign_onboarding":1,"search_force_update_search_friends_on_filter_change":1,"search_disable_countries_mvk":1,"vkc_app_detection_enabled":1,"mvk_lite_log_connection_listener_error":1,"marusya_web_support_proccess_commands":1,"marusia_web_music_stats":1,"profile_owner_content_tabs_settings":1,"profile_hide_country_field":1,"personal_in_vkidacc":1,"mvk_prefetch_updated_static":1,"onboarding_skip_country":1,"video_custom_tabs":1,"vkconnect_auth_security_error_popup":1,"mvk_profile_cover_redesign":1,"profile_redesign_new_cover_exp":1,"market_categories_v2":1,"mvk_skins_legacy_settings_OwnerRow":1,"friends_mvk_catalog":1,"friends_friends_mvk_catalog":1,"web_stats_send_beacon":1,"groups_mvk_catalog":1,"friend_groups_mvk_catalog":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"mvk_games_history_back_on_exit":1,"article_tables":1,"market_web_breadcrumbs_v2":1,"enable_clips_mvk_upload":1,"vkconnect_auth_flat_button_unlock":1,"stories_share_playlist":1,"mvk_skins_legacy_base_TextInput":1},
  ex: [],
  acl: [],
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.com',
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
    connectDomain: 'id.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="113327";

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
  'dist/web/common_web.js' : {v: '310'},
  'al/common.8993b614689b5ca29d38.css':{v:''},'common.css':{v:1},'al/base.a1a652d6c51c03e83157.css':{v:''},'base.css':{v:1},'al/vkui.6fc5f769d34bd7686a9a.css':{v:''},'vkui.css':{v:1},'al/fonts_utf.2546d253c69649b0561c.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.a289ed70815ffbd082ae.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/polyfills.1881adbf36454e07c9c6.js':{v:'a69ef34dc1979f8d5126'},'dist/web/polyfills/string_functions.d2f7aff1dc899fb950c4.js':{v:'06c31459c645dd6049c4d07642d01d54'},'dist/react.6d787991b51243317269.js':{v:'cb151ae0d77e1fe8ca23'},'dist/palette.28ed80ebcd89c370bca4.js':{v:'386f0071c6896fb9059f'},'dist/vkui.9ce756e79bcf283a954f.js':{v:'5eb5a7ee233ac697b166'},'dist/vkcom-kit.b02583029335091c5abf.css':{v:'aa69cca5aa3f9da6fb5d'},'dist/vkcom-kit.562dbbeb6b7847a62bc3.js':{v:''},'dist/state-management.bb1e1832d49618602ef0.js':{v:'d19fe3451e889e69dbe4'},'dist/audioplayer.4403ba0588352821d607.js':{v:'3101894a328928e10430a85'},'dist/common.14540f1b66a1ad534276.js':{v:'310f907de91365ebfdc2542'},'dist/web/common_web.95eccc249ab38cb1e901.css':{v:'ca3d23592c5d74cf8176921e5a3e2876'},'dist/web/common_web.70a7070578c3d4c6e9d6.js':{v:''},'lang3_0.js': {v: 27941610},'al/index.90877ff3ff1130a178cd.css':{v:''},'index.css':{v:1},'dist/web/index.0931bc4fecaa8d84c565.js':{v:'73fe6b26b9835e311d0ee1e33fce91de'},'dist/web/index.js':{v:1},'al/login.d506bc8ce39215c29af0.css':{v:''},'login.css':{v:1},'dist/web/language.d339496696d5e429628b.js':{v:'441162b3e80c13c0da4c271f9cc7b3a0'},'dist/web/language.js':{v:1},'dist/web/join.6f92274fdb1128192bb5.js':{v:'6ff85b7def57d2a5b9b25409050687be'},'dist/web/join.js':{v:1},'al/join.40e2b46fc7a8e1b996fa.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:192},'ui_controls.3c7f30df945e0514f089.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.37c5fe701b478e7ae53d.css':{v:''},'ui_gallery_core.css':{v:1},'dist/web/ui_components.46f1504264e64b6ce655.js':{v:'9c153a0e93747a06f50df741c5e2bd76'},'dist/web/ui_components.js':{v:1},'dist/b5c9c491384cad5bff37ba6c51978bcd.9ad85430c6730b3b56f4.js':{v:'b2ec1b34346aed5c8376'},'dist/web/sentry.2363c6ec242bc1d06309.js':{v:'67fec22f2ce7c2ed1c2ab34229a3eb00'},'dist/web/sentry.js':{v:1},'dist/web/performance_observers.2498c067f2dd4f142b98.js':{v:'2f0dcf422ceb62c0d2bd7568f2293e33'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.9345eb394b7d4d7e68a9.js':{v:'f6dbdbc1de537596e14e'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.77f47b9a1fde0f237e7e.js':{v:'b51a37049453b659c892c70f136cd7ae'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.eafd4d4aa0ae5bbfd7e6.js':{v:'a73adfb8fd6e0413085d78a67df5c20f'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.06e7dab46f80ee8d00e5.js':{v:'a54c8090265412942e672c4fdcade921'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.810fa9bb924bd73351ba.js':{v:'e4c83e39926019769c326a36e9773fda'},'ui_common.js':{v:1},'al/ui_common.0a29c544720bdcf89154.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.5b0ff79f63b217b428b1.js':{v:'4e743757c9fda620fa9be3d9963b74f8'},'dist/web/likes.js':{v:1}
}
var abp;