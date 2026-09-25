if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-b1dd4e2a8144eb0721c715901b6282dee970634f688e07e6fc9921beb4f50232.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-b1dd4e2a8144eb0721c715901b6282dee970634f688e07e6fc9921beb4f50232.js');
    }