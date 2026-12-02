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
    const lastVersions = {
      'mozilla': 79,
      'chrome': 84,
      'safari': 13,
      'opera': 69,
      'msie_edge': 84,
      'yabrowser': 83,
    };
    let browserName;
    Object.keys(lastVersions).forEach((name) => {
      if (browser[name]) {
        browserName = name;
      }
    })
    const browserVersion = parseInt(browser.version);
    if ((browserVersion <= lastVersions[browserName] - 5 || !('noModule' in HTMLScriptElement.prototype))
      && !(browserName === 'mozilla' && browserVersion === 68) /* esr */) {
      exposeGlobals();
      var alert = '<div class="OldBrowser__container" style="width:960px;">  Установите <a href="/badbrowser.php?source=old_browser_alert" target="_blank">один из этих браузеров</a>, чтобы работа ВКонтакте была быстрой и стабильной.  <span class="OldBrowser__close" aria-label="Закрыть"  role="button" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      trackOldBrowserEvent('showAlert');
    } else {
      if (browserVersion < lastVersions[browserName] - 1) {
        trackOldBrowserEvent('badBrowser' + (lastVersions[browserName] - browserVersion));
      }
    }
  } catch(e) {}
}
checkOldBrowser();
})();
var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('4') || 4,
  id: 0,
  intnat: '' ? true : false,
  host: 'vk.com',
  loginDomain: 'https://login.vk.com/',
  lang: 0,
  statsMeta: {"platform":"web2","st":false,"time":1597544215,"hash":"ILjCWuJ7BzXk27NX7NQ9JRNSfOw8EXxBHPhHBPsTcSw"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 2414907,
  stDomains: 0,
  stDomain: '',
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 12254,
  loginscheme: 'https',
  ip_h: 'e7700f4cf6a762fa95',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1597544215,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2020, 8, 16, 5, 16, 55],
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
  push_hash: '47ed4eceb5e8c3a051',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"story_reactions_web":1,"notify_new_events_box":1,"web_ajax_json_object":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"cookie_secure_default_true":1,"mvk_new_info_snackbar":1,"stickers_bot_link":1,"apps_promo_share_story":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"gifts_stickers_preview_tooltips":1,"easy_market_promote_new_payment":1,"navigation_timespent":1,"mvk_mediascope_counter":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"notifications_view_new":1,"add_from_field_to_docs_box":1,"ads_market_autopromotion_bookmarks_stats":1,"mini_apps_web_call_api_form_data":1,"mvk_stickers_panel_optimize":1,"web_stats_try_send":1,"stickers_catalog_reload_after_buy":1},
  countryISO: 'US',
};;vk.rv="103447";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '191'},
  'common.css':{v:53149363528},'base.css':{v:133392674527},'fonts_utf.css':{v:1},'fonts_cnt.css':{v:7802460376}
  ,'cmodules/bundles/audioplayer.74f8654299da0d15d380.js':{v:'6ecae3af17ccbd9538a2'},'cmodules/bundles/common.26323bdf064f5c4702ea.js':{v:'c45888ca2f2e0d93e2fd'},'cmodules/web/common_web.721bd6074a1f99ca4f2a.js':{v:'8451ba4e8683a85f4b7c516c3a9b0723'},'lang0_0.js': {v: 26625736},'index.css':{v:25521548869},'cmodules/web/index.fcf89d1181af219e8d88.js':{v:'0d8f1a3a510349a6c842620fe1d89e0e'},'cmodules/web/index.js':{v:34},'login.css':{v:27390937112},'ui_controls.css':{v:19755774573},'ui_controls.js':{v:3874811298},'cmodules/web/language.8dae28c072bd018e9330.js':{v:'62ee002c061b3cd3296d4927741fb5d1'},'cmodules/web/language.js':{v:2},'cmodules/web/css_types.314556c9d23b68e8c187.js':{v:'844bcdb322bbc624579d'},'cmodules/web/css_types.js':{v:1},'cmodules/web/jobs_devtools_notification.aab69604953e1674fbd6.js':{v:'193a10c8b0b37b1237529067278d0b0e'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.95557de3ee1683eb82b8.js':{v:'f030642c421b2d0e05fa'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/4060411aa2c063eade7896c7daf24353.86af82472f24a738380b.js':{v:'d5bf685575ec75fca343'},'cmodules/bundles/2bddcf8eba73bbb0902e1b2f9d33962b.054e29b5bcef35948569.js':{v:'4a9028303401d3a152e1'},'cmodules/web/ui_common.e4ab850232b810d00c9f.js':{v:'7196bedc109684586d182774fa20f0c7'},'ui_common.js':{v:6},'ui_common.css':{v:15987185466},'cmodules/bundles/f8a3b0b69a90b5305d627c89f0bd674e.bd222007d006585d4f82.js':{v:'40e4d7c2f206313ac2fa'},'cmodules/web/likes.17cfb2696e3870fb74c1.js':{v:'35e7d4b8a82baadb923a7c2152b90191'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.6b92a11d328e9321617a.js':{v:'efacee0b650a20d52c02e064ff1c4ed5'},'cmodules/web/grip.js':{v:1}
}
var abp;