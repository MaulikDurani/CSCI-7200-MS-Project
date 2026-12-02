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
  loginDomain: 'https://login.vk.com/',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1644961345,"hash":"xzaVbSbfyJz15kQpR20ZHZNbY84Kozz8ZGpAZlZzDm0"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 15465488,
  stDomains: 0,
  stDomain: 'https://st6-22.vk.com',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 27098,
  loginscheme: 'https',
  ip_h: '04a5fee7804d75fc73',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1644961345,
  tz: 10800,
  vcost: 7,
  time: [2022, 2, 16, 0, 42, 25],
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
  push_hash: '1877936c64cb36a35c',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"expand_web_vitals_grade":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"mvk_fallback_css":1,"mvk_fallback_js":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_cashback":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"pinned_conversations":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"vk_mini_apps_new_web_snippet":1,"market_suggest_search_queries":1,"mini_apps_action_menu_mvk":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"mail_fastchat_reforged":1,"nospam_use_new_conditions_editor":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests":1,"apps_games_catalog_my_games_cloud":1,"mvk_new_avatar_crop":1,"mail_new_conversation_stickers_hint":1,"apps_vk_pay_id_new_for_market_payments":1,"test_folder_masks":1,"simplified_start_conversation":1,"mt_log_disable":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"vk_bridge_support_vkwebappshownativeads":1,"market_albums_version_2_dnd":1,"mail_business_notify":1,"im_archive_web":1,"messages_new_empty_dialog_screen":1,"me_new_ads_module_detect":1,"similar_groups_after_unsubscribe":1,"market_albums_autopromotion_modal":1,"market_related_items":1,"empty_tab_history_check":1,"messages_see_invite_link_all":1,"mvk_redirect_to_app_without_target_url":1,"one_item_post_promotion_entrypoints":1,"vk_ads_tgb_run_outer_js":1,"mail_detect_can_pin_by_lastmsg":1,"ecomm_web_classifieds_profile":1},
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
};;vk.rv="110182";;if (!window.constants) { window.constants = {Groups: {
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
  'dist/web/common_web.js' : {v: '284'},
  'al/common.f84a0447a08d7ec4b4ff.css':{v:''},'common.css':{v:1},'al/base.63f3b0ff342e8cd11b70.css':{v:''},'base.css':{v:1},'al/fonts_utf.9521539dd439e0c6a9c5.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.5df9a2d31f91db9fc063.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/lottie.7d914fa3404556039ac3.js':{v:'ce04f009a75e25b9914f'},'dist/audioplayer.5572eafe97c0eb45d3ea.js':{v:'2849e825226014c7d818cb1'},'dist/common.94a9426509e781351835.js':{v:'28450587254dc64233d9b06'},'dist/web/common_web.976d3bddffc1e7b2eeee.js':{v:''},'lang3_0.js': {v: 27416022},'al/index.dd19b5c572220c527c8d.css':{v:''},'index.css':{v:1},'dist/web/index.08fc37bc2729c232e1f1.js':{v:'f9103a7cf32c2c2f22814a2966f7f789'},'dist/web/index.js':{v:1},'al/login.afb6ce10a5ce51f3f4fa.css':{v:''},'login.css':{v:1},'dist/web/language.94f7cc7d772856f3cb09.js':{v:'d56e4f7030945e01b9fa8a7edaf72c7e'},'dist/web/language.js':{v:1},'dist/web/join.7a41af2cddc1e1fe785c.js':{v:'287df8044e25ec67e3767372b24fbbd2'},'dist/web/join.js':{v:1},'al/join.85f4dd44d222aa092fa7.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:189},'ui_controls.f70e4be71f72c3875cb9.css':{v:''},'ui_controls.css':{v:1},'dist/web/raven_logger.1fb2cb92c551d97ea3d3.js':{v:'4a5055d11b33f0572092c3532510d90d'},'dist/web/raven_logger.js':{v:1},'dist/web/sentry.8f7fad5d8187caf1423c.js':{v:'2bc7354232b710e06130e9bfa4554182'},'dist/web/sentry.js':{v:1},'dist/web/css_types.c63bb244eb6648e4993e.js':{v:'84be6e834b15ab3cce61'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.b55b4442fe19be2557e1.js':{v:'eff064a49c844e43c37a9e1aabee2a59'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.c7d628b9af7b81a8f27e.js':{v:'c422c8ef9af54f7075fcd18e2386f3c6'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.b8b29b9f23867ceca06a.js':{v:'174c50d85e1022a223d515c903b9a92b'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.1b747ad51a6188b59d2b.js':{v:'bd7395ac882e83f3a9be127ce3c50a7d'},'ui_common.js':{v:1},'al/ui_common.558eee112bc07ffb9b8b.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.c8308e6d45e0e7b7c94c.js':{v:'3c1df854411536bdf0b8d30fc69cee91'},'dist/web/likes.js':{v:1}
}
var abp;