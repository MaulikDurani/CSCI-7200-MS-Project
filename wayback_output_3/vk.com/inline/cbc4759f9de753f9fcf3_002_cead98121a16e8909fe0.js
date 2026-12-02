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
  showFastBox('Попередження', 'Не вдається пройти авторизацію по захищеному з&#39;єднанню. Найчастіше це відбувається, коли на Вашому комп&#39;ютері встановлено &#8203;&#8203;неправильна поточна дата й час. Будь ласка, перевірте налаштування дати та часу у системі і перезавантажте браузер.');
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
addLangKeys({"global_apps":"Додатки","global_friends":"Друзі","global_communities":"Спільноти","head_search_results":"Результати пошуку","global_chats":"Діалоги","global_show_all_results":"Показати всі результати","global_news_search_results":"Результати пошуку в новинах","global_emoji_cat_recent":"Часто використовувані","global_emoji_cat_1":"Емоції","global_emoji_cat_2":"Тварини і рослини","global_emoji_cat_3":"Жести і люди","global_emoji_cat_4":"Їжа та напої","global_emoji_cat_5":"Спорт і активності","global_emoji_cat_6":"Подорожі та транспорт","global_emoji_cat_7":"Предмети","global_emoji_cat_8":"Символи","global_emoji_cat_9":"Прапори","stories_archive_privacy_info":"Історії в архіві бачите тільки Ви","stories_remove_warning":"Ви справді хочете видалити історію?<br>Скасувати дію буде неможливо.","stories_narrative_remove_warning":"Ви справді хочете видалити сюжет?<br>Скасувати дію буде неможливо.","stories_remove_confirm":"Видалити","stories_answer_placeholder":"Ваше повідомлення…","stories_answer_sent":"Повідомлення надіслано","stories_blacklist_title":"Приховані з історій","stories_settings":"Налаштування","stories_add_blacklist_title":"Приховування з історій","stories_add_blacklist_message":"Користувач залишиться в друзях, але історії не будуть показуватися в новинах.","stories_add_blacklist_button":"Приховати з історій","stories_add_blacklist_message_group":"Ви залишитеся підписником спільноти, але історії не будуть показуватися у новинах.","stories_error_cant_load":"Не вдалося завантажити історію.","stories_try_again":"Спробувати знову","stories_error_expired":"Історію можна було подивитися <br>протягом 24 годин після публікації","stories_error_deleted":"Історію видалено","stories_error_private":"Автор приховав історію","stories_mask_tooltip":"Спробувати цю маску","stories_mask_sent":"Маску надіслано &#8203;&#8203;на телефон","stories_followed":"Ви підписались&#33;","stories_unfollowed":"Ви відписалися","stories_is_ad":"Реклама","stories_private_story":"Приватна<br>історія","stories_expired_story":"История<br>истекла","stories_deleted_story":"Історію<br>видалено","stories_bad_browser":"Історії не підтримуються у Вашому браузері","stories_delete_all_replies_confirm":"Ви справді бажаєте видалити всі відповіді {name} за останню добу?<br>Скасувати дію буде неможливо.","stories_hide_reply_button":"Приховати відповідь","stories_reply_hidden":"Відповідь на історію приховано.","stories_restore":"Відновити","stories_hide_reply_continue":"Продовжити перегляд","stories_hide_all_replies":["","Приховати усі його відповіді за останню добу","Приховати усі її відповіді за останню добу"],"stories_reply_add_to_blacklist":"Занести до чорного списку","stories_hide_reply_warning":"Ви справді хочете приховати цю відповідь?<br>Скасувати дію буде неможливо.","stories_replies_more_button":["","Показати ще %s, хто відповів","Показати ще %s, хто відповів","Показати ще %s, хто відповів"],"stories_all_replies_hidden":"Всі відповіді приховані","stories_ban_confirm":"Ви справді бажаєте додати до чорного списку {name}?<br>Скасувати дію буде неможливо.","stories_banned":"Користувач у чорному списку","stories_share":"Поділитися","stories_follow":"Підписатися","stories_unfollow":"Відписатися","stories_report":"Поскаржитись","stories_report_sent":"Скаргу надіслано","stories_narrative_show":"Переглянути сюжет","stories_narrative_bookmark_added":"Сюжет збережено в {link}закладках{\/link}","stories_narrative_bookmark_deleted":"Сюжет видалено із закладок","stories_narrative_edit_button":"Редагувати сюжет","stories_narrative_add_bookmark_button":"Зберегти в закладках","stories_narrative_remove_bookmark_button":"Видалити із закладок","stories_show_hashtag_link":"Пошук за хештегом","stories_go_to_place":"Перейти до розташування","stories_go_to_group":"Відкрити спільноту","stories_go_to_profile":"Відкрити профіль","stories_share_question":"Поділитися думкою","stories_live_ended_title":"Дякую за перегляд&#33;","stories_live_ended_desc_club":"Спільнота {name} <br>завершила трансляцію.","stories_live_ended_desc_user":["","{name} завершив трансляцію.","{name} завершила трансляцію."],"stories_live_ended_open_club":"Відкрити спільноту","stories_live_ended_open_user":"Відкрити профіль","stories_live_ended_watch_next":"Дивитися далі","stories_live_N_watching":["","%s дивиться зараз","%s дивляться зараз","%s дивляться зараз"],"stories_live_chat_msg_too_long":"Повідомлення задовге","stories_questions_title":"Думки","stories_question_reply":"Відповісти","stories_question_reply_error":"Ви не можете надіслати повідомлення цьому користувачу, оскільки він обмежує коло осіб, які можуть надсилати йому повідомлення.","stories_question_reply_send":"Надіслати","stories_question_reply_placeholder":"Повідомлення...","stories_question_delete":"Видалити думку","stories_question_author_ban":"Заблокувати","stories_question_author_unban":"Розблокувати автора","stories_question_author_blocked":"Автора заблоковано","stories_question_author_unblocked":"Автора розблоковано","stories_question_author_report":"Поскаржитись","stories_question_report_title":"Скарга на думку","stories_question_report_send":"Надіслати","stories_question_more":"Дії","stories_question_sent":"Ви поділилися думкою із {name}","stories_question_reply_box_title":"Повідомлення {name}","stories_question_ask_placeholder":"Введіть текст...","stories_question_ask_box_title":"Думка до історії {name}","stories_question_report_reason":"Вкажіть причину","stories_question_anonymous_checkbox":"Анонімно","stories_question_anonymous_info":"{name} не побачить Ваше ім&#39;я, якщо обрано «Анонімно».","stories_question_cannot_anonymous":"Автор історії заборонив Вам ділитися думкою анонімно","stories_question_forbidden":"Ви не можете поділитися думкою","stories_audio_add":"Додати собі","stories_audio_added":"Аудіозапис додано","stories_audio_delete":"Видалити аудіозапис","stories_audio_deleted":"Аудіозапис видалено","stories_audio_next_audio":"Слухати далі","stories_reactions_title":"Швидкі реакції","stories_reactions_tooltip_feature":"Натисніть на поле введення, щоб надіслати реакцію","stories_go_to_market_item":"Детальніше","stories_market_access_error_title":"Помилка","stories_market_access_error_text":"Цей товар недоступний"}, true);
addLangKeys({"index_to_main":"Головна сторінка","index_choose_sex":"Укажіть стать","index_sel_bday":"День"});
addTemplates({"_":"_","stickers_sticker_url":"https:\/\/vk.com\/sticker\/1-%id%-%size%"});
window.cur = window.cur || {};
cur['emojiHintsSendLogHash']="b88e373dd4e191f0ca";
cur.options = {"bmonths":[[0,"Місяць"],[1,"Сiчня"],[2,"Лютого"],[3,"Березня"],[4,"Квiтня"],[5,"Травня"],[6,"Червня"],[7,"Липня"],[8,"Серпня"],[9,"Вересня"],[10,"Жовтня"],[11,"Листопада"],[12,"Грудня"]],"byears":[[0,"Рік"],[2005,"2005"],[2004,"2004"],[2003,"2003"],[2002,"2002"],[2001,"2001"],[2000,"2000"],[1999,"1999"],[1998,"1998"],[1997,"1997"],[1996,"1996"],[1995,"1995"],[1994,"1994"],[1993,"1993"],[1992,"1992"],[1991,"1991"],[1990,"1990"],[1989,"1989"],[1988,"1988"],[1987,"1987"],[1986,"1986"],[1985,"1985"],[1984,"1984"],[1983,"1983"],[1982,"1982"],[1981,"1981"],[1980,"1980"],[1979,"1979"],[1978,"1978"],[1977,"1977"],[1976,"1976"],[1975,"1975"],[1974,"1974"],[1973,"1973"],[1972,"1972"],[1971,"1971"],[1970,"1970"],[1969,"1969"],[1968,"1968"],[1967,"1967"],[1966,"1966"],[1965,"1965"],[1964,"1964"],[1963,"1963"],[1962,"1962"],[1961,"1961"],[1960,"1960"],[1959,"1959"],[1958,"1958"],[1957,"1957"],[1956,"1956"],[1955,"1955"],[1954,"1954"],[1953,"1953"],[1952,"1952"],[1951,"1951"],[1950,"1950"],[1949,"1949"],[1948,"1948"],[1947,"1947"],[1946,"1946"],[1945,"1945"],[1944,"1944"],[1943,"1943"],[1942,"1942"],[1941,"1941"],[1940,"1940"],[1939,"1939"],[1938,"1938"],[1937,"1937"],[1936,"1936"],[1935,"1935"],[1934,"1934"],[1933,"1933"],[1932,"1932"],[1931,"1931"],[1930,"1930"],[1929,"1929"],[1928,"1928"],[1927,"1927"],[1926,"1926"],[1925,"1925"],[1924,"1924"],[1923,"1923"],[1922,"1922"],[1921,"1921"],[1920,"1920"],[1919,"1919"],[1918,"1918"],[1917,"1917"],[1916,"1916"],[1915,"1915"],[1914,"1914"],[1913,"1913"],[1912,"1912"],[1911,"1911"],[1910,"1910"],[1909,"1909"],[1908,"1908"],[1907,"1907"],[1906,"1906"],[1905,"1905"],[1904,"1904"],[1903,"1903"],[1902,"1902"]]};
Index.initNew();cur.fbApp = '128749580520227';
cur.fbState = 'ffaddcac8691e633b0';
cur.fbLocale = 'uk_UA';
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