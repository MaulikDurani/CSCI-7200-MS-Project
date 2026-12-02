;try{/*nomodule*/
(function () {
  'use strict';

  // eslint-disable-next-line no-restricted-syntax
  function nomodule({ needRedirect }) {
      // eslint-disable-next-line no-restricted-globals
      const xhr = new XMLHttpRequest();
      xhr.open('GET', '/badbrowser_stat.php?act=nomodule');
      xhr.send();
      if (needRedirect) {
          window.location.replace('/badbrowser.php');
      }
      window.nomodules = true;
  }

  return nomodule;

})()({"needRedirect":false});} catch (e) {e.__inline_tag = "nomodule.js"; e.name = `[nomodule.js] ${e.name}`; throw e;};