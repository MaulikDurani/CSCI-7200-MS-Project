if (parent && parent != window && (browser.msie || browser.opera || browser.mozilla || browser.chrome || browser.safari || browser.iphone)) {
      document.getElementsByTagName('body')[0].innerHTML = '';
    } else {
      window.domReady && domReady();
      updateMoney(0);
initPageLayoutUI();
if (browser.iphone || browser.ipad || browser.ipod) {
  setStyle(bodyNode, {webkitTextSizeAdjust: 'none'});
}var qf = ge('quick_login_form'), ql = ge('quick_login'), qe = ge('quick_email'), qp = ge('quick_pass');
var qlb = ge('quick_login_button'), prgBtn = qlb;

var qinit = function() {
  setTimeout(function() {
    ql.insertBefore(ce('div', {innerHTML: '<iframe class="upload_frame" id="quick_login_frame" name="quick_login_frame"></iframe>'}), qf);
    qf.target = 'quick_login_frame';
    qe.onclick = loginByCredential;
    qp.onclick = loginByCredential;
  }, 1);
}

if (window.top && window.top != window) {
  window.onload = qinit;
} else {
  setTimeout(qinit, 0);
}

qf.onsubmit = function() {
  if (!ge('quick_login_frame')) return false;
  if (!val('quick_login_ul') && !trim(qe.value)) {
    notaBene(qe);
    return false;
  } else if (!trim(qp.value)) {
    notaBene(qp);
    return false;
  }
  lockButton(window.__qfBtn = prgBtn);
  prgBtn = qlb;
  clearTimeout(__qlTimer);
  __qlTimer = setTimeout(loginSubmitError, 30000);
  domFC(domPS(qf)).onload = function() {
    clearTimeout(__qlTimer);
    __qlTimer = setTimeout(loginSubmitError, 2500);
  }
  return true;
}

window.loginSubmitError = function() {
  showFastBox('Uyar&#305;', 'Sizi g&#252;venli &#351;ebekeden ba&#287;lamaya imkan olmuyor. Bu &#231;o&#287;u durumlarda bilgisayar&#305;n&#305;zdaki cari tarih ve saat ayar&#305; yanl&#305;&#351; belirlendi&#287;inde oluyor. L&#252;tfen, sistemin tarih ve saat ayarlar&#305;n&#305; kontrol ediniz ve &#304;nternet taray&#305;c&#305;s&#305;n&#305; yeniden ba&#351;lat&#305;n&#305;z.');
}
window.focusLoginInput = function() {
  scrollToTop(0);
  notaBene('quick_email');
}
window.changeQuickRegButton = function(noShow) {
  if (noShow) {
    hide('top_reg_link', 'quick_reg_button');
  } else {
    show('top_reg_link', 'quick_reg_button');
  }
  toggle('top_switch_lang', noShow && window.langConfig && window.langConfig.id != 3);
}
window.submitQuickLoginForm = function(email, pass, opts) {
  setQuickLoginData(email, pass, opts);
  if (opts && opts.prg) prgBtn = opts.prg;
  if (qf.onsubmit()) qf.submit();
}
window.setQuickLoginData = function(email, pass, opts) {
  if (email !== undefined) ge('quick_email').value = email;
  if (pass !== undefined) ge('quick_pass').value = pass;
  var params = opts && opts.params || {};
  each (params, function(i, v) {
    var el = ge('quick_' + i) || ge('quick_login_' + i);;
    if (el) {
      val(el, params[i]);
    } else {
      qf.appendChild(ce('input', {type: 'hidden', name: i, id: 'quick_login_' + i, value: v}));
    }
  });
}
window.loginByCredential = function() {
  if (!browserFeatures.cmaEnabled || !window.submitQuickLoginForm || window._loginByCredOffered) return false;

  _loginByCredOffered = true;
  navigator.credentials.get({
    password: true,
    mediation: 'required'
  }).then(function(cred) {
    if (cred) {
      submitQuickLoginForm(cred.id, cred.password);
      return true;
    } else {
      return false;
    }
  });
}

if (qlb) {
  qlb.onclick = function() { if (qf.onsubmit()) qf.submit(); };
}

if (browser.opera_mobile) show('quick_expire');

if (1) {
  hide('support_link_td', 'top_support_link');
}
var ts_input = ge('ts_input');
if (ts_input) {
  placeholderSetup(ts_input, {back: false, reload: true, phColor: '#8fadc8'});
}
TopSearch.init();;window.shortCurrency && shortCurrency();
window.handlePageParams && handlePageParams({"id":0,"loc":"","noleftmenu":1,"wrap_page":1,"width":960,"width_dec":0,"width_dec_footer":0,"top_home_link_class":"top_home_link fl_l","body_class":"index_page","counters":"","pvbig":0,"pvdark":1});addEvent(document, 'click', onDocumentClick);
addLangKeys({"global_apps":"Uygulamalar","global_friends":"Arkada&#351;lar","global_communities":"Topluluklar","head_search_results":"Arama sonu&#231;lar&#305;","global_chats":"Sohbetler","global_show_all_results":"T&#252;m sonu&#231;lar&#305; g&#246;ster","global_news_search_results":"Haberlerde arama sonu&#231;lar&#305;","global_emoji_cat_recent":"S&#305;k kullan&#305;lanlar&#305;","global_emoji_cat_1":"Duygular","global_emoji_cat_2":"Hayvanlar ve bitkiler","global_emoji_cat_3":"Hareketler ve insanlar","global_emoji_cat_4":"Yiyecek ve i&#231;ecekler","global_emoji_cat_5":"Spor ve etkinlikler","global_emoji_cat_6":"Seyahat ve Ta&#351;&#305;mac&#305;l&#305;k","global_emoji_cat_7":"Nesneler","global_emoji_cat_8":"Semb&#246;ller","global_emoji_cat_9":"Bayraklar","stories_archive_privacy_info":"Ar&#351;ivde hikayeleri ancak Siz g&#246;rebilir siniz","stories_remove_warning":"Hikayeyi silmek istedi&#287;inizden emin misiniz?<br>Bu i&#351;lem sonra iptal edilemez.","stories_narrative_remove_warning":"Hikayeyi silmek istedi&#287;inizden emin misiniz?<br>Bu i&#351;lem sonra iptal edilemez.","stories_remove_confirm":"Sil","stories_answer_placeholder":"Mesaj&#305;n&#305;z…","stories_answer_sent":"Mesaj g&#246;nderildi","stories_blacklist_title":"Hikayelerden gizlendi","stories_settings":"Ayarlar","stories_add_blacklist_title":"Hikayelerden gizle","stories_add_blacklist_message":"Kullan&#305;c&#305; dostlar&#305;n&#305;z listesinde kal&#305;r, ama hikayeler haberler b&#246;l&#252;m&#252;nde g&#246;sterilmez.","stories_add_blacklist_button":"Hikayelerden gizle","stories_add_blacklist_message_group":"Siz topluluk abonesi olarak kal&#305;rs&#305;n&#305;z, fakat hikayeler haberlerde g&#246;sterilmez.","stories_remove_from_blacklist_button":"Hikayelere iade et","stories_error_cant_load":"Hikaye y&#252;klenemedi.","stories_try_again":"Tekrar dene","stories_error_expired":"Hikaye yay&#305;nland&#305;&#287;&#305; tarihten itibaren <br>24 saat i&#231;erisinde g&#246;zden ge&#231;irilebilir","stories_error_deleted":"Tarih&#231;e silindi","stories_error_private":"M&#252;ellif hikayeyi gizledi","stories_mask_tooltip":"Bu maskeyi dene","stories_mask_sent":"Maske telefona g&#246;nderildi","stories_followed":"Siz abone oldunuz&#33;","stories_unfollowed":"Abonelikten vazge&#231;tiniz","stories_is_ad":"Reklam","stories_private_story":"&#214;zel<br>hikaye","stories_expired_story":"Hikaye <br>eskirdi","stories_deleted_story":"Hikaye <br>silindi","stories_bad_browser":"Sizin veb taray&#305;c&#305;n&#305;zda hikayeler servisi desteklenmemi&#351;tir","stories_delete_all_replies_confirm":"Siz {name} kullan&#305;c&#305;s&#305;n&#305;n son haftadaki t&#252;m cevaplar&#305;n&#305; silmek istermisiniz? <br>Bu i&#351;lem sonradan iptal edilemez.","stories_hide_reply_button":"Cevab&#305; gizle","stories_reply_hidden":"Hikayeye yan&#305;tlar gizlendi.","stories_restore":"Yeniden kur","stories_hide_reply_continue":"&#304;zlemeye devam","stories_hide_all_replies":["","Son 24 saatteki t&#252;m cevaplar&#305; gizle","Son 24 saatteki t&#252;m cevaplar&#305; gizle"],"stories_reply_add_to_blacklist":"Kara listeye ekle","stories_hide_reply_warning":"Siz bu cevab&#305; gizlemek istedi&#287;inizden emin misiniz?<br>Bu i&#351;lemi sonra iptal edemezsiniz.","stories_replies_more_button":["","Gene %s yan&#305;t vereni g&#246;ster","Gene %s yan&#305;t vereni g&#246;ster"],"stories_all_replies_hidden":"T&#252;m cevaplar gizlenmi&#351;tir","stories_ban_confirm":"Siz {name} kullan&#305;c&#305;s&#305;n&#305; kara listeye eklemek istedi&#287;inizden emin misiniz?<br>&#304;&#351;lem sonradan iptal edilemez.","stories_banned":"Kullan&#305;c&#305; kara listede","stories_share":"Payla&#351;","stories_like":"Be&#287;endim","stories_follow":"Abone ol","stories_unfollow":"Abonelikten vazge&#231;","stories_report":"&#350;ikayet et","stories_report_sent":"&#350;ikayet g&#246;nderildi","stories_narrative_show":"Hikayeyi izle","stories_narrative_bookmark_added":"Hikaye {link}favorilere{\/link} kaydedildi","stories_narrative_bookmark_deleted":"Hikaye Favorilerden silindi","stories_narrative_edit_button":"Hikayeyi d&#252;zelt","stories_narrative_add_bookmark_button":"Favorilere kaydet","stories_narrative_remove_bookmark_button":"Favorilerden sil","stories_show_hashtag_link":"Hashtag&#39;a g&#246;re ara","stories_go_to_place":"Yerle&#351;ime ge&#231;","stories_go_to_group":"Toplulu&#287;u a&#231;","stories_go_to_profile":"Profili a&#231;","stories_go_to_post":"Kay&#305;ta ge&#231;","stories_go_to_story":"Hikayeye ge&#231;","stories_share_question":"Fikrinizi payla&#351;&#305;n","stories_live_ended_title":"&#304;zledi&#287;iniz i&#231;in te&#351;ekk&#252;r ederiz&#33;","stories_live_ended_desc_club":"{name} toplulu&#287;u<br>yay&#305;n&#305; tamamlad&#305;.","stories_live_ended_desc_user":["","{name} yay&#305;n&#305; tamamlad&#305;.","{name} yay&#305;n&#305; tamamlad&#305;."],"stories_live_ended_open_club":"Toplulu&#287;u a&#231;","stories_live_ended_open_user":"Profili a&#231;","stories_live_ended_watch_next":"Devam","stories_live_N_watching":["","%s &#351;imdi izliyor","%s &#351;imdi izliyor"],"stories_live_chat_msg_too_long":"Mesaj fazla uzun","stories_questions_title":"Fikir","stories_question_reply":"Yan&#305;tla","stories_question_reply_error":"Ona mesaj g&#246;nderebilecek ki&#351;ilerin &#231;evresini s&#305;n&#305;rlad&#305;&#287;&#305; i&#231;in bu kullan&#305;c&#305;ya mesaj g&#246;nderemezsiniz.","stories_question_reply_send":"G&#246;nder","stories_question_reply_placeholder":"Mesaj yaz&#305;n...","stories_question_delete":"Fikri sil","stories_question_author_ban":"Blok et","stories_question_author_unban":"M&#252;ellifi bloktan al","stories_question_author_blocked":"M&#252;ellif bloke edildi","stories_question_author_unblocked":"M&#252;ellif blok edildi","stories_question_author_report":"&#350;ikayet&#231;i ol","stories_question_report_title":"G&#246;r&#252;&#351;le ilgili &#351;ikayet","stories_question_report_send":"G&#246;nder","stories_question_more":"&#304;&#351;lemler","stories_question_sent":"Siz fikrinizi {name} ile payla&#351;t&#305;n&#305;z","stories_question_reply_box_title":"{name} mesaj&#305;","stories_question_ask_placeholder":"Metin girin...","stories_question_ask_box_title":"{name} hikayesine g&#246;r&#252;&#351;ler","stories_question_report_reason":"Sebep g&#246;sterin","stories_question_forbidden":"Siz fikrinizi payla&#351;amazs&#305;n&#305;z","stories_audio_add":"M&#252;ziklerime ekle","stories_audio_added":"Ses dosyas&#305; eklendi","stories_audio_delete":"Ses dosyas&#305;n&#305; sil","stories_audio_deleted":"Ses dosyas&#305; silindi","stories_audio_next_audio":"Dinlemeye devam","stories_reactions_title":"H&#305;zl&#305; t&#305;pk&#305; ","stories_reactions_tooltip_feature":"Bir cevap g&#246;ndermek i&#231;in giri&#351; alan&#305;na t&#305;klay&#305;n","stories_go_to_market_item":"Detaylar","stories_market_access_error_title":"Hata","stories_market_access_error_text":"Bu &#252;r&#252;ne eri&#351;ilemez","stories_groups_feed_block":"Topluluklar","stories_settings_box_tab_all":"T&#252;m&#252;","stories_settings_box_tab_separately":"Ayr&#305; g&#246;sterilenler","stories_settings_box_tab_grouped":"Gruplananlar&#305;","stories_settings_box_search_placeholder":"Topluluklara g&#246;re arama","stories_settings_box_put_back":"En son olarak g&#246;ster","stories_groups_grid_title":"Topluluklar&#305;n hikayeleri","stories_go_to_app":"Uygulamaya ge&#231;","stories_groups_grid_text":"Burada Sizin abone oldu&#287;unuz topluluklar&#305;n hikayeleri g&#246;sterilir","stories_groups_tooltip":"Genel listede g&#246;rmek istedi&#287;iniz hikayeleri i&#351;aretleyin","stories_settings_saved":"Ayarlar kaydedildi","stories_question_select_public":"A&#231;&#305;k","stories_question_select_author_only":"Sadece m&#252;ellife g&#246;r&#252;n&#252;r","stories_question_select_anonymous":"Anonim","stories_question_about_user_tooltip":"<b>Aleni<\/b><br>{name} fikri yay&#305;nlarkan isminizi atif g&#246;sterebilir.<br><br><b>&#304;sm m&#252;ellife g&#246;r&#252;n&#252;r<\/b><br>{name} Sizin isminizi g&#246;rebilir, fakat fikri yay&#305;nlarkan isminize atif g&#246;stermez.<br><br><b>Anonim<\/b><br>{name} Sizin isminizi g&#246;remez ve fikri yay&#305;nlarkan isminize atif g&#246;stermez.","stories_question_about_group_tooltip":"<b>Aleni<\/b><br>Toplulu&#287;un sahibi fikri yay&#305;nlarkan isminizi atif g&#246;sterebilir.<br><br><b>&#304;sm m&#252;ellife g&#246;r&#252;n&#252;r<\/b><br>Toplulu&#287;un sahibi Sizin isminizi g&#246;rebilir, fakat fikri yay&#305;nlarkan isminize atif g&#246;stermez.<br><br><b>Anonim<\/b><br>Toplulu&#287;un sahibi Sizin isminizi g&#246;remez ve fikri yay&#305;nlarkan isminize atif g&#246;stermez.","stories_question_about_user_tooltip_without_anon":"<b>Aleni<\/b><br>{name} fikri yay&#305;nlarkan isminizi atif g&#246;sterebilir.<br><br><b>&#304;sm m&#252;ellife g&#246;r&#252;n&#252;r<\/b><br>{name} Sizin isminizi g&#246;rebilir, fakat fikri yay&#305;nlarkan isminize atif g&#246;stermez.","stories_question_about_group_tooltip_without_anon":"<b>Aleni<\/b><br>Toplulu&#287;un sahibi fikri yay&#305;nlarkan isminizi atif g&#246;sterebilir.<br><br><b>&#304;sm m&#252;ellife g&#246;r&#252;n&#252;r<\/b><br>Toplulu&#287;un sahibi Sizin isminizi g&#246;rebilir, fakat fikri yay&#305;nlarkan isminize atif g&#246;stermez."}, true);
addLangKeys({"index_to_main":"Giri&#351;","index_choose_sex":"Cinsiyet se&#231;in","index_sel_bday":"G&#252;n","global_error":"Hata"});
addTemplates({"_":"_","stickers_sticker_url":"https:\/\/vk.com\/sticker\/1-%id%-%size%"});
window.cur = window.cur || {};
cur['emojiHintsSendLogHash']="b88e373dd4e191f0ca";
cur.options = {"bmonths":[[0,"Ay"],[1,"Ocak"],[2,"&#350;ubat"],[3,"Mart"],[4,"Nisan"],[5,"May&#305;s"],[6,"Haziran"],[7,"Temmuz"],[8,"A&#287;ustos"],[9,"Eyl&#252;l"],[10,"Ekim"],[11,"Kas&#305;m"],[12,"Aral&#305;k"]],"byears":[[0,"Y&#305;l"],[2006,"2006"],[2005,"2005"],[2004,"2004"],[2003,"2003"],[2002,"2002"],[2001,"2001"],[2000,"2000"],[1999,"1999"],[1998,"1998"],[1997,"1997"],[1996,"1996"],[1995,"1995"],[1994,"1994"],[1993,"1993"],[1992,"1992"],[1991,"1991"],[1990,"1990"],[1989,"1989"],[1988,"1988"],[1987,"1987"],[1986,"1986"],[1985,"1985"],[1984,"1984"],[1983,"1983"],[1982,"1982"],[1981,"1981"],[1980,"1980"],[1979,"1979"],[1978,"1978"],[1977,"1977"],[1976,"1976"],[1975,"1975"],[1974,"1974"],[1973,"1973"],[1972,"1972"],[1971,"1971"],[1970,"1970"],[1969,"1969"],[1968,"1968"],[1967,"1967"],[1966,"1966"],[1965,"1965"],[1964,"1964"],[1963,"1963"],[1962,"1962"],[1961,"1961"],[1960,"1960"],[1959,"1959"],[1958,"1958"],[1957,"1957"],[1956,"1956"],[1955,"1955"],[1954,"1954"],[1953,"1953"],[1952,"1952"],[1951,"1951"],[1950,"1950"],[1949,"1949"],[1948,"1948"],[1947,"1947"],[1946,"1946"],[1945,"1945"],[1944,"1944"],[1943,"1943"],[1942,"1942"],[1941,"1941"],[1940,"1940"],[1939,"1939"],[1938,"1938"],[1937,"1937"],[1936,"1936"],[1935,"1935"],[1934,"1934"],[1933,"1933"],[1932,"1932"],[1931,"1931"],[1930,"1930"],[1929,"1929"],[1928,"1928"],[1927,"1927"],[1926,"1926"],[1925,"1925"],[1924,"1924"],[1923,"1923"],[1922,"1922"],[1921,"1921"],[1920,"1920"],[1919,"1919"],[1918,"1918"],[1917,"1917"],[1916,"1916"],[1915,"1915"],[1914,"1914"],[1913,"1913"],[1912,"1912"],[1911,"1911"],[1910,"1910"],[1909,"1909"],[1908,"1908"],[1907,"1907"],[1906,"1906"],[1905,"1905"],[1904,"1904"],[1903,"1903"],[1902,"1902"]]};
Index.initNew();cur.fbApp = '128749580520227';
cur.fbState = '2cf40f2dd857238b15';
cur.fbLocale = 'en_US';
Index.fbCheck(cur.fbApp, '');; window.TimeSpent && TimeSpent.setTimers && TimeSpent.setTimers(3000, 10000); TimeSpent && TimeSpent.update && TimeSpent.update(false);
;(function (d, w) {
if (w.__dev) {
  return
}
var ts = d.createElement("script"); ts.type = "text/javascript"; ts.async = true;
ts.src = (d.location.protocol == "https:" ? "https:" : "http:") + "//top-fwz1.mail.ru/js/code.js";
var f = function () {var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(ts, s);};
if (w.opera == "[object Opera]") { d.addEventListener("DOMContentLoaded", f, false); } else { f(); }
})(document, window);
    }