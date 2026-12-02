var target = document.querySelector(".e-hp-nav-item");
									var targetLink = document.querySelector(".e-hp-click-target");
									function fireSelect() {
										var targetURL = target.value + '?action=click&module=COVID&pgtype=Interactive&region=HomepageLink';
										targetLink.href = targetURL;
										targetLink.click();
									}
									target.addEventListener('change', fireSelect);