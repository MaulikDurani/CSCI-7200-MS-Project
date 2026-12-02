'use strict';
      (function chat(d, w) {
        const s = d.createElement('script');
        s.src = 'https://www.paypalobjects.com/helpcenter/smartchat/sales/v1/open-chat.js';
        s.nonce = 'iTcWDB9GDQO8CqHMCDfgSRULu+B6RnttVDrMhjBRGVZm9eTU';
        if (w.PAYPAL?.analytics) {
          d.head.appendChild(s);
        } else {
          d.addEventListener('pypl_analytics_ready', () => d.head.appendChild(s));
        }
      }(document, window));