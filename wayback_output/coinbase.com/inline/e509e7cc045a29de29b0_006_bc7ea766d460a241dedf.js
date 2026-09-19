if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-c45ed35f5bb163c6adb7315179b2d764f4b2ea9663a807abd9ac8f262999df24.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-c45ed35f5bb163c6adb7315179b2d764f4b2ea9663a807abd9ac8f262999df24.js');
    }