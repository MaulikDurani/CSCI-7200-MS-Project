(function(){"use strict";var e,t,n,i,r,o,a,c,u,s,f,p;function l(){}return r={passive:!0,capture:!0},o=new Date,a=function n(){i=[],t=-1,e=null,f(addEventListener)},c=function i(r,o){e||(e=o,t=r,n=new Date,f(removeEventListener),u())},u=function r(){if(t>=0&&t<n-o){var a={entryType:"first-input",name:e.type,target:e.target,cancelable:e.cancelable,startTime:e.timeStamp,processingStart:e.timeStamp+t};i.forEach((function(e){e(a)})),i=[]}},s=function e(t){if(t.cancelable){var n=(t.timeStamp>1e12?new Date:performance.now())-t.timeStamp;"pointerdown"==t.type?(function(e,t){var n=function n(){c(e,t),o()},i=function e(){o()},o=function e(){removeEventListener("pointerup",n,r),removeEventListener("pointercancel",i,r)};addEventListener("pointerup",n,r),addEventListener("pointercancel",i,r)})(n,t):c(n,t)}},f=function e(t){["mousedown","keydown","touchstart","pointerdown"].forEach((function(e){return t(e,s,r)}))},p="hidden"===document.visibilityState?0:1/0,addEventListener("visibilitychange",(function e(t){"hidden"===document.visibilityState&&(p=t.timeStamp,removeEventListener("visibilitychange",e,!0))}),!0),a(),!void(self.webVitals={firstInputPolyfill:function e(t){i.push(t),u()},resetFirstInputPolyfill:a,get firstHiddenTime(){return p}}),l})()({});;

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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3209699_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505012%26rfr%3D505012%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3209699_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505012%26rfr%3D505012%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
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
  statsMeta: {"platform":"web2","st":false,"time":1623818536,"hash":"eGJyftHCcQNwtBFX1CR9FgvTkxcFWvCaoC1N0HrGeYL"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 8315427,
  stDomains: 0,
  stDomain: 'https://st6-23.vk.com',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 14178,
  loginscheme: 'https',
  ip_h: '5e23bfee1633fab608',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1623818536,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2021, 6, 16, 7, 42, 16],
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
  push_hash: '4da287e8755436f7f0',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"page_loading_stat":1,"narratives_new":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_cashback":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"mail_history_unread_counter_observer":1,"pinned_conversations":1,"messenger_empty_pinned_support":1,"market_catalog_fixed_header":1,"force_act_in_get_params":1,"vk_mini_apps_new_web_snippet":1,"market_suggest_search_queries":1,"mail_longpoll_unread_counter":1,"faq_clean_up_extra_spaces":1,"nospam_use_new_conditions_editor":1,"mvk_quick_search_canceled_requests":1,"mvk_new_avatar_crop":1,"test_folder_masks":1},
  ex: [],
  countryISO: 'US',
  apiConfigDomains: {
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="107520";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '248'},
  'al/common.7477ce280462eaf3811a.css':{v:''},'common.css':{v:1},'al/base.946e16181022949f5f64.css':{v:''},'base.css':{v:1},'al/fonts_utf.15d6f42d79fd5c9fb64e.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.3be257f36d69fd8507c4.css':{v:''},'fonts_cnt.css':{v:1}
  ,'cmodules/bundles/evbus.db620810d528de983a46.js':{v:'ee27312926fddca49e6a'},'cmodules/bundles/lottie.786b1fc6717e2a8eb385.js':{v:'3672aabe71f1c1e08d44'},'cmodules/bundles/audioplayer.f36e02630bd61745d6f4.js':{v:'60d78e732f50c3918916'},'cmodules/bundles/common.9b233ee597cdb902e7c4.js':{v:'0ae0cd41e56800f1eb2f'},'cmodules/web/common_web.98df0796a4f6a9c3dc4c.js':{v:'a6080f98aa3d8988efb618ff35d836cd'},'lang3_0.js': {v: 27063642},'al/index.c5be8c0e3c9122ee3fae.css':{v:''},'index.css':{v:1},'cmodules/web/index.491fe82d7da7a2dffa62.js':{v:'fc21df67fc10ed0c0dfd2237656b329b'},'cmodules/web/index.js':{v:1},'al/login.3f85d2eaa2916e3f45b0.css':{v:''},'login.css':{v:1},'cmodules/web/language.6524d45801a75b01f37d.js':{v:'fdcd2515f361fc3c9ceb78e2392989e5'},'cmodules/web/language.js':{v:1},'cmodules/web/join.89f67b886fecfcefba56.js':{v:'6b59655f39d72e4bf7fc55dde3bd0abd'},'cmodules/web/join.js':{v:1},'al/join.7670bee16440efebebcc.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:189},'ui_controls.80d98c38a4caa7d47a91.css':{v:''},'ui_controls.css':{v:1},'cmodules/web/css_types.fb5b7b308c5e422c8d83.js':{v:'74d45820576e26e1a75b'},'cmodules/web/css_types.js':{v:1},'cmodules/web/unauthorized.503d597ee4541c72b5dd.js':{v:'3c2066280ca4b4df650aa0a36fbcefa7'},'cmodules/web/unauthorized.js':{v:1},'cmodules/web/jobs_devtools_notification.bafa7ff3cac69614db44.js':{v:'1dfe63947d4bb2e27c70bfeda7fdaa4f'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.9736fce76eb414d319ee.js':{v:'74663e1be288917932993c73ca467fba'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/9aa954c8a9a1fa44712f0e12d28ef446.1fbcaf809bb4fd9f3567.js':{v:'3d6003e1d5a06fbe7077'},'cmodules/bundles/8c7cb80fc750b3d5a6ad025449fb24a3.75ad1fb97f33dda88972.js':{v:'aaafc4d54e1d998011f4'},'cmodules/web/ui_common.65318f144e30657f7454.js':{v:'f366c04a11b73ece888bb590bc38c7e7'},'ui_common.js':{v:1},'al/ui_common.da61e3e72ff700407e3b.css':{v:''},'ui_common.css':{v:1},'cmodules/bundles/f8a3b0b69a90b5305d627c89f0bd674e.03aca6f249b0ab8de9b8.js':{v:'01f5459f39fcdd3190bc'},'cmodules/web/likes.a5745607d406f4c9e578.js':{v:'ef5a9b94b536fb5aecfeaeae6e987a5c'},'cmodules/web/likes.js':{v:1},'cmodules/bundles/vendors.35f9569e6c3af4c5166f.js':{v:'f878f1949bec49961773'},'cmodules/web/grip.2ae3b741d57dbdb712f6.js':{v:'76afa9f6b4955bae22a05d13852667a8'},'cmodules/web/grip.js':{v:1}
}
var abp;