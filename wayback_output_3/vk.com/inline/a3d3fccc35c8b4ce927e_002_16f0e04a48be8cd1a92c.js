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
  showFastBox('Warnung', 'Die verschl&#252;sselte Autorisierung kann nicht abgeschlossen werden. Das kann passieren, wenn die Datums- und Zeiteinstellungen in Ihrem System nicht korrekt konfiguriert sind. Bitte pr&#252;fen Sie Ihre Datums- und Zeiteinstellungen und starten Sie den Browser erneut.');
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
window.handlePageParams && handlePageParams({"id":0,"loc":"","noleftmenu":1,"wrap_page":1,"width":960,"width_dec":0,"width_dec_footer":0,"top_home_link_class":"top_home_link fl_l ","body_class":"index_page","counters":"","pvbig":0,"pvdark":1});addEvent(document, 'click', onDocumentClick);
addLangKeys({"global_apps":"Apps","global_friends":"Freunde","global_communities":"Communities","head_search_results":"Suchergebnisse","global_chats":"Konversationen","global_show_all_results":"Alle Ergebnisse anzeigen","global_news_search_results":"Suchergebnisse ","global_emoji_cat_recent":"H&#228;ufig Verwendete","global_emoji_cat_1":"Smileys und Menschen","global_emoji_cat_2":"Tiere und Pflanzen","global_emoji_cat_3":"Gesten und Menschen","global_emoji_cat_4":"Essen und Getr&#228;nke","global_emoji_cat_5":"Sport und Aktivit&#228;ten","global_emoji_cat_6":"Reisen und Verkehrsmittel","global_emoji_cat_7":"Objekte","global_emoji_cat_8":"Symbole","global_emoji_cat_9":"Flaggen","stories_remove_warning":"M&#246;chten Sie diese Geschichte wirklich l&#246;schen?<br>Dieser Vorgang kann nicht r&#252;ckg&#228;ngig gemacht werden.","stories_remove_confirm":"Ja, l&#246;schen","stories_answer_placeholder":"Ihre Nachricht…","stories_answer_sent":"Nachricht gesendet","stories_blacklist_title":"Aus Geschichten ausgeblendet","stories_settings":"Einstellungen","stories_add_blacklist_title":"Aus Geschichten entfernen","stories_add_blacklist_message":"Sie werden mit diesem Nutzer Freunde bleiben, aber seine Geschichten in Ihrem Newsfeed nicht mehr sehen.","stories_add_blacklist_button":"Aus Geschichten entfernen","stories_add_blacklist_message_group":"Sie werden diese Community abonnieren, aber keine Geschichten mehr in Ihrem Newsfeed sehen.","stories_error_cant_load":"Hochladen der Geschichte fehlgeschlagen.","stories_try_again":"Erneut versuchen","stories_error_expired":"Die Geschichte kann innerhalb von 24 Stunden <br>nach Ver&#246;ffentlichung gesehen werden<br>","stories_error_deleted":"Geschichte gel&#246;scht","stories_error_private":"Die Geschichte wurde vom Autor verborgen","stories_mask_tooltip":"Diese Maske ausprobieren","stories_mask_sent":"Die Maske wurde ans Telefon gesendet","stories_followed":"Sie haben abonniert&#33;","stories_unfollowed":"Sie abonnieren das nicht mehr","stories_is_ad":"Werbung","stories_private_story":"Private<br>Geschichte","stories_deleted_story":"Geschichte<br>gel&#246;scht","stories_bad_browser":"Geschichten werden von leider Ihrem Browser nicht unterst&#252;tzt","stories_delete_all_replies_confirm":"M&#246;chten Sie wirklich alle {name}&#180;s Antworten von letzten 24 Stunden l&#246;schen?<br>Dieser Vorgang kann nicht r&#252;ckg&#228;ngig gemacht werden.","stories_hide_reply_button":"Antwort verbergen","stories_reply_hidden":"Die Antwort auf die Geschichte wurde verborgen.","stories_restore":"Wiederherstellen","stories_hide_reply_continue":"Weiter anschauen","stories_hide_all_replies":["","Alle seine Antworten von letzten 24 Stunden verbergen","Alle ihre Antworten von letzten 24 Stunden verbergen"],"stories_reply_add_to_blacklist":"Auf die Schwarze Liste setzen","stories_hide_reply_warning":"M&#246;chten Sie diese Antwort wirklich verbergen?<br>Dieser Vorgang kann nicht r&#252;ckg&#228;ngig gemacht werden.","stories_replies_more_button":["","Noch %s Kommentator anzeigen","Noch %s Kommentatoren anzeigen"],"stories_all_replies_hidden":"Alle Antworten sind verborgen","stories_ban_confirm":"M&#246;chten Sie {name} wirklich auf die Schwarze Liste setzen?<br>Dieser Vorgang kann nicht r&#252;ckg&#228;ngig gemacht werden.","stories_banned":"Der Nutzer befindet sich auf der Schwarzen Liste","stories_share":"Teilen","stories_follow":"Abonnieren","stories_unfollow":"Nicht mehr abonnieren","stories_report":"Melden","stories_report_sent":"Meldung gesendet"}, true);
addLangKeys({"index_to_main":"Start","index_choose_sex":"Geschlecht ausw&#228;hlen","index_sel_bday":"Tag","global_fifa_confetti_text":"TOOOOOOOR&#33;"});
addTemplates({"_":"_","stickers_sticker_url":"https:\/\/vk.com\/sticker\/1-%id%-%size%-6"});
window.cur = window.cur || {};
cur['fifaConfettiEnabled']=false;
cur.options = {"bmonths":[[0,"Monat"],[1,"Januar"],[2,"Februar"],[3,"M&#228;rz"],[4,"April"],[5,"Mai"],[6,"Juni"],[7,"Juli"],[8,"August"],[9,"September"],[10,"Oktober"],[11,"November"],[12,"Dezember"]],"byears":[[0,"Jahr"],[2002,"2002"],[2001,"2001"],[2000,"2000"],[1999,"1999"],[1998,"1998"],[1997,"1997"],[1996,"1996"],[1995,"1995"],[1994,"1994"],[1993,"1993"],[1992,"1992"],[1991,"1991"],[1990,"1990"],[1989,"1989"],[1988,"1988"],[1987,"1987"],[1986,"1986"],[1985,"1985"],[1984,"1984"],[1983,"1983"],[1982,"1982"],[1981,"1981"],[1980,"1980"],[1979,"1979"],[1978,"1978"],[1977,"1977"],[1976,"1976"],[1975,"1975"],[1974,"1974"],[1973,"1973"],[1972,"1972"],[1971,"1971"],[1970,"1970"],[1969,"1969"],[1968,"1968"],[1967,"1967"],[1966,"1966"],[1965,"1965"],[1964,"1964"],[1963,"1963"],[1962,"1962"],[1961,"1961"],[1960,"1960"],[1959,"1959"],[1958,"1958"],[1957,"1957"],[1956,"1956"],[1955,"1955"],[1954,"1954"],[1953,"1953"],[1952,"1952"],[1951,"1951"],[1950,"1950"],[1949,"1949"],[1948,"1948"],[1947,"1947"],[1946,"1946"],[1945,"1945"],[1944,"1944"],[1943,"1943"],[1942,"1942"],[1941,"1941"],[1940,"1940"],[1939,"1939"],[1938,"1938"],[1937,"1937"],[1936,"1936"],[1935,"1935"],[1934,"1934"],[1933,"1933"],[1932,"1932"],[1931,"1931"],[1930,"1930"],[1929,"1929"],[1928,"1928"],[1927,"1927"],[1926,"1926"],[1925,"1925"],[1924,"1924"],[1923,"1923"],[1922,"1922"],[1921,"1921"],[1920,"1920"],[1919,"1919"],[1918,"1918"],[1917,"1917"],[1916,"1916"],[1915,"1915"],[1914,"1914"],[1913,"1913"],[1912,"1912"],[1911,"1911"],[1910,"1910"],[1909,"1909"],[1908,"1908"],[1907,"1907"],[1906,"1906"],[1905,"1905"],[1904,"1904"],[1903,"1903"],[1902,"1902"]]};
Index.initNew();cur.fbApp = '128749580520227';
cur.fbState = '930a9cc99a47f6bbe2';
cur.fbContinueWithSign = 1;
cur.fbLocale = 'en_US';
Index.fbCheck(cur.fbApp, '');; TimeSpent && TimeSpent.setTimers && TimeSpent.setTimers(3000, 10000); TimeSpent && TimeSpent.update && TimeSpent.update(false);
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