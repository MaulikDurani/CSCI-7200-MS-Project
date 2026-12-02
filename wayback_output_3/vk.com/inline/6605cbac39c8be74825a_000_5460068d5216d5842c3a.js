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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3165136_2015212%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3Dv7.505007%26rfr%3D505007%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3165136_2015212%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3Dv7.505007%26rfr%3D505007%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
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
  statsMeta: {"platform":"web2","st":false,"time":1618522630,"hash":"kvNzLn0mJzF4mpkAqgOnYS3ZFeOWTbm10gjTAC33LKg"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 10805209,
  stDomains: 0,
  stDomain: 'https://st6-22.vk.com',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 11776,
  loginscheme: 'https',
  ip_h: '33df2758740237c7b4',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1618522630,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2021, 4, 16, 0, 37, 10],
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
  push_hash: 'fd710d7995e7a17243',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"mvk_audio_ads":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"navigation_timespent":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"mute_mvk_err_peaks":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"mini_apps_web_call_api_form_data":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"narratives_new":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"stickers_web_new_ui":1,"ads_new_reports_web_tgb":1,"ads_autopromotion_web_cashback":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"aliexpress_app_links_with_partner_links":1,"ads_new_reports_web_histories":1,"ads_new_reports_mvk_histories":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"ads_easy_promote_goods_new_create_api":1,"unauthorized_media_layer_box":1,"mail_history_unread_counter_observer":1,"pinned_conversations":1,"messenger_empty_pinned_support":1,"market_catalog_fixed_header":1,"force_act_in_get_params":1,"vk_mini_apps_new_web_snippet":1,"market_suggest_search_queries":1,"faq_clean_up_extra_spaces":1,"nospam_use_new_conditions_editor":1,"microlandings_analytics_tab":1,"mvk_quick_search_canceled_requests":1,"games_not_send_install_bridge_event":1},
  ex: [],
  countryISO: 'US',
  apiConfigDomains: {
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="106865";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '238'},
  'al/common.1073d78f668bdbbbfc52.css':{v:''},'common.css':{v:1},'al/base.7312b3be5e7c7025c0d6.css':{v:''},'base.css':{v:1},'al/fonts_utf.3e49cba3b57d115e0fd0.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.2758ddb836f8883f0d1d.css':{v:''},'fonts_cnt.css':{v:1}
  ,'cmodules/bundles/evbus.dfe2a4244c72676872e3.js':{v:'39f5d1dfb7a098fa58c0'},'cmodules/bundles/lottie.42c43ab3dd042ab8b845.js':{v:'4d0de2991b49d6fc43f9'},'cmodules/bundles/audioplayer.48060012390556b9e85a.js':{v:'c12bcd723dbe7089d757'},'cmodules/bundles/common.6ee25f2fe6f1d7c0c38d.js':{v:'02038b1cc857720af383'},'cmodules/web/common_web.50cf7e379ffe4d668169.js':{v:'205576005056dc60a35f0a07c11b2956'},'lang3_0.js': {v: 26975377},'al/index.f1813e6159b7097dab8e.css':{v:''},'index.css':{v:1},'cmodules/web/index.a994e471543b889a80e5.js':{v:'0bc4c14bd98743fce8d7b623f2be0ab5'},'cmodules/web/index.js':{v:1},'al/login.b345ff2d2380f9fb9498.css':{v:''},'login.css':{v:1},'ui_controls.6d887d252cd181f2be7f.css':{v:''},'ui_controls.css':{v:1},'ui_controls.js':{v:189},'cmodules/web/language.5522ffcffdf22cadba69.js':{v:'e55615e0f8d1e8913aa992b6e4a89e21'},'cmodules/web/language.js':{v:1},'cmodules/web/css_types.4801ba3ac7f117c520c1.js':{v:'ed0dc506026b117da865'},'cmodules/web/css_types.js':{v:1},'cmodules/web/unauthorized.5a16f5343ef2c513eab8.js':{v:'2360f1383b742fd3d3472d910bb4c15e'},'cmodules/web/unauthorized.js':{v:1},'cmodules/web/jobs_devtools_notification.5a97c636d7ed856ecba7.js':{v:'36a3b9c75a072f455b75805904551b55'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.8cd591ae579b6a9aae4e.js':{v:'cfa6e063658f1ac8d158f2ba3d519381'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/aac0ded9b3bda59264fe218bce1c3229.7cd4d45a6edb5e574e76.js':{v:'978b9042d366629f8d06'},'cmodules/web/ui_common.b7a79f7724650f47f879.js':{v:'611c2f421e7aaea97f9ac4c85fc50878'},'ui_common.js':{v:1},'al/ui_common.b2bec9588ac7e4d48912.css':{v:''},'ui_common.css':{v:1},'cmodules/bundles/ab25dbb3f05567307ff171fe2547804b.90025f06cfd4dfd3c226.js':{v:'c969acf2b6392db744fa'},'cmodules/web/likes.7842fc722fb097027a27.js':{v:'5b8cd599f53bb341f0dfe0acfe3b33cd'},'cmodules/web/likes.js':{v:1},'cmodules/bundles/vendors.d8be6de74e8d64f67187.js':{v:'d54e61451335845931b5'},'cmodules/web/grip.43eceecefd346bc475d0.js':{v:'f87c5dce029bfb8356ef316267cf9d32'},'cmodules/web/grip.js':{v:1}
}
var abp;