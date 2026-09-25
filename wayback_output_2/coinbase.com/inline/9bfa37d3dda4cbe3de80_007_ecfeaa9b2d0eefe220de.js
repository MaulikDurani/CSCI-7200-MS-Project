if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-21932cc7052eb92b0ad9ede105e59e521b7c641d8fe32830bf27429816d5bb7d.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-21932cc7052eb92b0ad9ede105e59e521b7c641d8fe32830bf27429816d5bb7d.js');
    }