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
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1650074744,"hash":"UNjWMS5DJZOmxleqSNydg2gbPJNz9V5JV0YXpwj4ZAg"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 14906835,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.com',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 26491,
  loginscheme: 'https',
  ip_h: '76674f98eb5a00ac50',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1650074744,
  tz: 10800,
  vcost: 7,
  time: [2022, 4, 16, 5, 5, 44],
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
  push_hash: '2db2197f21ec87e062',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"expand_web_vitals_grade":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"mvk_fallback_css":1,"mvk_fallback_js":1,"mvk_new_static_key":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"vk_mini_apps_new_web_snippet":1,"market_suggest_search_queries":1,"mini_apps_action_menu_mvk":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"mail_fastchat_reforged":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests":1,"apps_games_catalog_my_games_cloud":1,"mvk_new_avatar_crop":1,"mail_new_conversation_stickers_hint":1,"apps_vk_pay_id_new_for_market_payments":1,"test_folder_masks":1,"simplified_start_conversation":1,"mt_log_disable":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"vk_bridge_support_vkwebappshownativeads":1,"market_albums_version_2_dnd":1,"mail_business_notify":1,"im_archive_web":1,"im_message_editable_sync":1,"mail_dialog_list_menu":1,"messages_new_empty_dialog_screen":1,"me_fc_voice_asr":1,"me_new_ads_module_detect":1,"im_clocks_fix":1,"me_re_api_execute":1,"similar_groups_after_unsubscribe":1,"market_albums_autopromotion_modal":1,"market_related_items":1,"empty_tab_history_check":1,"mvk_redirect_to_app_without_target_url":1,"mvk_vkui_search":1,"one_item_post_promotion_entrypoints":1,"vk_ads_tgb_run_outer_js":1,"ecomm_web_classifieds_profile":1,"waf_ajax_headers_check":1,"cookie_lite_js_save_stat":1,"longread_tts_web_player":1,"mvk_waf_ajax_request_enabled":1,"groups_settings_tooltip":1,"nospam_new_histogram":1},
  ex: [],
  acl: [],
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.com',
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
    connectDomain: 'id.vk.com',
  },
  messenger: {
    topMessengerResetTimeout: 1500
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="110833";;if (!window.constants) { window.constants = {Groups: {
  GROUPS_ADMIN_LEVEL_USER: 0,
  GROUPS_ADMIN_LEVEL_MODERATOR: 1,
  GROUPS_ADMIN_LEVEL_EDITOR: 2,
  GROUPS_ADMIN_LEVEL_ADMINISTRATOR: 3,
  GROUPS_ADMIN_LEVEL_HOST: 4,
  GROUPS_ADMIN_LEVEL_EVENT_CREATOR: 5,
  GROUPS_ADMIN_LEVEL_CREATOR: 6,
  GROUPS_ADMIN_PSEUDO_LEVEL_ADVERTISER: 100
}}; };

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
  'dist/web/common_web.js' : {v: '288'},
  'al/common.416d08fc34e60f656bed.css':{v:''},'common.css':{v:1},'al/base.acd3962f2d08c51c6e58.css':{v:''},'base.css':{v:1},'al/fonts_utf.9521539dd439e0c6a9c5.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.5df9a2d31f91db9fc063.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/lottie.7d914fa3404556039ac3.js':{v:'ce04f009a75e25b9914f'},'dist/audioplayer.f284ba2d316195cd9479.js':{v:'28867cf11de0fab61e65a92'},'dist/common.5a5e761b03112e4840d6.js':{v:'288a514da31d14e4831b40d'},'dist/web/common_web.df79fb1761f8d8c9e056.js':{v:''},'lang3_0.js': {v: 27501245},'al/index.88796e5f4c6b503c58b6.css':{v:''},'index.css':{v:1},'dist/web/index.08fc37bc2729c232e1f1.js':{v:'f9103a7cf32c2c2f22814a2966f7f789'},'dist/web/index.js':{v:1},'al/login.035564d17692ab847c48.css':{v:''},'login.css':{v:1},'dist/web/language.94f7cc7d772856f3cb09.js':{v:'f81f206ba96f16596a83a113556dba2c'},'dist/web/language.js':{v:1},'dist/web/join.1ff23205e538cdcfea9d.js':{v:'49ed7f1af64c2d9af174840695b36fb7'},'dist/web/join.js':{v:1},'al/join.83a861d594f8aa010650.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:190},'ui_controls.325c38d2ef9ee89be7b5.css':{v:''},'ui_controls.css':{v:1},'dist/web/raven_logger.1fb2cb92c551d97ea3d3.js':{v:'4a5055d11b33f0572092c3532510d90d'},'dist/web/raven_logger.js':{v:1},'dist/f16485426f8c06b21cfd42e8286a1c09.64033124f18bb37f0fa5.js':{v:'b05a833de8a4dbfe180c'},'dist/web/sentry.a7e6eae6a04b48d61e74.js':{v:'24a8f320d02558dd432fc759a7598a9c'},'dist/web/sentry.js':{v:1},'dist/web/css_types.c8c8cbae99af2a8da918.js':{v:'43ad010d3060c52e4e29'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.b55b4442fe19be2557e1.js':{v:'eff064a49c844e43c37a9e1aabee2a59'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.c7d628b9af7b81a8f27e.js':{v:'880470dd50c9be976a3fa3158cb4dca6'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.b8b29b9f23867ceca06a.js':{v:'174c50d85e1022a223d515c903b9a92b'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.1b747ad51a6188b59d2b.js':{v:'4b8646e1dd6807bffc093a73cdfee137'},'ui_common.js':{v:1},'al/ui_common.8925ce1160030ab1d7ca.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.5ff91b051984f6744f43.js':{v:'b4792a28a7cc202692eeffa907459c4f'},'dist/web/likes.js':{v:1},'dist/web/grip.2bb10fa6ebc26aba54f0.js':{v:'d462ebb289917abed0b24a7926238bd6'},'dist/web/grip.js':{v:1}
}
var abp;