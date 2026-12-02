'use strict';
      (function chat(d, w) {
        const s = d.createElement('script');
        s.src = 'https://www.paypalobjects.com/helpcenter/smartchat/sales/v1/open-chat.js';
        s.nonce = 'rJjS7i/FRrVebux6pXKChH2t3ua9dVydtiW7qa3/FSByx6y7';
        if (w.PAYPAL?.analytics) {
          d.head.appendChild(s);
        } else {
          d.addEventListener('pypl_analytics_ready', () => d.head.appendChild(s));
        }
      }(document, window));