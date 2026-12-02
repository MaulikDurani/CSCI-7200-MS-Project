
      if (window.parent) {
        if (/thirdparty=yes/.test(document.cookie)) {
          window.parent.postMessage('OB:3PC-true', '*');
        } else {
          window.parent.postMessage('OB:3PC-false', '*');
        }
        document.cookie = 'thirdparty=; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
      }
    