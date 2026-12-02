;try{/*al_sScript*/
(function () {
  'use strict';

  function al_sScript({ balance }) {
      const userAgent = navigator.userAgent.toLowerCase();
      window.updateMoney && window.updateMoney(balance);
      window.initPageLayoutUI && window.initPageLayoutUI();
      if (/iphone/i.test(userAgent) || /ipad/i.test(userAgent) || /ipod/i.test(userAgent)) {
          document.body.style.webkitTextSizeAdjust = 'none';
      }
  }

  return al_sScript;

})()({"balance":0});} catch (e) {e.__inline_tag = "al_sScript.js"; e.name = `[al_sScript.js] ${e.name}`; throw e;};
 addLangKeys({"global_warning":"Warning","global_https_request_error":"Unable to complete encrypted authorization. This can happen if your date and time settings are not configured correctly on your system. Please check your date &amp; time settings and restart the browser."}, false);;try{/*al_sLeftGuestNavScript*/
(function () {
  'use strict';

  function al_sLeftGuestNavScript() {
      let qf = document.getElementById('quick_login_form');
      if (!qf) {
          return;
      }
      let ql = document.getElementById('quick_login');
      let qe = document.getElementById('quick_email');
      let qp = document.getElementById('quick_pass');
      let qlb = document.getElementById('quick_login_button');
      let prgBtn = qlb;
      let qinit = function() {
          setTimeout(function() {
              ql.insertBefore(ce('div', {
                  innerHTML: '<iframe class="upload_frame" id="quick_login_frame" name="quick_login_frame"></iframe>'
              }), qf);
              qf.target = 'quick_login_frame';
              if (qe) {
                  qe.onclick = window.loginByCredential;
              }
              if (qp) {
                  qp.onclick = window.loginByCredential;
              }
          }, 1);
      };
      if (window.top && window.top != window) {
          window.onload = qinit;
      } else {
          setTimeout(qinit, 0);
      }
      qf.onsubmit = function() {
          if (!document.getElementById('quick_login_frame')) {
              return false;
          }
          if (!val('quick_login_ul') && !trim(qe.value)) {
              window.notaBene(qe);
              return false;
          } else if (!trim(qp.value)) {
              window.notaBene(qp);
              return false;
          }
          window.lockButton(window.__qfBtn = prgBtn);
          prgBtn = qlb;
          clearTimeout(window.__qlTimer);
          window.__qlTimer = setTimeout(window.loginSubmitError, 35000);
          domFC(domPS(qf)).onload = function() {
              clearTimeout(window.__qlTimer);
              window.__qlTimer = setTimeout(window.loginSubmitError, 3500);
          };
          return true;
      };
      window.loginSubmitError = function() {
          window.showFastBox(getLang('global_warning'), getLang('global_https_request_error'));
      };
      window.focusLoginInput = function() {
          scrollToTop(0);
          window.notaBene('quick_email');
      };
      window.changeQuickRegButton = function(noShow) {
          window.cur.noquickreg = noShow;
          if (noShow) {
              hide('top_reg_link', 'quick_reg_button');
          } else {
              show('top_reg_link', 'quick_reg_button');
          }
          // Если кнопку переключения языка надо показать, то просто убрать у нее `style="display: none"` вместо присвоения `style="display: block"`.
          // Иначе дополнительные классы, которые управляют свойством `display`, не будут иметь эффекта.
          if (noShow && window.langConfig && window.langConfig.id != 3) {
              const topSwitchLang = document.getElementById('top_switch_lang');
              if (topSwitchLang !== null) {
                  topSwitchLang.style.display = null;
              }
          } else {
              hide('top_switch_lang');
          }
      };
      window.submitQuickLoginForm = function(email, pass, opts) {
          window.setQuickLoginData(email, pass, opts);
          if (opts && opts.prg) {
              prgBtn = opts.prg;
          }
          if (qf.onsubmit()) {
              qf.submit();
          }
      };
      window.setQuickLoginData = function(email, pass, opts) {
          if (email !== undefined) {
              document.getElementById('quick_email').value = email;
          }
          if (pass !== undefined) {
              document.getElementById('quick_pass').value = pass;
          }
          let params = opts && opts.params || {};
          each(params, function(i, v) {
              let el = document.getElementById('quick_' + i) || document.getElementById('quick_login_' + i);
              if (el) {
                  val(el, params[i]);
              } else {
                  qf.appendChild(ce('input', {
                      type: 'hidden',
                      name: i,
                      id: 'quick_login_' + i,
                      value: v
                  }));
              }
          });
      };
      window.loginByCredential = function() {
          if (!browserFeatures.cmaEnabled || !window.submitQuickLoginForm || window._loginByCredOffered) {
              return false;
          }
          window._loginByCredOffered = true;
          navigator.credentials.get({
              password: true,
              mediation: 'required'
          }).then(function(cred) {
              if (cred) {
                  window.submitQuickLoginForm(cred.id, cred.password);
                  return true;
              } else {
                  return false;
              }
          }).catch((error)=>console.log(error.toString()));
      };
      if (qlb) {
          qlb.onclick = function() {
              if (qf.onsubmit()) {
                  qf.submit();
              }
          };
      }
      if (browser.opera_mobile) {
          show('quick_expire');
      }
  }

  return al_sLeftGuestNavScript;

})()({});} catch (e) {e.__inline_tag = "al_sLeftGuestNavScript.js"; e.name = `[al_sLeftGuestNavScript.js] ${e.name}`; throw e;};;try{/*al_sTopSearch*/
(function () {
  'use strict';

  function al_sTopSearch({ hideSupport }) {
      if (hideSupport) {
          hide('support_link_td', 'top_support_link');
      }
      TopSearch.init();
  }

  return al_sTopSearch;

})()({"hideSupport":true});} catch (e) {e.__inline_tag = "al_sTopSearch.js"; e.name = `[al_sTopSearch.js] ${e.name}`; throw e;};;try{/*al_sShortCurrency*/
(function () {
  'use strict';

  function al_sShortCurrency() {
      window.shortCurrency && shortCurrency();
  }

  return al_sShortCurrency;

})()({});} catch (e) {e.__inline_tag = "al_sShortCurrency.js"; e.name = `[al_sShortCurrency.js] ${e.name}`; throw e;};;try{/*al_handlePageParams*/
(function () {
  'use strict';

  function al_handlePageParams({ params }) {
      window.handlePageParams && handlePageParams(params);
  }

  return al_handlePageParams;

})()({"params":{"id":0,"loc":"","noleftmenu":1,"wrap_page":1,"width":960,"width_dec":0,"width_dec_footer":0,"body_class":"index_page anonym anonym_nav ","to":"aW5kZXgucGhw","counters":[]}});} catch (e) {e.__inline_tag = "al_handlePageParams.js"; e.name = `[al_handlePageParams.js] ${e.name}`; throw e;};;try{/*al_docClickHandler*/
(function () {
  'use strict';

  function al_docClickHandler() {
      addEvent(document, 'click', window.onDocumentClick);
  }

  return al_docClickHandler;

})()({});} catch (e) {e.__inline_tag = "al_docClickHandler.js"; e.name = `[al_docClickHandler.js] ${e.name}`; throw e;};;try{/*zombieReload*/
(function () {
  'use strict';

  // eslint-disable-next-line no-restricted-syntax
  function zombieReload({ startupVersion, reloadTimeout, isReloadTimeoutEnabled }) {
      const ENDPOINT = 'static.php';
      const FREQUENCY = 1000 * 60 * 1;
      const THRESHOLD = 1000 * 60 * 30;
      const SPREAD = 1000 * 60 * 10;
      const RELOAD_TIMEOUT = reloadTimeout || 1000 * 60 * 60 * 24 * 10;
      let lastInteraction = null;
      function getRandom(min, max) {
          return Math.floor(Math.random() * (max - min + 1) + min);
      }
      const Reload = {
          timerId: null,
          run: function(forceReload) {
              if (forceReload) {
                  window.location.reload();
              } else {
                  this.timerId = setTimeout(()=>{
                      window.location.reload();
                  }, getRandom(0, SPREAD));
              }
          },
          stop: function() {
              if (this.timerId) {
                  clearTimeout(this.timerId);
                  this.timerId = null;
              }
          }
      };
      const Survey = {
          timerId: null,
          requestController: null,
          getCurrentVersion: async function() {
              let currentVersion = null;
              try {
                  this.requestController = new AbortController();
                  // eslint-disable-next-line no-restricted-globals
                  const response = await fetch(ENDPOINT, {
                      signal: this.requestController.signal
                  });
                  currentVersion = (await response.json()).version;
              } catch  {
                  currentVersion = startupVersion;
              }
              this.requestController = null;
              return currentVersion;
          },
          run: function() {
              this.timerId = setTimeout(async ()=>{
                  const idleTimeMs = Date.now() - lastInteraction;
                  const isZombie = idleTimeMs > THRESHOLD;
                  const forceReload = isReloadTimeoutEnabled && idleTimeMs >= RELOAD_TIMEOUT;
                  if (!isZombie) {
                      this.run();
                      return;
                  }
                  if (forceReload) {
                      this.stop();
                      Reload.run(true);
                  } else {
                      const currentVersion = await this.getCurrentVersion();
                      if (currentVersion !== startupVersion) {
                          this.stop();
                          Reload.run();
                      } else {
                          this.run();
                      }
                  }
              }, FREQUENCY);
          },
          stop: function() {
              if (this.requestController) {
                  this.requestController.abort();
              }
              if (this.timerId) {
                  clearTimeout(this.timerId);
                  this.timerId = null;
              }
          }
      };
      function onShow() {
          lastInteraction = null;
          Survey.stop();
          Reload.stop();
      }
      function onHide() {
          lastInteraction = Date.now();
          Survey.run();
      }
      if (document.hidden) {
          onHide();
      }
      document.addEventListener('visibilitychange', ()=>{
          if (document.hidden) {
              onHide();
          } else {
              onShow();
          }
      });
  }

  return zombieReload;

})()({"startupVersion":8,"reloadTimeout":864000000,"isReloadTimeoutEnabled":true});} catch (e) {e.__inline_tag = "zombieReload.js"; e.name = `[zombieReload.js] ${e.name}`; throw e;};