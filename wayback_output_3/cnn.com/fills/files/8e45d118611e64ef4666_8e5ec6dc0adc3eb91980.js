
    if (window.parent) {
      if (/psm_thirdparty=1/.test(document.cookie)) {
        window.parent.postMessage('PSM:3PCsupported', '*');
      } else {
        window.parent.postMessage('PSM:3PCunsupported', '*');
      }
      document.cookie = 'psm_thirdparty=; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    }
  