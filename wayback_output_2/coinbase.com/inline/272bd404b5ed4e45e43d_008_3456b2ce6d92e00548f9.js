if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-837a7e3d58643b2acf37ec37d036f0185b289ae8d464187bcce70ca9cb212c17.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-837a7e3d58643b2acf37ec37d036f0185b289ae8d464187bcce70ca9cb212c17.js');
    }