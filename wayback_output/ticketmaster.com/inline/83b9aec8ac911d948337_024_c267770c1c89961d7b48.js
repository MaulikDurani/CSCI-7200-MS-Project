var _msq = _msq || []; //declare object
     window.addEventListener("load", function(event) {
         var ms = document.createElement('script');
         ms.type = 'text/javascript';
         ms.src = ('https:' == document.location.protocol ? 'https://' : 'http://') + 'searchstax.measuredsearch.com/static/js/ms2.js';
         var s = document.getElementsByTagName('script')[0];
         ms.setAttribute("async", "");
         s.parentNode.insertBefore(ms, s);
     });