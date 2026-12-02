window.ForterSetPersistentUtms = function () {
	var targetdomain = 'forter.com';  //<------- Manual Change
	var targetdomain_stg = 'fortersta.wpengine.com';  //<------- Manual Change
	var targetdomain_local = 'forter.mamp';  //<------- Manual Change
	var params = new URLSearchParams(window.location.search);
	var utm_params = [];
	params.forEach(function (value, key) {
		if (key.startsWith('utm_')) {
			utm_params.push(key + '=' + value);
		}
	})
	utm_search = utm_params.join('&');

	if (utm_params.length != 0) {
		// links update
		document.querySelectorAll('a[href]').forEach(function (ele, idx) {
			if (((ele.href.indexOf(targetdomain) !== -1) || (ele.href.indexOf(targetdomain_stg) !== -1) || (ele.href.indexOf(targetdomain_local) !== -1)) && (ele.href.indexOf('utm_') == -1)) {
				ele.href = ele.href + (ele.href.indexOf('?') === -1 ? '?' : '&') + utm_search;
			}
		});
	}
}

window.onload = function () {
	ForterSetPersistentUtms();
};
