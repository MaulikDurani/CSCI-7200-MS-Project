(function () {
  var e;
  if (/^mobile\./.test(window.location.hostname)) {
    var vi2 = (document.cookie.match(/(?:^|;) *vi=([^;]*)/) || [])[1] || '',
      vi1 = (document.cookie.match(/(?:^|;) *nyt\.np\.vi=([^;]*)/) || [])[1] || '';
    e = /^b1/.test(vi2)   ? 'WP_ProjectVi&variant=vi'
      : /^z1/.test(vi2)   ? 'WP_ProjectVi&variant=0'
      : /^a2/.test(vi2)   ? 'WP_ProjectVi2&variant=hp-st'
      : /^b2/.test(vi2)   ? 'WP_ProjectVi2&variant=hp'
      : /^c2/.test(vi2)   ? 'WP_ProjectVi2&variant=st'
      : /^z2/.test(vi2)   ? 'WP_ProjectVi2&variant=0'
      : /^1\|/.test(vi1)  ? 'WP_ProjectVi&variant=vi'
      : /^2\|/.test(vi1)  ? 'WP_ProjectVi&variant=0'
                          : '';
  } else if (/^www\./.test(window.location.hostname)) {
    var vi = (document.cookie.match(/(?:^|;) *vi_www_hp=([^;]*)/) || [])[1] || '';
    e = /^a2/.test(vi)    ? 'WP_ProjectVi_www_hp&variant=hp-st'
      : /^b2/.test(vi)    ? 'WP_ProjectVi_www_hp&variant=hp'
      : /^c2/.test(vi)    ? 'WP_ProjectVi_www_hp&variant=st'
      : /^z2/.test(vi)    ? 'WP_ProjectVi_www_hp&variant=0'
                          : '';
  }
  if (e) {
    var x = new XMLHttpRequest();
    x.withCredentials = true;
    x.open('POST','//et.nytimes.com/');
    x.send('subject=ab-alloc&test=' + e + '&url=' + encodeURIComponent(window.location.href) + '&instant=1&skipAugment=true\n');
  }
})();