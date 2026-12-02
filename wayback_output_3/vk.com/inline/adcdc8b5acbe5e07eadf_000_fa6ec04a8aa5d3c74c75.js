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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3165135_2013454%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3Dv15.505007%26rfr%3D505007%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3165135_2013454%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3Dv15.505007%26rfr%3D505007%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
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
  statsMeta: {"platform":"web2","st":false,"time":1613427652,"hash":"a9lN7eoTeiGkNSWEMfuSPnulozd5hjrTS6vJu34gkrs"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 11597010,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.com',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 11691,
  loginscheme: 'https',
  ip_h: '930db8019bc9189785',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1613427652,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2021, 2, 16, 1, 20, 52],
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
  push_hash: '15be584a6f54e53021',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"use_web_vitals_api":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"gifts_stickers_preview_tooltips":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_cashback":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"mail_history_unread_counter_observer":1,"pinned_conversations":1,"messenger_empty_pinned_support":1,"force_act_in_get_params":1},
  ex: [],
  countryISO: 'US',
  apiConfigDomains: {
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="106097";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '230'},
  'al/common.8c5fbb8e99b851257830.css':{v:''},'common.css':{v:1},'al/base.0c95750be2b8e924f0b1.css':{v:''},'base.css':{v:1},'al/fonts_utf.3e49cba3b57d115e0fd0.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.2758ddb836f8883f0d1d.css':{v:''},'fonts_cnt.css':{v:1}
  ,'cmodules/bundles/evbus.71c4db72a7544b2aa7b1.js':{v:'4c35d24107ca60da7260'},'cmodules/bundles/audioplayer.46cf5004b54a021cd859.js':{v:'29766ebffd53e27f3472'},'cmodules/bundles/lottie.42c43ab3dd042ab8b845.js':{v:'4d0de2991b49d6fc43f9'},'cmodules/bundles/common.bf39022bf1ac386b2a79.js':{v:'1c7392b17b407f0cd090'},'cmodules/web/common_web.d0c49ad1cc78de28ed60.js':{v:'30ce1e0e0872318de53c519ee675d679'},'lang3_0.js': {v: 26890460},'al/index.3c618ab599f4d3cc7018.css':{v:''},'index.css':{v:1},'cmodules/web/index.a0b1b01e41a208442881.js':{v:'c0f17cfcdab07b6c4ce928741fd84e7d'},'cmodules/web/index.js':{v:1},'al/login.7943d7332b42a6aac3e5.css':{v:''},'login.css':{v:1},'ui_controls.6d887d252cd181f2be7f.css':{v:''},'ui_controls.css':{v:1},'ui_controls.js':{v:189},'cmodules/web/language.d463e38e6fb900b8e8fa.js':{v:'3be2762da56f04cbd20afbdb4521f175'},'cmodules/web/language.js':{v:1},'cmodules/web/css_types.a530f6ffda6d7e1da30f.js':{v:'45bec880b3061a805b08'},'cmodules/web/css_types.js':{v:1},'cmodules/web/unauthorized.d13c6a309553cfcba7d6.js':{v:'11b03097048f0e520b3df391ff955f48'},'cmodules/web/unauthorized.js':{v:1},'cmodules/web/jobs_devtools_notification.bbe0844f4f9ed268380e.js':{v:'65730713a11ad14abb127ae7fa5284da'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.8e321dd5382f7bf75813.js':{v:'a541f0448b11b6fa5548fe615aaef6d9'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/71af34534be10395f7f6bb3e2039fd2e.60fb4d8eec439a51d0dd.js':{v:'4b78c3e89b3153e7d52b'},'cmodules/web/ui_common.5eee8290d78d0afd9228.js':{v:'941faa9898aac98e948f81e415914442'},'ui_common.js':{v:1},'al/ui_common.20f3fc1e071d43f41958.css':{v:''},'ui_common.css':{v:1},'cmodules/bundles/87e53d18c97a21833435b4d03c8ffead.b23a14f0ac4e4fd87624.js':{v:'b5b5d618559be87922a3'},'cmodules/web/likes.e54edbc0dae1b97397fb.js':{v:'ea77b702710616df1863ce5c90046d77'},'cmodules/web/likes.js':{v:1},'cmodules/bundles/vendors.d8be6de74e8d64f67187.js':{v:'d54e61451335845931b5'},'cmodules/web/grip.f219f121fd24348bcf6e.js':{v:'27d8169b9534ea03b5fc204a84af821b'},'cmodules/web/grip.js':{v:1}
}
var abp;