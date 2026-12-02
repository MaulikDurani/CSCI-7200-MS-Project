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
  logoutUrl: 'https://login.vk.com/?act=logout&hash=f9bf4526ce30dea13a&_origin=https%3A%2F%2Fvk.com',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1655330581,"hash":"bWyMXyi0jqjlOyylT2ebXURSM9Gp8b0tzA4mqzESvlo"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 96795,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.com',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 26686,
  loginscheme: 'https',
  ip_h: 'f9bf4526ce30dea13a',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1655330581,
  tz: 10800,
  vcost: 7,
  time: [2022, 6, 16, 1, 3, 1],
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
  push_hash: '8fff547456d7de690e',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_m_web_new_stub_page":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"story_reactions_sending_feature_web":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"expand_web_vitals_grade":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"market_suggest_search_queries":1,"mini_apps_action_menu_mvk":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"mail_fastchat_reforged":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests":1,"apps_games_catalog_my_games_cloud":1,"mail_new_conversation_stickers_hint":1,"apps_vk_pay_id_new_for_market_payments":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"mail_business_notify":1,"im_archive_web":1,"im_message_editable_sync":1,"mail_dialog_list_menu":1,"mail_new_ui_banner":1,"messages_new_empty_dialog_screen":1,"me_fc_voice_asr":1,"me_new_ads_module_detect":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_albums_autopromotion_modal":1,"market_related_items":1,"empty_tab_history_check":1,"mvk_redirect_to_app_without_target_url":1,"mvk_vkui_search":1,"one_item_post_promotion_entrypoints":1,"vk_ads_tgb_run_outer_js":1,"ecomm_web_classifieds_profile":1,"vko_vk_maps_enabled":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"longread_tts_web_player":1,"classifieds_vko_subscription":1,"classifieds_vko_my_profile_black_list":1,"classifieds_vko_my_profile":1,"vko_product_removed_product_actions":1,"mvk_waf_ajax_request_enabled":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"nospam_new_histogram":1,"messenger_make_away_link_useful":1,"unauth_id_long_new_cookie_parse_in_registration":1},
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
};;vk.rv="111371";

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
  'dist/web/common_web.js' : {v: '293'},
  'al/common.3e0f0a24c6b9d83652a5.css':{v:''},'common.css':{v:1},'al/base.9c58684aff50a9c8c37f.css':{v:''},'base.css':{v:1},'al/fonts_utf.9521539dd439e0c6a9c5.css':{v:''},'fonts_utf.css':{v:1},'al/dark_theme.1e73209b3a1cf3aad8aa.css':{v:''},'dark_theme.css':{v:1},'al/fonts_cnt.5df9a2d31f91db9fc063.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/vendors.ac8882ccb20e662b7bf2.js':{v:'329aaa7eb96d8cd74472'},'dist/palette.5ee4a508ce44a8956eff.js':{v:'ee27a8a562f4dd96b24b'},'dist/lottie.7d914fa3404556039ac3.js':{v:'ce04f009a75e25b9914f'},'dist/audioplayer.d4eec03d9d198796af4b.js':{v:'293c918c65f146e22fa5b0f'},'dist/common.5b546bb276c366e66552.js':{v:'293f43c82d6d6ef31707d01'},'dist/web/common_web.3fbfc58c6961fe1032c7.js':{v:''},'lang3_0.js': {v: 27588843},'al/index.a966a1e48018257d18c5.css':{v:''},'index.css':{v:1},'dist/web/index.f3f222a057e5a4404ed6.js':{v:'261a680e0d3e3c97be904d029a1cab8d'},'dist/web/index.js':{v:1},'al/login.57ab32339fc84eded6e4.css':{v:''},'login.css':{v:1},'dist/web/language.85dc1a0708ed02dbc009.js':{v:'a32a6b3bd0d6242a8456202479c8bab1'},'dist/web/language.js':{v:1},'dist/web/join.fdad521383e43eaf71d1.js':{v:'e706c59cb6e060cb527026c43eeafeae'},'dist/web/join.js':{v:1},'al/join.c6a09e65c2a860501218.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:191},'ui_controls.15441f267b8252061bc9.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.88ad439b7b4f28094eeb.css':{v:''},'ui_gallery_core.css':{v:1},'dist/web/ui_components.73e727e97462333ac61c.js':{v:'8bb8a3f1de2902864a1bb0e7016ed385'},'dist/web/ui_components.js':{v:1},'dist/web/raven_logger.623b77e762e28b5383ed.js':{v:'6abf3dfae84b9088c4f276393284dabd'},'dist/web/raven_logger.js':{v:1},'dist/f16485426f8c06b21cfd42e8286a1c09.5481876f6802956b0802.js':{v:'42417e7d192a97cc4e33'},'dist/web/sentry.86ee6d78f130e9f51d81.js':{v:'ede57b9025a1445befa69b67ae8cfcaf'},'dist/web/sentry.js':{v:1},'dist/web/css_types.8f53544ca3d7e69ad08d.js':{v:'30902f017256536f310e'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.87ce256ec55e2e3e5ca3.js':{v:'b414b642420ac2730c4b22b7d77ad654'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.063ca481b5b6da7c2e3b.js':{v:'9adc34a6a950da15ed8381c459b33220'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.8f43b4db3c20dfa85c65.js':{v:'c9179b916177c10fe0a79bf5eb8fd99a'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.3f36d64ff9198d46ff20.js':{v:'f2a69f63aa98896d817bfb451b257319'},'ui_common.js':{v:1},'al/ui_common.f1a83e662f427df84e8c.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.a3db4009dd38cf86bd48.js':{v:'95f1bb46515b17543c8f7295962db372'},'dist/web/likes.js':{v:1},'dist/web/grip.6ef18ba8551ef589771d.js':{v:'de4cc491b8f7f106c40965a478895233'},'dist/web/grip.js':{v:1}
}
var abp;