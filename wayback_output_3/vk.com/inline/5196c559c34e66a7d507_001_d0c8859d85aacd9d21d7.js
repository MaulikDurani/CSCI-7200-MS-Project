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
      var alert = '<div class="OldBrowser__container OldBrowser__container--atom" style="width:960px;">  Your browser is out of date. For speed and stability when using VK, try <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3245029_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505021%26utm_source%3Dvk%26utm_medium%3Dbanner%26utm_campaign%3DExpVKGameLine_all_all_all_standart%26utm_content%3Datom%26rfr%3D505021&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">Atom</a>. <a href="https://vk.com/away.php?to=https%3A%2F%2F1l-go.mail.ru%2Fr%2Fadid%2F3245029_2013344%2Fpid%2F102819%2Fpof%2F1%2Ff%2F3%2F%3F_1larg_sub%3D505021%26utm_source%3Dvk%26utm_medium%3Dbanner%26utm_campaign%3DExpVKGameLine_all_all_all_standart%26utm_content%3Datom%26rfr%3D505021&badbrowser=atom&badbrowser_meta=_badbrowser_alert" target="_blank">More</a>  <span class="OldBrowser__close" aria-label="Close" role="button" onclick="hideOldBrowser();"></span></div>';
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
  logoutUrl: 'https://login.vk.com/?act=logout&hash=be83af955651e0edbe&_origin=https%3A%2F%2Fvk.com&lrt=47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1681607015,"hash":"DRG63n31R52r7oaEBMGQin2crjkGfw8BQgwI3UDKhOL","reloadVersion":3},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 9286556,
  stDomains: 0,
  stDomain: 'https://st6-21.vk.com',
  navDomain: "",
  navPostfix: "",
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang","sw\/"],
  zero: false,
  contlen: 31141,
  loginscheme: 'https',
  ip_h: 'be83af955651e0edbe',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  ts: 1681607015,
  tz: 10800,
  vcost: 7,
  time: [2023, 4, 16, 4, 3, 35],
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
  push_hash: 'fc7f53e4724b9c0be2',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"send_user_info_stats":1,"force_send_user_info":1,"send_user_info_on_localhost":1,"collect_unsupported_user_info_stats":1,"log_send_user_info_errors":1,"push_notifier":1,"mini_apps_web_add_to_favorites":1,"cookie_class_samesite":1,"cookie_secure_default_true":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"navigation_timespent":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_audio_fullscreen_banner":1,"mute_mvk_err_peaks":1,"mini_apps_web_call_api_form_data":1,"web_stats_send_on_events_limit":1,"batchify_web_stats":1,"sentry_js_sanitize_frames":1,"sentry_js_inline_scripts":1,"sentry_js_reference_errors":1,"sentry_js_lost_user_info_stats":1,"audio_unauth_preview":1,"audio_unauth_preview_box":1,"unauthorized_media_layer_box":1,"faq_clean_up_extra_spaces":1,"loginvk_unauthorized_force_logout":1,"loginvk_api_remove_extra_requests":1,"loginvk_api_use_anonymous_token":1,"mail_business_notify":1,"waf_ajax_request_enabled":1,"cookie_lite_js_save_stat":1,"mvk_waf_ajax_request_enabled":1,"nospam_new_histogram":1,"market_view_item_analytics_new":1,"web_api_fork":1,"market_transition_to_item_analytics_new":1,"marusia_web_music_stats":1,"profile_owner_content_tabs_settings":1,"nft_tab_show_empty":1,"personal_in_vkidacc":1,"profile_redesign_new_cover_exp":1,"web_stats_send_beacon":1,"esia_verification_status":1,"vkui_account_common_verification_mark":1,"messenger_mediascope_stats_collect":1,"stories_share_playlist":1,"vkcom_app_action_sheet":1,"web_stats_reduce_debounce":1,"mvk_vkapi_throw_full_errors":1,"notify_new_events_box":1,"showServerErrorOfStudio":1,"story_reactions_sending_feature_web":1,"stories_uploading_file_checking":1,"notifications_view_new":1,"ads_market_autopromotion_bookmarks_stats":1,"groups_category_gender_choose":1,"web_photo_editor_hide_entrypoint":1,"profile_questions_enabled":1,"update_private_snippets_by_queue":1,"stickers_catalog_reload_after_buy":1,"sentry_js_server_errors_integration":1,"sentry_js_handled_errors_integration":1,"sentry_js_known_issues_web_integration":1,"sentry_js_web_timeouts_forwarding":1,"sentry_js_web_verbose":1,"stickers_web_new_ui":1,"ads_autopromotion_web_geo":1,"recognize_mock_turn_off":1,"photo_recognition_web":1,"audio_use_web_new_version_lyrics":1,"ads_easy_promote_goods_new_create_api":1,"force_act_in_get_params":1,"mail_fastchat_reforged":1,"attachments_primary_mode_web_feature":1,"inline_attaches_icons":1,"apps_games_catalog_my_games_cloud":1,"test_folder_masks":1,"simplified_start_conversation":1,"microlandings_marketing_blocks":1,"js_errors_no_write_uncaught_errors":1,"fav_dialog_with_yourself":1,"im_message_editable_sync":1,"messages_new_empty_dialog_screen":1,"me_fc_pinned_message":1,"im_clocks_fix":1,"similar_groups_after_unsubscribe":1,"market_related_items":1,"one_item_post_promotion_entrypoints":1,"longread_tts_web_player":1,"groups_settings_tooltip":1,"classified_item_card_similar_products":1,"messenger_make_away_link_useful":1,"market_add_to_bookmarks_analytics_new":1,"article_multilists":1,"article_text_drag":1,"article_comments_analytics":1,"analytics_web_item_creation":1,"market_product_create_new_categories":1,"new_sticker_picker":1,"rlottie":1,"stickers_keywords_idb_cache":1,"avatar_component_refactor_web":1,"market_send_message_to_owner_analytics_new":1,"adsedit_legal_modal_enable_dealer_fields":1,"ecomm_web_group_wizard":1,"ajax_request_parse_html_error":1,"search_force_update_search_friends_on_filter_change":1,"marusya_web_support_proccess_commands":1,"vkm_widget_attaches":1,"profile_hide_country_field":1,"onboarding_skip_country":1,"vkconnect_auth_security_error_popup":1,"webinf_ajax_response_processing_with_promise":1,"market_categories_v2":1,"video_autoplay_stop_on_leave":1,"article_tables":1,"market_web_breadcrumbs_v2":1,"market_web_card_gallery_video":1,"vkconnect_auth_flat_button_unlock":1,"vkconnect_auth_hide_tooltip":1,"vkc_cvp_non_intersection":1,"new_hashtags_parser":1,"vkm_fc_mediascope_collect":1,"market_web_item_card_dov":1,"video_player_track_onestat_errors":1,"sentry_log_network_errors":1},
  ex: [],
  acl: [],
  countryISO: 'US',
  apiConfigDomains: {
    domain: 'vk.com',
    apiDomain: 'api.vk.com',
    loginDomain: 'login.vk.com',
    connectDomain: 'id.vk.com',
  },

  isCallsDevEnv: '' ? true : false,
};;vk.rv="113651";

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
  'dist/web/common_web.js' : {v: '320'},
  'al/common.10a6ae283a6bc381398b.css':{v:''},'common.css':{v:1},'al/base.e0ac93f64ef735938744.css':{v:''},'base.css':{v:1},'al/vkui.5f722d610640249af310.css':{v:''},'vkui.css':{v:1},'al/fonts_utf.2546d253c69649b0561c.css':{v:''},'fonts_utf.css':{v:1},'al/fonts_cnt.a289ed70815ffbd082ae.css':{v:''},'fonts_cnt.css':{v:1}
  ,'dist/polyfills.e151ea390c27d9759298.js':{v:'db5fd59f3956c4a91e04'},'dist/common.06f623eb51a739075687.js':{v:'320fa116a1189b85649e55c'},'dist/web/polyfills/cookie_manager.8cfe6896e33857a19781.js':{v:'0afee3c7b5f648f55648a21de4cfaae9'},'dist/web/polyfills/intersection_observer.0062cad0ff26ba906a55.js':{v:'3651dae73da1d676cd37'},'dist/web/polyfills/resize_observer.233e96db629d43de3623.js':{v:'685418a51d9509d705d3'},'dist/web/polyfills/canvas_to_blob.e77dcc6129127456cc4f.js':{v:'6a4a06039f2295cdc4f936f4051ae4d3'},'dist/web/polyfills/object_functions.06c76fa223949a027bf2.js':{v:'e8b681406f943258346d7925b82e6243'},'dist/web/polyfills/promise_functions.66c5719129d3a45c5b29.js':{v:'c08a609e174e79347eaf8c692cf63cf3'},'dist/web/polyfills/string_functions.d2f7aff1dc899fb950c4.js':{v:'06c31459c645dd6049c4d07642d01d54'},'dist/web/polyfills/element_functions.7f6f4401ad09c642705f.js':{v:'f88d496bc9aa020bbceb949a351fa85a'},'dist/web/polyfills/other_functions.4de689b5f53cdbdebf7d.js':{v:'8c0d070969c2bdddf902'},'dist/web/polyfills/array_functions.5ed53e616feed60bc4e8.js':{v:'53b5630d9d361c93a7d8a918fd06d21d'},'dist/react.2a4d93698b97350293c7.js':{v:'cd213a14c94a9f838797'},'dist/palette.ffb10fb2510eb9fba1ac.js':{v:'1d10248eab6c0ae7abe0'},'dist/vkui.e4d670f36de4368e7b1a.js':{v:'b825334ef8f35fdc46b0'},'dist/vkcom-kit.6178aa362fbaf0a1fdb3.css':{v:'2dcf2703fec124beab41'},'dist/vkcom-kit.dd299df8cb130ffac33c.js':{v:''},'dist/state-management.7a9355439064b079c032.js':{v:'a5ee2f045ff62e2b2025'},'dist/audioplayer.a67fb6159e14611aeffb.js':{v:'3206b381885b56fd480ae19'},'dist/web/common_web.5c95f57d47680a742722.css':{v:'2907ecee7f065fe5eff484c91ab9d062'},'dist/web/common_web.1bd5ed07b256fbddafd4.js':{v:''},'lang3_0.js': {v: 28026783},'al/index.51c0a0c59402ef631781.css':{v:''},'index.css':{v:1},'dist/web/index.d301abc24aba53b5b48f.css':{v:'0d13bc04102131f430d73d61e10fad30'},'dist/web/index.b39afb246a87992cd470.js':{v:''},'dist/web/index.js':{v:1},'al/login.be0d8b1edf2e974b3155.css':{v:''},'login.css':{v:1},'dist/web/language.d93c10066f35f7a09d66.js':{v:'f2da641118211e1cc8b7250c8f0e8c5f'},'dist/web/language.js':{v:1},'dist/web/join.d301abc24aba53b5b48f.css':{v:'7a82922624c48c660903d1895dda01b6'},'dist/web/join.367b7f9c5d7ff5b7a56b.js':{v:''},'dist/web/join.js':{v:1},'al/join.39d28770bc36b7eb0620.css':{v:''},'join.css':{v:1},'ui_controls.js':{v:193},'ui_controls.c5baae470289b36aaf42.css':{v:''},'ui_controls.css':{v:1},'al/ui_gallery_core.4bd4ae3a0674e19a7964.css':{v:''},'ui_gallery_core.css':{v:1},'dist/web/ui_components.46f1504264e64b6ce655.js':{v:'64786c69dfd6332c4657bc661227c394'},'dist/web/ui_components.js':{v:1},'dist/b5c9c491384cad5bff37ba6c51978bcd.b53f3932258fea7c1ee6.js':{v:'21d243b6efa156c58813'},'dist/bbd3772e7186114b708bce2cac0c3676.990c5742434915b1f351.js':{v:'5e64e393a03c93bcd4c9'},'dist/web/sentry.35e8b1cb2993c5f3611a.js':{v:'f0c0e3907b8465586e20228e5b659cf9'},'dist/web/sentry.js':{v:1},'dist/web/performance_observers.ac568b9a925509f7fa7a.js':{v:'cc174e54785464a45fa7888da60073e8'},'dist/web/performance_observers.js':{v:1},'dist/web/css_types.9345eb394b7d4d7e68a9.js':{v:'b1bdeeb496fff15695a8'},'dist/web/css_types.js':{v:1},'dist/web/unauthorized.d301abc24aba53b5b48f.css':{v:'def9a37237d49926edf69a5f33ddb85e'},'dist/web/unauthorized.4df69066add149374124.js':{v:''},'dist/web/unauthorized.js':{v:1},'dist/web/jobs_devtools_notification.eafd4d4aa0ae5bbfd7e6.js':{v:'a73adfb8fd6e0413085d78a67df5c20f'},'dist/web/jobs_devtools_notification.js':{v:1},'dist/web/page_layout.5672d3fc73a320a2be06.js':{v:'f032491390251591131dd5c0659e5ead'},'dist/web/page_layout.js':{v:1},'dist/web/ui_common.d301abc24aba53b5b48f.css':{v:'0036248a9292732b65cfbf9414f6060d'},'dist/web/ui_common.8398424e35925ba0da83.js':{v:''},'ui_common.js':{v:1},'al/ui_common.1ec26762e84ba436308f.css':{v:''},'ui_common.css':{v:1},'dist/web/likes.d301abc24aba53b5b48f.css':{v:'b6a78b41fa4a118f79372a13e175a2c7'},'dist/web/likes.12ab29a4647d9d39e76c.js':{v:''},'dist/web/likes.js':{v:1},'dist/web/grip.16ff158c2e1e11fd3b80.js':{v:'28c136bb922051f2f6b95a6a08ccc41f'},'dist/web/grip.js':{v:1}
}
var abp;