if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-ffb818b817dd575953c659a41c234514ede5906766e9912ccdf77fcf3c7b9e23.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-ffb818b817dd575953c659a41c234514ede5906766e9912ccdf77fcf3c7b9e23.js');
    }