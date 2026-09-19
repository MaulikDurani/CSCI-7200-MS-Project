(function(d) {
 function go() {
 var a = d.createElement('iframe');
 a.style.display = 'none';
 a.setAttribute('sandbox', 'allow-scripts allow-same-origin');
 a.src = '//radar.cedexis.com/1/11326/radar/radar.html';
 if (d.body) {
 d.body.appendChild(a);
 }
 }

 if (window.addEventListener) {
 window.addEventListener('load', go, false);
 } else if (window.addEvent) {
 window.addEvent('onload', go);
 }
 }(document));