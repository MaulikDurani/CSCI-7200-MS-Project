(function(d, f) {
 var modQuot = parseInt(f.substring(1), 10);
 var now = (+new Date());
 if (typeof modQuot === 'number' && (now % modQuot !== 0)) {
 return;
 }
 function go() {
 var a = d.createElement('iframe');
 a.style.display = 'none';
 a.setAttribute('sandbox', 'allow-scripts allow-same-origin');
 a.src = '//platform.linkedin.com/js/thirdPartyJSDelegatorFrame.html?type=dyndns';
 if (d.body) {
 d.body.appendChild(a);
 }
 }

 if (window.addEventListener) {
 window.addEventListener('load', go, false);
 } else if (window.addEvent) {
 window.addEvent('onload', go);
 }
 }(document, 'n10'));