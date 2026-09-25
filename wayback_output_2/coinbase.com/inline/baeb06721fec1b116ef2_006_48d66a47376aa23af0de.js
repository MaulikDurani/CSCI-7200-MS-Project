if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-03fd944c275eb1fed701337d4354250cfd9068031d7c24052d5e6e5f27cf3173.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-03fd944c275eb1fed701337d4354250cfd9068031d7c24052d5e6e5f27cf3173.js');
    }