if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-a13439131706c4277c0b3a2b20a24329c990f159b684a7de5a3139107cc6b594.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-a13439131706c4277c0b3a2b20a24329c990f159b684a7de5a3139107cc6b594.js');
    }