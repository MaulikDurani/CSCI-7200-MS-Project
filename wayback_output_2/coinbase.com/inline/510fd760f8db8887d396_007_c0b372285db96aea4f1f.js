if (window.addEventListener) {
      window.addEventListener('load', downloadDeferedJS('https://www.coinbase.com/assets/static-283a35a555c7a9605b616c31e1e27a192bb53f61e6128e95669fc48f8396ec17.js'));
    } else {
      window.onload = downloadDeferedJS('https://www.coinbase.com/assets/static-283a35a555c7a9605b616c31e1e27a192bb53f61e6128e95669fc48f8396ec17.js');
    }