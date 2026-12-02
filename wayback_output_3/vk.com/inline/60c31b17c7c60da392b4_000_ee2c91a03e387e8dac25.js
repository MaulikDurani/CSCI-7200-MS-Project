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
    const lastVersions = {
      'mozilla': 79,
      'chrome': 85,
      'safari': 13,
      'opera': 70,
      'msie_edge': 85,
      'yabrowser': 84,
    };
    let browserName;
    Object.keys(lastVersions).forEach((name) => {
      if (browser[name]) {
        browserName = name;
      }
    })
    const browserVersion = parseInt(browser.version);
    if ((browserVersion <= lastVersions[browserName] - 4 || !('noModule' in HTMLScriptElement.prototype))
      && !(browserName === 'mozilla' && browserVersion === 68) /* esr */) {
      exposeGlobals();
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3088915_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3Dgame.505006%26rfr%3D505006%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert&" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3088915_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3Dgame.505006%26rfr%3D505006%26utm_source%3Dvk%26utm_medium%3Dstripeall%26utm_campaign%3DExpVk&badbrowser=atom&badbrowser_meta=_badbrowser_alert&" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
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
checkOldBrowser();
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
  statsMeta: {"platform":"web2","st":false,"time":1602797067,"hash":"vJLuDLZyOD8TjDfYe3zmKuZToCI6tvHzYmwBVI8uLs0"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 15917352,
  stDomains: 0,
  stDomain: '',
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 11659,
  loginscheme: 'https',
  ip_h: 'fc372b191c4fe6b19e',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1602797067,
  tz: 10800,
  pd: 0,
  vcost: 7,
  time: [2020, 10, 16, 0, 24, 27],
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
  push_hash: '27182685c5273d59d6',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"story_reactions_web":1,"notify_new_events_box":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"mini_apps_m_web_new_stub_page":1,"mini_apps_web_catalog_enabled":1,"cookie_secure_default_true":1,"mvk_new_info_snackbar":1,"apps_promo_share_story":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"gifts_stickers_preview_tooltips":1,"easy_market_promote_new_payment":1,"navigation_timespent":1,"mvk_mediascope_counter":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"notifications_view_new":1,"add_from_field_to_docs_box":1,"ads_market_autopromotion_bookmarks_stats":1,"mini_apps_web_call_api_form_data":1,"mvk_stickers_panel_optimize":1,"web_new_photo_editor":1,"web_new_photo_editor_crop":1,"web_photo_editor_hide_entrypoint":1,"web_stats_try_send":1,"stickers_catalog_reload_after_buy":1,"web_stats_send_on_events_limit":1,"market_hidden_albums_in_autopromotion":1,"textlives_web_integration":1},
  ex: [],
  countryISO: 'US',
};;vk.rv="26698";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '208'},
  'al/common.19a6b1bfd01267d574cf.css':{v:''},'common.css':{v:1},'al/base.26c20dee8fadc31fd4af.css':{v:''},'base.css':{v:1},'al/fonts_utf.53f24c4c5577419ba632.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.7cc314ac69198e349896.css':{v:''},'fonts_cnt.css':{v:1}
  ,'cmodules/bundles/audioplayer.f7b814f6d1d220a9a132.js':{v:'65e8dd57b7d21b213305'},'cmodules/bundles/lottie.297b2d32ff3aef7873c9.js':{v:'0215a0964df9d6b5ad6d'},'cmodules/bundles/vendors.a1beb22ad8f0da2c28d6.js':{v:'e806aac7039b2d51594a'},'cmodules/bundles/common.d6067b62127edcd150b6.js':{v:'aa80072191151ec72f02'},'cmodules/web/common_web.694d2253b66c70fc2a58.js':{v:'92dc6f7cc19c950cca841ea0082b2273'},'lang3_0.js': {v: 26713284},'al/index.3685d5305c98be312a6d.css':{v:''},'index.css':{v:1},'cmodules/web/index.6f6f7fbbb557fd90b6cd.js':{v:'2d9cde9596a6702fba45d645b3e6ac53'},'cmodules/web/index.js':{v:1},'al/login.dc8ce393229b77f993af.css':{v:''},'login.css':{v:1},'ui_controls.78112027e9629c5bc2ea.css':{v:''},'ui_controls.css':{v:1},'ui_controls.js':{v:189},'cmodules/web/language.c3ed387e071f3dff8fc4.js':{v:'6e1b89e7250ec832fcffc5b84542c8da'},'cmodules/web/language.js':{v:1},'cmodules/web/css_types.3b694bb395cc78f1c6b0.js':{v:'ee5fc6f0418eabfb263e'},'cmodules/web/css_types.js':{v:1},'cmodules/web/jobs_devtools_notification.f8066e5a748f4d668990.js':{v:'4b9913f3bc495dc6d4bf0a8be3c1c7c0'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.c8c67645fd14b389f7f5.js':{v:'52d9d0e54379cc314b3e'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/4060411aa2c063eade7896c7daf24353.86af82472f24a738380b.js':{v:'d5bf685575ec75fca343'},'cmodules/web/ui_common.0f65b9a6008a86213787.js':{v:'9d337d1a3ddfb1c64ae352a93b8fdead'},'ui_common.js':{v:1},'al/ui_common.af2113267f437b2a0550.css':{v:''},'ui_common.css':{v:1},'cmodules/bundles/f8a3b0b69a90b5305d627c89f0bd674e.098a2a2e9ae023b89134.js':{v:'7c3340f3e80b23d2e608'},'cmodules/web/likes.61c3577b3819790503b6.js':{v:'65a9b46b7472774869e001abcca20ff4'},'cmodules/web/likes.js':{v:1}
}
var abp;