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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3209701_2013454%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505013%26rfr%3D505013%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3209701_2013454%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505013%26rfr%3D505013%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      trackOldBrowserEvent('showAlert_atom');
    } else {
      if (browserVersion < lastVersions[browserName] - 1) {
        trackOldBrowserEvent('badBrowser' + (lastVersions[browserName] - browserVersion));
      }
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
  statsMeta: {"platform":"web2","st":false,"time":1629063493,"hash":"6Sh0Zm0q8zvghAci4W9NZuFmuQe7I5D9Rak5CuZ6t6T"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 730079,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.com',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 21543,
  loginscheme: 'https',
  ip_h: '70846bfe8820ce0164',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1629063493,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2021, 8, 16, 0, 38, 13],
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
  push_hash: '23eb98aaec96105b3f',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"measure_module_navigation_stats":1,"measure_module_navigation_stats_mvk":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"page_loading_stat":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_cashback":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"mail_history_unread_counter_observer":1,"pinned_conversations":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1,"vk_mini_apps_new_web_snippet":1,"market_suggest_search_queries":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"nospam_use_new_conditions_editor":1,"inline_attaches_icons":1,"mvk_quick_search_canceled_requests":1,"apps_games_catalog_my_games_cloud":1,"mvk_new_avatar_crop":1,"mail_new_conversation_stickers_hint":1,"test_folder_masks":1,"simplified_start_conversation":1,"mt_log_disable":1,"static_bump_for_unexpected_state":1,"microlandings_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"vk_bridge_support_vkwebappshownativeads":1,"market_orders_carts":1},
  ex: [],
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.com',
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
    connectDomain: 'connect.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="108210";;if (!window.constants) { window.constants = {Groups: {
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
  'dist/web/common_web.js' : {v: '262'},
  'al/common.0eab74e434690e64c804.css':{v:''},'common.css':{v:1},'al/base.0d4569037635ee5dd02c.css':{v:''},'base.css':{v:1},'al/fonts_utf.28c78210ed2708e599a9.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.844006a53604399a986b.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/bundles/evbus.db620810d528de983a46.js':{v:'ee27312926fddca49e6a'},'dist/bundles/lottie.786b1fc6717e2a8eb385.js':{v:'3672aabe71f1c1e08d44'},'dist/bundles/audioplayer.976a26ab2ad5af2ab586.js':{v:'e6f283e6ad7c6337e1e3'},'dist/bundles/common.6bfb8dc0ec8b2a36d69a.js':{v:'f3f41a9ce32c7d7b2f27'},'dist/web/common_web.46b953ecc3a8d7e0af59.js':{v:'175b0e9d03ea33c3305bc4b72544a854'},'lang3_0.js': {v: 27151058},'al/index.53930564d38e73adf415.css':{v:''},'index.css':{v:1},'dist/web/index.3b784ec88b37eed1caeb.js':{v:'ee38d8666f5804015ebc440f5e4c969d'},'dist/web/index.js':{v:1},'al/login.96b63507659f91ba1a16.css':{v:''},'login.css':{v:1},'dist/web/language.411d95962162052ddb48.js':{v:'687acc1d86e60dbe28e4690df3ea529c'},'dist/web/language.js':{v:1},'dist/web/join.61cbff1f6dadd9c0b611.js':{v:'30adbb4ade23d8f8b742f096e0f2190b'},'dist/web/join.js':{v:1},'al/join.962088c6ed7d4683ab91.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:189},'ui_controls.34bef7c8ef12163fd433.css':{v:''},'ui_controls.css':{v:1},'dist/web/raven_logger.8c53558d9c644c6b670c.js':{v:'35233ea3e29d4f133fe0d64a08cca02a'},'dist/web/raven_logger.js':{v:1},'dist/web/css_types.339fb3aa6bdaabab7f34.js':{v:'303fc3caf4ff0b5b8061'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.2bb29c7de1bfebf8f7e4.js':{v:'7de62e6c6addfcd3d001a7c6414de2fe'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.d5d628c0ce6c849661ec.js':{v:'0751168ced756078085f896b649867df'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.73537fa100dfbe0cbc05.js':{v:'fac8c0ad0ab7f52e3f571f34a0bd83e0'},'dist/web/page_layout.js':{v:1},'dist/bundles/33a5992d32075c2b3f8410e257bb594f.57f3b5812a8dbd5a9d31.js':{v:'fe973f1d2032fd3ca234'},'dist/bundles/8c7cb80fc750b3d5a6ad025449fb24a3.15927f43a2f4b5ef3866.js':{v:'545294ecc1ad391da548'},'dist/web/ui_common.8cb6f41158453c855770.js':{v:'64b91fd275814d054bac2f3161489342'},'ui_common.js':{v:1},'al/ui_common.c1853e8d2dca14245810.css':{v:''},'ui_common.css':{v:1},'dist/bundles/f8a3b0b69a90b5305d627c89f0bd674e.8928de80efbf0af2ddec.js':{v:'8915d78edfbb728b3813'},'dist/web/likes.ded85551a348a4e7331c.js':{v:'99848eb00b807de18968f8bd366e43be'},'dist/web/likes.js':{v:1}
}
var abp;