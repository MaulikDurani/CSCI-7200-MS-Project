/*web_vitals_polyfill*/(function(){"use strict";var e,t,n,i,r,o,a,c,u,s,f,p;function l(){}return r={passive:!0,capture:!0},o=new Date,a=function n(){i=[],t=-1,e=null,f(addEventListener)},c=function i(r,o){e||(e=o,t=r,n=new Date,f(removeEventListener),u())},u=function r(){if(t>=0&&t<n-o){var a={entryType:"first-input",name:e.type,target:e.target,cancelable:e.cancelable,startTime:e.timeStamp,processingStart:e.timeStamp+t};i.forEach((function(e){e(a)})),i=[]}},s=function e(t){if(t.cancelable){var n=(t.timeStamp>1e12?new Date:performance.now())-t.timeStamp;"pointerdown"==t.type?(function(e,t){var n=function n(){c(e,t),o()},i=function e(){o()},o=function e(){removeEventListener("pointerup",n,r),removeEventListener("pointercancel",i,r)};addEventListener("pointerup",n,r),addEventListener("pointercancel",i,r)})(n,t):c(n,t)}},f=function e(t){["mousedown","keydown","touchstart","pointerdown"].forEach((function(e){return t(e,s,r)}))},p="hidden"===document.visibilityState?0:1/0,addEventListener("visibilitychange",(function e(t){"hidden"===document.visibilityState&&(p=t.timeStamp,removeEventListener("visibilitychange",e,!0))}),!0),a(),!void(self.webVitals={firstInputPolyfill:function e(t){i.push(t),u()},resetFirstInputPolyfill:a,get firstHiddenTime(){return p}}),l})()({});;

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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3245029_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505016%26utm_source%3Dvk%26utm_medium%3Dbanner%26utm_campaign%3DExpVKGameLine_all_all_all_standart%26utm_content%3Datom%26rfr%3D505016&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3245029_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505016%26utm_source%3Dvk%26utm_medium%3Dbanner%26utm_campaign%3DExpVKGameLine_all_all_all_standart%26utm_content%3Datom%26rfr%3D505016&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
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
  statsMeta: {"platform":"web2","st":false,"time":1634334196,"hash":"ZD9wAWy4tAL7xE4IqOZYNVhCSYbn3ZZsvihmYot2zh4"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 10361694,
  stDomains: 0,
  stDomain: 'https://st6-20.vk.com',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 16203,
  loginscheme: 'https',
  ip_h: '8f858161a259c6d683',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1634334195,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2021, 10, 16, 0, 43, 15],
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
  push_hash: '423a2aab07ab6f303c',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"measure_module_navigation_stats":1,"measure_module_navigation_stats_mvk":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"print_stickers_updated":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"page_loading_stat":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_mvk_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_cashback":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"messenger_web_themes_easter_egg":1,"mail_history_unread_counter_observer":1,"pinned_conversations":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"vk_mini_apps_new_web_snippet":1,"market_suggest_search_queries":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"nospam_use_new_conditions_editor":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests":1,"apps_games_catalog_my_games_cloud":1,"mvk_new_avatar_crop":1,"mail_new_conversation_stickers_hint":1,"open_update_vkpay_static":1,"apps_vk_pay_id_new_for_market_payments":1,"test_folder_masks":1,"simplified_start_conversation":1,"mt_log_disable":1,"microlandings_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"vk_bridge_support_vkwebappshownativeads":1,"market_orders_carts":1,"market_albums_version_2":1,"mail_business_notify":1,"messages_new_empty_dialog_screen":1,"me_new_ads_module_detect":1,"similar_groups_after_unsubscribe":1,"video_search_live_filter":1,"market_albums_autopromotion_modal":1,"empty_tab_history_check":1,"new_logo_2021":1,"birthday_logo_2021":1},
  ex: [],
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
};;vk.rv="108932";;if (!window.constants) { window.constants = {Groups: {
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
  'dist/web/common_web.js' : {v: '270'},
  'al/common.492f8cb761a2802b8fe5.css':{v:''},'common.css':{v:1},'al/base.5d9c2bd61934c65e5781.css':{v:''},'base.css':{v:1},'al/fonts_utf.dcddcf74e9becaf99886.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.6fd747edcb66189fd865.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/lottie.c879c49410c1c4c5065f.js':{v:'928593f6878ce74e1177'},'dist/audioplayer.55997ae2a2497f9bff70.js':{v:'36356809b1b367f2cac8'},'dist/common.7632bf5d908cc4ae3671.js':{v:'29bb7052da2bcc1ce092'},'dist/web/common_web.634aa05a703b1ca026b9.js':{v:'32c4ad4adc7dda6a784847eed270a157'},'lang3_0.js': {v: 27238903},'al/index.4be77834f4a27cf52ca1.css':{v:''},'index.css':{v:1},'dist/web/index.1e32eed38a990d5c5099.js':{v:'0f09d8441d14d68853fc0363c69e8a0d'},'dist/web/index.js':{v:1},'al/login.e9cc495cb25f64e5d11d.css':{v:''},'login.css':{v:1},'dist/web/language.b3f4b3ef40b8d3dc6f13.js':{v:'6546fca1272a141aa992d0584a1efbe0'},'dist/web/language.js':{v:1},'dist/web/join.8cad5db149dd9a9d464f.js':{v:'0bfb6dfbfc2494e4a68db14cb37cbd6f'},'dist/web/join.js':{v:1},'al/join.487f4d044fd6b0dce8f8.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:189},'ui_controls.fb4ef3361b4fd2f1a1e6.css':{v:''},'ui_controls.css':{v:1},'dist/web/raven_logger.7d833392c1fe598e9cfb.js':{v:'24ee0cb6b716ec34eb28bcfa080b1a9d'},'dist/web/raven_logger.js':{v:1},'dist/web/sentry.d2408fe94c855a6949f3.js':{v:'8b95956c093d84fc7acc4baf480083e0'},'dist/web/sentry.js':{v:1},'dist/web/css_types.d38321e993ca0c7389c9.js':{v:'4edd5ededd8eb49f660a'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.94f6f41f6baa2bb83c41.js':{v:'fec3582171e4a70cfd810fc2d81793df'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.69eb4a1c17b60f6da406.js':{v:'c54728b61563f71d5366a39883b1b8bc'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.7cd2ed52e358741c6dfb.js':{v:'1f8b9faf801f43b77f7f51dc547e0975'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.9abfcc782d4cf1a23c5c.js':{v:'97878ddbb1a98e2b0d07d0e85e7294eb'},'ui_common.js':{v:1},'al/ui_common.59e00f8d2f9e8183fe22.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.448f3ec660c6aeb4b9f8.js':{v:'02e040e7222d83d3181f53720b9d9ef0'},'dist/web/likes.js':{v:1}
}
var abp;