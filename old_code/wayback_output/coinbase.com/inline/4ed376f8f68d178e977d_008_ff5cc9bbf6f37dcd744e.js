if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-0f77ea48cbb10741acce84b73c39034895ff79eef42f8ca72296a13cf70735b3.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-0f77ea48cbb10741acce84b73c39034895ff79eef42f8ca72296a13cf70735b3.js');
    }