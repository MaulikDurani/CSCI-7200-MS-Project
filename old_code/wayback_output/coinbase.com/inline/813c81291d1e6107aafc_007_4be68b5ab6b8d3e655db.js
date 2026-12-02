if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-b88d101e704a48e3ab943e14ececba490bf150ef9f9be3fc95e518a73c3e4be5.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-b88d101e704a48e3ab943e14ececba490bf150ef9f9be3fc95e518a73c3e4be5.js');
    }