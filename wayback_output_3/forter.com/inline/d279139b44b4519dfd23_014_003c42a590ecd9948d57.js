document.arrive("#drift-frame-controller", function () {
			if (window.location !== window.parent.location) {
				document.querySelector("#drift-frame-controller").style.display = "none";
			}
		});