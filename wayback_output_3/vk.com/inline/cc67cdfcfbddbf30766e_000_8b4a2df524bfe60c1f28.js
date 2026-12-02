var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('3') || 4,
  id: 0,
  intnat: '' ? true : false,
  host: 'vk.com',
  lang: 0,
  rtl: parseInt('') || 0,
  version: 746150713648,
  stDomains: 0,
  zero: false,
  contlen: 12245,
  loginscheme: 'https',
  ip_h: 'ffd92082f8ba32732a',
  vc_h: 'f8c6263183ee42ee02061eb98dacdd2b',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1471398657,
  tz: 10800,
  pd: 0,
  pads: 1,
  css_dir: '',
  vcost: 7,
  time: [2016, 8, 17, 4, 50, 57],
  sampleUser: -1, spentLastSendTS: new Date().getTime(),
  a11y: 0,

  pr_tpl: "<div class=\"pr %cls%\" id=\"%id%\"><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><\/div>",

  audioParams: {"addHash":"","deleteHash":"","audioInlinePlayerTpl":"<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>"}
};

window.locDomain = vk.host.match(/[a-zA-Z]+\.[a-zA-Z]+\.?$/)[0];
var _ua = navigator.userAgent.toLowerCase();
if (/opera/i.test(_ua) || !/msie 6/i.test(_ua) || document.domain != locDomain) document.domain = locDomain;
var ___htest = (location.toString().match(/#(.*)/) || {})[1] || '', ___to;
if (vk.al != 1 && ___htest.length && ___htest.substr(0, 1) == vk.navPrefix) {
  if (vk.al != 3 || vk.navPrefix != '!') {
    ___to = ___htest.replace(/^(\/|!)/, '');
    if (___to.match(/^([^\?]*\.php|login|mobile)([^a-z0-9\.]|$)/)) ___to = '';
    location.replace(location.protocol + '//' + location.host + '/' + ___to);
  }
}

var StaticFiles = {
  'common.js' : {v: 1134},
  'fonts_cnt.css' : {v: 2157913508},
'common.css': {v: 788265584}
  ,'lang0_0.js':{v:6740},'index.css':{v:2261149332},'index.js':{v:1639434231},'login.css':{v:2137396515},'ui_controls.css':{v:1631800966},'ui_controls.js':{v:2210214736},'ui_common.js':{v:443438317},'ui_common.css':{v:3901909633},'audioplayer.js':{v:3202217982}
}
var abp;