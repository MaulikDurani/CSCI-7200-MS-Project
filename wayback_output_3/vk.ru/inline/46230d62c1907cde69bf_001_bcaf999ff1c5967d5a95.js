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
  host: 'vk.ru',
  __domain: 'vk.ru',
  loginDomain: 'https://login.vk.ru/',
  logoutUrl: 'https://login.vk.ru/?act=logout&hash=4b829f69e6e37a906d&_origin=https%3A%2F%2Fvk.ru&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1681857461,"hash":"OCOEeZ9fqY3R1EsMn4fABdW6ez9zq2ZAOgNwDYoXoz8","reloadVersion":6},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 1968856,
  stDomains: 0,
  stDomain: 'https://st6-22.vk.ru',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 30878,
  loginscheme: 'https',
  ip_h: '4b829f69e6e37a906d',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1681857461,
  tz: 10800,
  vcost: 7,
  time: [2023, 4, 19, 1, 37, 41],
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
  push_hash: '3004af92e2efda4727',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_audio_fullscreen_banner":1,"mute_mvk_err_peaks":1,"mini_apps_web_call_api_form_data":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_inline_scripts":1,"sentry_js_reference_errors":1,"sentry_js_lost_user_info_stats":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_unauthorized_force_logout":1,"loginvk_api_remove_extra_requests":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"nospam_new_histogram":1,"market_view_item_analytics_new":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"marusia_web_music_stats":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"stories_share_playlist":1,"vkcom_app_action_sheet":1,"web_stats_reduce_debounce":1,"mvk_vkapi_throw_full_errors":1,"notify_new_events_box":1,"showServerErrorOfStudio":1,"story_reactions_sending_feature_web":1,"redesign_web_profile_feature":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"groups_category_gender_choose":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"mail_fastchat_reforged":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"apps_games_catalog_my_games_cloud":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"im_message_editable_sync":1,"messages_new_empty_dialog_screen":1,"me_fc_pinned_message":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_related_items":1,"one_item_post_promotion_entrypoints":1,"longread_tts_web_player":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"messenger_make_away_link_useful":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"article_text_drag":1,"article_comments_analytics":1,"analytics_web_item_creation":1,"market_product_create_new_categories":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"avatar_component_refactor_web":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_force_update_search_friends_on_filter_change":1,"marusya_web_support_proccess_commands":1,"vkm_widget_attaches":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"vkconnect_auth_security_error_popup":1,"webinf_ajax_response_processing_with_promise":1,"webinf_show_force_reload_modal":1,"market_categories_v2":1,"video_onboarding_show_track":1,"video_autoplay_stop_on_leave":1,"article_tables":1,"market_web_breadcrumbs_v2":1,"market_web_card_gallery_video":1,"vkconnect_auth_flat_button_unlock":1,"vkconnect_auth_hide_tooltip":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"vkm_fc_mediascope_collect":1,"market_web_item_card_dov":1,"video_player_track_onestat_errors":1,"web_vitals_inp":1,"sentry_log_network_errors":1},
  ex: [],
  acl: [],
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.ru',
    apiDomain: 'api.vk.ru',
    loginDomain: 'login.vk.ru',
    connectDomain: 'id.vk.ru',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="113669";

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
  'dist/web/common_web.js' : {v: '321'},
  'al/common.10a6ae283a6bc381398b.css':{v:''},'common.css':{v:1},'al/base.e0ac93f64ef735938744.css':{v:''},'base.css':{v:1},'al/vkui.5f722d610640249af310.css':{v:''},'vkui.css':{v:1},'al/fonts_utf.2546d253c69649b0561c.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.a289ed70815ffbd082ae.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/polyfills.e151ea390c27d9759298.js':{v:'db5fd59f3956c4a91e04'},'dist/common.1ab5bad3e05b9198d8fe.js':{v:'321de5cbdf6af9703daf963'},'dist/web/polyfills/cookie_manager.da0fa35eb184dbfe34d7.js':{v:'ee21cecb3a10ec0d5bfd280c4e7b2c2b'},'dist/web/polyfills/intersection_observer.0062cad0ff26ba906a55.js':{v:'3651dae73da1d676cd37'},'dist/web/polyfills/resize_observer.233e96db629d43de3623.js':{v:'685418a51d9509d705d3'},'dist/web/polyfills/canvas_to_blob.e77dcc6129127456cc4f.js':{v:'6a4a06039f2295cdc4f936f4051ae4d3'},'dist/web/polyfills/object_functions.06c76fa223949a027bf2.js':{v:'e8b681406f943258346d7925b82e6243'},'dist/web/polyfills/promise_functions.66c5719129d3a45c5b29.js':{v:'c08a609e174e79347eaf8c692cf63cf3'},'dist/web/polyfills/string_functions.d2f7aff1dc899fb950c4.js':{v:'06c31459c645dd6049c4d07642d01d54'},'dist/web/polyfills/element_functions.7f6f4401ad09c642705f.js':{v:'f88d496bc9aa020bbceb949a351fa85a'},'dist/web/polyfills/other_functions.4de689b5f53cdbdebf7d.js':{v:'8c0d070969c2bdddf902'},'dist/web/polyfills/array_functions.5ed53e616feed60bc4e8.js':{v:'53b5630d9d361c93a7d8a918fd06d21d'},'dist/react.2a4d93698b97350293c7.js':{v:'cd213a14c94a9f838797'},'dist/palette.ffb10fb2510eb9fba1ac.js':{v:'1d10248eab6c0ae7abe0'},'dist/vkui.e4d670f36de4368e7b1a.js':{v:'b825334ef8f35fdc46b0'},'dist/vkcom-kit.3d8cd0073b509d88bc87.css':{v:'d1512f70b8fac27d86a7'},'dist/vkcom-kit.1f21d1ea683a65ae8a80.js':{v:''},'dist/state-management.7a9355439064b079c032.js':{v:'a5ee2f045ff62e2b2025'},'dist/audioplayer.6efc9e7b550aa040f3fe.js':{v:'3215d97a15e47351e9a4e2b'},'dist/web/common_web.95eccc249ab38cb1e901.css':{v:'ec4262e3983e32dc6523663556aadb19'},'dist/web/common_web.7145bfa2cdc9e5d197ca.js':{v:''},'lang3_0.js': {v: 28030957},'al/index.51c0a0c59402ef631781.css':{v:''},'index.css':{v:1},'dist/web/index.95111bf52269a5a6d744.js':{v:'529f32159d6cb75be251bede7a1a6d2d'},'dist/web/index.js':{v:1},'al/login.be0d8b1edf2e974b3155.css':{v:''},'login.css':{v:1},'dist/web/language.19c14c8e4dad752a8886.js':{v:'f7b38aca0b299c7e6cf3cdbed4d1a546'},'dist/web/language.js':{v:1},'dist/web/join.bfb5142a92c8705b7b7f.js':{v:'f81916e42b5c7fd5181016922a034739'},'dist/web/join.js':{v:1},'al/join.39d28770bc36b7eb0620.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:193},'ui_controls.c5baae470289b36aaf42.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.4bd4ae3a0674e19a7964.css':{v:''},'ui_gallery_core.css':{v:1},'dist/web/ui_components.46f1504264e64b6ce655.js':{v:'64786c69dfd6332c4657bc661227c394'},'dist/web/ui_components.js':{v:1},'dist/b5c9c491384cad5bff37ba6c51978bcd.57067a9055d7548e0a8a.js':{v:'e6fff07446b3e6c79b91'},'dist/bbd3772e7186114b708bce2cac0c3676.5b11fa222d6877e59d5d.js':{v:'fd3cd11ebf8601d80ce2'},'dist/web/sentry.35e8b1cb2993c5f3611a.js':{v:'f0c0e3907b8465586e20228e5b659cf9'},'dist/web/sentry.js':{v:1},'dist/web/performance_observers.ac568b9a925509f7fa7a.js':{v:'cc174e54785464a45fa7888da60073e8'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.9345eb394b7d4d7e68a9.js':{v:'b1bdeeb496fff15695a8'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.127841a476ae38e5323f.js':{v:'6c7adfd466963d5df4fe82b95c1b223f'},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.eafd4d4aa0ae5bbfd7e6.js':{v:'a73adfb8fd6e0413085d78a67df5c20f'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.5672d3fc73a320a2be06.js':{v:'f032491390251591131dd5c0659e5ead'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.a08a583ac6a1a5adc0d0.js':{v:'e20a50f4875fef522805a3e3b8393536'},'ui_common.js':{v:1},'al/ui_common.1ec26762e84ba436308f.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.c628b93d880229de8beb.js':{v:'99e53267e2486de9ccab63b024f9e7bf'},'dist/web/likes.js':{v:1},'dist/web/grip.16ff158c2e1e11fd3b80.js':{v:'28c136bb922051f2f6b95a6a08ccc41f'},'dist/web/grip.js':{v:1}
}
var abp;