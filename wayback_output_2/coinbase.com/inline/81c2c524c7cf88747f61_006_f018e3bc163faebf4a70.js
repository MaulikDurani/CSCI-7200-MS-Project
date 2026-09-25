if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-cf466919d9541c97c165f414ddbf9a6de2ce234688cfc84d44af0c932c14e2e6.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-cf466919d9541c97c165f414ddbf9a6de2ce234688cfc84d44af0c932c14e2e6.js');
    }