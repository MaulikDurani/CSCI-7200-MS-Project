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
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=89c1ccca650fbd833f&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1661094726,"hash":"RQx7ngLi5SvRHPQ8lByY1V2nTKqRsZtucvAnv5BRfI8","reloadVersion":0},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 6878592,
  stDomains: 0,
  stDomain: 'https://st.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 31855,
  loginscheme: 'https',
  ip_h: '89c1ccca650fbd833f',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1661094726,
  tz: 10800,
  vcost: 7,
  time: [2022, 8, 21, 18, 12, 6],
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
  push_hash: '677faab7b12501f9ed',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"web_stats_transport_debugger":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"story_reactions_sending_feature_web":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"groups_category_gender_choose":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"expand_web_vitals_grade":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"market_suggest_search_queries":1,"mini_apps_action_menu_mvk":1,"direct_games_safari_view_controller":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"mail_fastchat_reforged":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests":1,"mail_new_conversation_stickers_hint":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"mvk_watch_css_selectors":1,"mail_business_notify":1,"im_message_editable_sync":1,"mail_dialog_list_menu":1,"mail_new_ui_banner":1,"messages_new_empty_dialog_screen":1,"me_new_ads_module_detect":1,"im_clocks_fix":1,"me_re_disable_merge_convos":1,"similar_groups_after_unsubscribe":1,"market_albums_autopromotion_modal":1,"market_related_items":1,"empty_tab_history_check":1,"mvk_redirect_to_app_without_target_url":1,"mvk_vkui_search":1,"one_item_post_promotion_entrypoints":1,"ecomm_web_classifieds_profile":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"longread_tts_web_player":1,"classifieds_vko_subscription":1,"vko_product_removed_product_actions":1,"mvk_waf_ajax_request_enabled":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"nospam_new_histogram":1,"messenger_make_away_link_useful":1,"search_mvk_menu_link":1,"article_autoplay_tooltip":1,"article_multilists":1,"apps_skip_lazy_static_reload_mvk":1,"article_text_drag":1},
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
};;vk.rv="111935";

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
  'dist/web/common_web.js' : {v: '295'},
  'al/common.66b206ae98dbf0dfaedc.css':{v:''},'common.css':{v:1},'al/base.45aebf151250a8bad3da.css':{v:''},'base.css':{v:1},'al/fonts_utf.9521539dd439e0c6a9c5.css':{v:''},'fonts_utf.css':{v:1},'al/dark_theme.1e73209b3a1cf3aad8aa.css':{v:''},'dark_theme.css':{v:1},'al/fonts_cnt_mac.7f6561d492800d8bd061.css':{v:''},'fonts_cnt_mac.css':{v:1}
  ,'dist/vendors.aa2cdbb342cdb838f4ed.js':{v:'4e0b1cf0f39c9b3f036c'},'dist/palette.4bf277d762d64ef3a7d6.js':{v:'b68dce9304b8c6b2f831'},'dist/audioplayer.61e4a40da9ca78879c78.js':{v:'295e43035f19addf0a648db'},'dist/lottie.7d914fa3404556039ac3.js':{v:'ce04f009a75e25b9914f'},'dist/common.da0c6d49da27bc437515.js':{v:'2955d4f689a724ae8ec654b'},'dist/web/common_web.97143c0df0cda22c59d8.js':{v:''},'lang3_0.js': {v: 27684912},'al/index.3cd0b165881304dcd0e3.css':{v:''},'index.css':{v:1},'dist/web/index.f3f222a057e5a4404ed6.js':{v:'261a680e0d3e3c97be904d029a1cab8d'},'dist/web/index.js':{v:1},'al/login.ad3939691002a726e5a1.css':{v:''},'login.css':{v:1},'dist/web/language.85dc1a0708ed02dbc009.js':{v:'2cd5f41f7f1998454bfd3905bf28187b'},'dist/web/language.js':{v:1},'dist/web/join.59a60e60deab73880946.js':{v:'dbb64488146600f510f5ca32ae0c07f9'},'dist/web/join.js':{v:1},'al/join.d1e417a774499b6fb19f.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:191},'ui_controls.d4179a6a70bbcd574f8f.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.88ad439b7b4f28094eeb.css':{v:''},'ui_gallery_core.css':{v:1},'dist/web/ui_components.73e727e97462333ac61c.js':{v:'8bb8a3f1de2902864a1bb0e7016ed385'},'dist/web/ui_components.js':{v:1},'dist/web/raven_logger.623b77e762e28b5383ed.js':{v:'6abf3dfae84b9088c4f276393284dabd'},'dist/web/raven_logger.js':{v:1},'dist/69cbb29d1f77a86f9937b18d5913dcf6.1d0423950e7d4e449eca.js':{v:'f50a6bc3b63b9af5cf6c'},'dist/bbd3772e7186114b708bce2cac0c3676.4b6f07bd6911a346108f.js':{v:'7b7b31f7d2cb4ce70ac0'},'dist/web/sentry.1826ba13ae4a5d83f9e4.js':{v:'98d13c53f2f56da8b8a3a0a29ec6d325'},'dist/web/sentry.js':{v:1},'dist/web/css_types.8f53544ca3d7e69ad08d.js':{v:'8fc29cc169b58ca6d004'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.87ce256ec55e2e3e5ca3.js':{v:'b414b642420ac2730c4b22b7d77ad654'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.063ca481b5b6da7c2e3b.js':{v:'8d6f1578d61ad984a044f071f4d41fe2'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.8f43b4db3c20dfa85c65.js':{v:'c9179b916177c10fe0a79bf5eb8fd99a'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.a6abbae213870a1d6df3.js':{v:'2f3b457b2b29d6a5d5c1e41dda783fef'},'ui_common.js':{v:1},'al/ui_common.dc22af76dfeba1c44371.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.dc023372a4b0549e2e40.js':{v:'8ef083751b30e98c6b97e69cea63f950'},'dist/web/likes.js':{v:1},'dist/web/grip.d2db1cda66e00d7c19b6.js':{v:'8d74051c89a0fb72875c9605bac7ea6e'},'dist/web/grip.js':{v:1}
}
var abp;