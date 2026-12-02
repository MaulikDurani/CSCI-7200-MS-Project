// initPage
$(document).ready(function(){
	initCustomForms();
	clearFormFields({
		clearInputs : true,
		clearTextareas : true,
		passwordFieldText : true,
		addClassFocus : "focus",
		filterClass : "default"
	});
	$('#imageMenu,').imagemenu({
		openWidth : 392
	});
	$('.tttCareer').imagemenu({
		openWidth : 392
	});	
	initGallery();
	initScrollGallerys();
	toolTip();
	footerDrop();
	tables();
	initAccordion("BODY");
	initAccordionBg("BODY");
	initCheckBoxes();
	if($('#BgImgB').length) initPageBg();
	if($('#QuickSearch_country').length) jobSearch();
	checkAnchor();
});
function checkAnchor() {
	var url=$(location).attr('href');
	var index=url.indexOf('#');
	if (index >= 0) {
  		 var anchor="a[name=" + url.substring(index+1) + "]";
  		 if (!$(anchor).parent().parent().parent().hasClass("active")) {
     			 $(anchor).parent().click();
   		}
	}
}
// Job search - populate dropdowns and fake DDL Divs with AJAX content 
// URL of source can be set in HTML page (var jobSearchSourceURL)
function jobSearch() {
	function fillQuickSearchEntries(data) {
		$.each(data, function(key, value){
			$('#QuickSearch_'+key+'Div').remove();
			$('#QuickSearch_'+key).html(value);
		});
		$('.loadInfo').hide();
		$('#QuickSearch select').customSelect();
		$('#QuickSearch fieldset').css('visibility','visible');
	}
	function getJobData() {
		jQuery.support.cors = true; // force cross-site scripting (as of jQuery 1.5, does not work with IE)
		$('#QuickSearch fieldset').css('visibility','hidden');
		$('.loadInfo').show();
		$('#QuickSearch select').removeClass('outtaHere');
		$.ajax({
		  type: 'POST',
		  url: jobSearchSourceURL,
		  data: $("#QuickSearch").serialize(),
		  cache: false,
		  error:function(xhr, status, errorThrown) {
                alert(errorThrown+'\n'+status+'\n'+xhr.statusText);
        	},
		  success: fillQuickSearchEntries,
		  dataType: 'json'
		});
	}
	$('#QuickSearch select').change(function() {
		getJobData();
	});
	getJobData();
};

// Background image slideshow
function initPageBg() {
	var i = 1;
	var speed = 5000;
	var fadetime = 1000;
	var sources = new Array();
	sources[0] = $('.BgImg IMG').attr('src');
	$('.BgImg A').each(function(index){
		sources[i] = $(this).attr('href');
		i++;
	});
	var i = 1;
	var cur = 0;
	function slidePageBGs() {
		if(cur==0) { 
			$('#BgImgA').fadeOut(fadetime);
			$('#BgImgB').attr('src', sources[i]).fadeIn(fadetime);
			cur = 1;
		}
		else { 
			$('#BgImgB').fadeOut(fadetime);
			$('#BgImgA').attr('src', sources[i]).fadeIn(fadetime);
			cur = 0;
		};
		i++;
		if (i == sources.length) i = 0;
		setTimeout(slidePageBGs,speed);
	}
	var timeoutBgImg = setTimeout(slidePageBGs,speed);
}
// Add zoom button to tables with scrolling, Add zebra striping to tables
function tables() {
	$('table.data').each(function() {
		_this = $(this);
		_this.find('tr:has(td)').filter(':odd').addClass('odd');
  		_this.find('tr:has(td)').filter(':even').addClass('even');
		if(_this.width()>_this.parent().width()) {
			_this.parent().parent().append('<div class="FullscreenBtn"><a href="javascript:;" class="buttonpopup">Tabelle vergr&ouml;&szlig;ern</a></div>');
		};
	})
}

function toolTip() {
	var duration = 1; // timings of displaying tooltips
	$('div.box-social li a').each(function() {
		_this = $(this);
		var toolTip = _this.parent().find('div.tooltip').hide();
		_this.hover(function() {
			if ($.browser.msie) {
				toolTip.show();
			} else {
				toolTip.stop().css({
					display : 'block',
					opacity : 0
				}).animate({
					opacity : 1
				}, duration);
			}

		}, function() {
			if ($.browser.msie) {
				toolTip.hide();
			} else {
				toolTip.stop().animate({
					opacity : 0
				}, duration);
			}

		})
	});
}

// footer drop init
function footerDrop() {
	var holder = $('#footer div.footer-inf');
	var link = $('a.recommend', holder);
	var drop = $('div.tooltip2', holder);

	link.click(function() {
		if (holder.hasClass('active-drop')) {
			holder.removeClass('active-drop');
		} else {
			holder.addClass('active-drop');
		}
		return false;
	})

	$('a.close', drop).click(function() {
		holder.removeClass('active-drop');
		return false;
	})

	$('body').click(function() {
		if (holder.hasClass('active-drop')) {
			holder.removeClass('active-drop');
		}
	})
}

// Accordion
// //////////////////////////////////////////////////////////////////////////////////////////////////////
// Takes "obj" (String) as selector to only init child accordions
function initAccordion(obj) {
	$(obj+' .block-title .form-info2').hide(); // hide dropdown filters
	$(obj+' .accordion .block-title h2').click(function() {
		$(this).parent().find('.form-info2').slideToggle('slow');
		$(this).parent().next().toggle('slow');
		$(this).parent().parent().toggleClass('active');
		$(this).parent().parent().removeClass('active1');
		return false;
	}).parent().next().hide();
	$(obj+' .accordion .active1 h2').click();	
};

function initAccordionBg(obj) {
	$(obj+' .accordionBg .block-title h2 a').click(function() {
		$(this).parent().parent().next().toggle('slow');
		$(this).parent().parent().parent().toggleClass('active');
		$(this).parent().parent().parent().removeClass('active1');
		return false;
	}).parent().parent().next().hide();
	$(obj+' .accordionBg .active1 h2 a').click();
};

// CheckBox All Select
// //////////////////////////////////////////////////////////////////////////////////
$(document).ready(function() {
	$('.SearchSuche INPUT').not('.checkall INPUT').click(function() {
		var curFS = $(this).closest("fieldset");
		var allOfThem = curFS.find("input").not('.checkall INPUT').length;
		var OnlyChecked = curFS.find("input:checked").not('.checkall INPUT').length;
		if (allOfThem == OnlyChecked) curFS.find(".checkall input").attr('checked', "checked");
		else curFS.find(".checkall input").removeAttr('checked');
	});	
	
	$('.checkall INPUT').click(function() {
		if($(this).closest(".checkall").find("INPUT:checked").length){
			$(this).closest("FIELDSET").find("INPUT:checkbox").not(this).attr('checked', 'checked');
		}
		else {
			$(this).closest("FIELDSET").find("INPUT:checkbox").not(this).removeAttr('checked');
		}
	});
});

// Product Menu Show/Hide
// //////////////////////////////////////////////////////////////////////////////////
$(document).ready(function() {
	$("a#ProductMain").click(function() {
		$("ul#ProdMenu").slideToggle("slow");
		$("#ProductMain").toggleClass("select");
		return false;
	});

});

// 2 face teaser show/hide
// //////////////////////////////////////////////////////////////////////////////////
function findPos(obj) {
	var curleft = curtop = 0;
	if (obj.offsetParent) {
		do {
			curleft += obj.offsetLeft;
			curtop += obj.offsetTop;
		} while (obj = obj.offsetParent);
	}
	return [ curleft, curtop ];
}

$(document).ready(function() {
	
	var dvState = [false,false,false];
	var map = ['.dv1', '.dv2', '.dv3'];
	
	function openDvSlider(num) {
		if (dvState[name]) {
			return;
		}
		$(".img"+(num+1)).stop(true);
		$(".img"+(num+1)).delay(200).animate({
			left : 234
		});
		dvState[name] = true;
	}
	
	function closeDvSlider(num) {
		if (!dvState[name]) {
			return;
		}
		$(".img"+(num+1)).stop(true);
		$(".img"+(num+1)).animate({
			left : 2
		});
		dvState[name] = false;
	}
	
	$('.dv1,.dv2,.dv3').each(function(index, el) {
		$(el).mousemove(function(e) {
			var pos = findPos($(el)[0]);
			var offsetx = e.clientX - pos[0];
			if (offsetx < 190 && offsetx > 0) {
				openDvSlider(index);
			} else if (offsetx > 190 || offsetx < 0) {
				closeDvSlider(index);
			}
		});
		
		$(el).hover(null, function() {
			closeDvSlider(index);
		});
	});
});
/* End Topthementeaser_IR */

// searchbox show/hide
// /////////////////////////////////////////////////////////////////////////////////////
$(document).ready(function() {
	$(".btn-link").mouseover(function() {
		if(typeof(timer) !== 'undefined')  window.clearTimeout(timer);
		if ($("#SearchBox").is(':hidden')) {
			$("#SearchBox").show();
		}
		else {
			$("#SearchBox").hide();
		}
		return false;
	});

	$('#SearchBox').click(function(e) {
		e.stopPropagation();
	});
	$(document).click(function() {
		$('#SearchBox').hide();
	});
	$("#SearchBox").mouseover(function(){
		if(typeof(timer) !== 'undefined')  window.clearTimeout(timer);
	}) 
	$("#SearchBox").mouseout(function(){
		if(typeof(timer) !== 'undefined')  window.clearTimeout(timer);
		timer = setTimeout(function(){$("#SearchBox, .ac_results").hide()},2000)
	});

});

// Auto Suggest
// ///////////////////////////////////////////////////////////////////////////////////////
$().ready(
		function() {

			function log(event, data, formatted) {
				$("<li>").html(!data ? "No match!" : "Selected: " + formatted)
						.appendTo("#result");
			}

			function formatItem(row) {
				return row[0] + " (<strong>id: " + row[1] + "</strong>)";
			}
			function formatResult(row) {
				return row[0].replace(/(<.+?>)/gi, '');
			}

			$("#suggest1").autocomplete( suggestion_data );

		});

// scrolling init ///////////////////////////////////////////////////////////////////////////////
function initScrollGallerys() {
	// Karussellteaser
	$('div.box-gallery-1').each(function() {
		var carousel = jQuery('.gallery-info > ul', this), 
		prev = jQuery('.link-prev', this), 
		next = jQuery('.link-next', this);
		carousel.carouFredSel({
			width : 463,
			prev : prev,
			next : next,
			auto : false,
			scroll : 1
		})
	});
	// Themendossiers
	$('div.dossier').each(function() {
		var carousel = jQuery('.gallery-inf > ul', this), 
		prev = jQuery('.link-prev', this), 
		next = jQuery('.link-next', this);
		carousel.carouFredSel({
			width : 355,
			prev : prev,
			next : next,
			auto : false,
			padding : 0,
			scroll : 1
		})
	});
	$('div.gallery').scrollGallery({
		sliderHolder : 'div.gallery-inf',
		slider : '>ul',
		slides : '>li',
		btnPrev : 'a.link-prev',
		btnNext : 'a.link-next',
		activeClass : 'active',
		step : 1
	});
}

// initGallery
function initGallery() {
	// Konzern
	jQuery('.visual').scrollGallery({
		sliderHolder : '.G1 .gallery-inf',
		btnPrev : '.G1 a.link-prev',
		btnNext : '.G1 a.link-next',
		curNum : '.G1 .scur-num',
		allNum : '.G1 .sall-num',
		circleSlide : false,
		autoRotation : false,
		switchTime : 5000,
		duration : 650,
		playButton : '.arrow'
	})
	// Verantwortung
	jQuery('.visual .G2').fadeGallery({
		slideElements : '.gallery-inf > ul > li',
		pagerLinks : '.swicher > li',
		autoRotation : true,
		switchTime : 5000,
		duration : 650
	})
}

// scrolling gallery plugin
jQuery.fn.scrollGallery = function(_options) {
	var _options = jQuery.extend({
		sliderHolder : '>div',
		slider : '>ul',
		slides : '>li',
		pagerLinks : 'div.pager a',
		btnPrev : 'a.link-prev',
		btnNext : 'a.link-next',
		activeClass : 'active',
		disabledPrevClass : 'prev-disabled',
		disabledNextClass : 'next-disabled',
		generatePagination : 'div.pg-holder',
		curNum : 'em.scur-num',
		allNum : 'em.sall-num',
		circleSlide : false,
		pauseClass : 'gallery-paused',
		pauseButton : 'none',
		playButton : 'none',
		pauseOnHover : true,
		autoRotation : false,
		stopAfterClick : false,
		switchTime : 5000,
		duration : 650,
		easing : 'swing',
		event : 'click',
		splitCount : false,
		afterInit : false,
		vertical : false,
		step : false
	}, _options);

	return this.each(function() {
		// gallery options
		var _this = jQuery(this);
		var _sliderHolder = jQuery(_options.sliderHolder, _this);
		var _slider = jQuery(_options.slider, _sliderHolder);
		var _slides = jQuery(_options.slides, _slider);
		var _btnPrev = jQuery(_options.btnPrev, _this);
		var _btnNext = jQuery(_options.btnNext, _this);
		var _pagerLinks = jQuery(_options.pagerLinks, _this);
		var _generatePagination = jQuery(_options.generatePagination, _this);
		var _curNum = jQuery(_options.curNum, _this);
		var _allNum = jQuery(_options.allNum, _this);
		var _pauseButton = jQuery(_options.pauseButton, _this);
		var _playButton = jQuery(_options.playButton, _this);
		var _pauseOnHover = _options.pauseOnHover;
		var _pauseClass = _options.pauseClass;
		var _autoRotation = _options.autoRotation;
		var _activeClass = _options.activeClass;
		var _disabledPrevClass = _options.disabledPrevClass;
		var _disabledNextClass = _options.disabledNextClass;
		var _easing = _options.easing;
		var _duration = _options.duration;
		var _switchTime = _options.switchTime;
		var _controlEvent = _options.event;
		var _step = _options.step;
		var _vertical = _options.vertical;
		var _circleSlide = _options.circleSlide;
		var _stopAfterClick = _options.stopAfterClick;
		var _afterInit = _options.afterInit;
		var _splitCount = _options.splitCount;

		// gallery init
		if (!_slides.length)
			return;

		if (_splitCount) {
			var curStep = 0;
			var newSlide = $('<slide>').addClass('split-slide');
			_slides.each(function() {
				newSlide.append(this);
				curStep++;
				if (curStep > _splitCount - 1) {
					curStep = 0;
					_slider.append(newSlide);
					newSlide = $('<slide>').addClass('split-slide');
				}
			});
			if (curStep)
				_slider.append(newSlide);
			_slides = _slider.children();
		}

		var _currentStep = 0;
		var _sumWidth = 0;
		var _sumHeight = 0;
		var _hover = false;
		var _stepWidth;
		var _stepHeight;
		var _stepCount;
		var _offset;
		var _timer;

		_slides.each(function() {
			_sumWidth += $(this).outerWidth(true);
			_sumHeight += $(this).outerHeight(true);
		});

		if (!_autoRotation)
			_this.addClass(_pauseClass);
		else
			_this.removeClass(_pauseClass);

		// calculate gallery offset
		function recalcOffsets() {
			if (_vertical) {
				if (_step) {
					_stepHeight = _slides.eq(_currentStep).outerHeight(true);
					_stepCount = Math
							.ceil((_sumHeight - _sliderHolder.height())
									/ _stepHeight) + 1;
					_offset = -_stepHeight * _currentStep;
				} else {
					_stepHeight = _sliderHolder.height();
					_stepCount = Math.ceil(_sumHeight / _stepHeight);
					_offset = -_stepHeight * _currentStep;
					if (_offset < _stepHeight - _sumHeight)
						_offset = _stepHeight - _sumHeight;
				}
			} else {
				if (_step) {
					_stepWidth = _slides.eq(_currentStep).outerWidth(true)
							* _step;
					_stepCount = Math.ceil((_sumWidth - _sliderHolder.width())
							/ _stepWidth) + 1;
					_offset = -_stepWidth * _currentStep;
					if (_offset < _sliderHolder.width() - _sumWidth)
						_offset = _sliderHolder.width() - _sumWidth;
				} else {
					_stepWidth = _sliderHolder.width();
					_stepCount = Math.ceil(_sumWidth / _stepWidth);
					_offset = -_stepWidth * _currentStep;
					if (_offset < _stepWidth - _sumWidth)
						_offset = _stepWidth - _sumWidth;
				}
			}
		}

		// gallery control
		if (_btnPrev.length) {
			_btnPrev.bind(_controlEvent, function() {
				if (_stopAfterClick)
					stopAutoSlide();
				prevSlide();
				return false;
			});
		}
		if (_btnNext.length) {
			_btnNext.bind(_controlEvent, function() {
				if (_stopAfterClick)
					stopAutoSlide();
				nextSlide();
				return false;
			});
		}
		if (_generatePagination.length) {
			_generatePagination.empty();
			recalcOffsets();
			var _list = $('<ul />');
			for ( var i = 0; i < _stepCount; i++)
				$('<li><a href="#">' + (i + 1) + '</a></li>').appendTo(_list);
			_list.appendTo(_generatePagination);
			_pagerLinks = _list.children();
		}
		if (_pagerLinks.length) {
			_pagerLinks.each(function(_ind) {
				jQuery(this).bind(_controlEvent, function() {
					if (_currentStep != _ind) {
						if (_stopAfterClick)
							stopAutoSlide();
						_currentStep = _ind;
						switchSlide();
					}
					return false;
				});
			});
		}

		// gallery animation
		function prevSlide() {
			recalcOffsets();
			if (_currentStep > 0)
				_currentStep--;
			else if (_circleSlide)
				_currentStep = _stepCount - 1;
			switchSlide();
		}
		function nextSlide() {
			recalcOffsets();
			if (_currentStep < _stepCount - 1)
				_currentStep++;
			else if (_circleSlide)
				_currentStep = 0;
			switchSlide();
		}
		function refreshStatus() {
			if (_pagerLinks.length)
				_pagerLinks.removeClass(_activeClass).eq(_currentStep)
						.addClass(_activeClass);
			if (!_circleSlide) {
				_btnPrev.removeClass(_disabledPrevClass);
				_btnNext.removeClass(_disabledNextClass);
				if (_currentStep == 0) {
					if (!_autoRotation)
						_this.addClass(_pauseClass);
					_btnPrev.addClass(_disabledPrevClass);
					_btnNext.addClass(_disabledNextClass);
				}
				if (_currentStep == _stepCount - 1)
					_btnNext.addClass(_disabledNextClass);
			}
			if (_curNum.length)
				_curNum.text(_currentStep);
			if (_allNum.length)
				_allNum.text(_stepCount - 1);
		}
		function switchSlide() {
			recalcOffsets();
			if (_vertical)
				_slider.animate({
					marginTop : _offset
				}, {
					duration : _duration,
					queue : false,
					easing : _easing
				});
			else
				_slider.animate({
					marginLeft : _offset
				}, {
					duration : _duration,
					queue : false,
					easing : _easing
				});
			refreshStatus();
			autoSlide();
		}

		// autoslide function
		function stopAutoSlide() {
			if (_timer)
				clearTimeout(_timer);
			_this.addClass(_pauseClass);
			_autoRotation = false;
		}
		function autoSlide() {
			if (!_autoRotation || _hover)
				return;
			if (_timer)
				clearTimeout(_timer);
			_timer = setTimeout(nextSlide, _switchTime + _duration);
		}
		if (_pauseOnHover) {
			_this.hover(function() {
				_hover = true;
				if (_timer)
					clearTimeout(_timer);
			}, function() {
				_hover = false;
				autoSlide();
			});
		}
		recalcOffsets();
		refreshStatus();
		autoSlide();

		// pause button
		if (_pauseButton.length) {
			_pauseButton.click(function() {
				if (_this.hasClass(_pauseClass)) {
					_this.removeClass(_pauseClass);
					_autoRotation = true;
					autoSlide();
				} else {
					_this.addClass(_pauseClass);
					stopAutoSlide();
				}
				return false;
			});
		}
		// play button
		if (_playButton.length) {
			_playButton.click(function() {
				nextSlide();
				_this.removeClass(_pauseClass);
				return false;
			});
		}

		if (_afterInit && typeof _afterInit === 'function')
			_afterInit(_this, _slides);
	});
}
// slideshow plugin
jQuery.fn.fadeGallery = function(_options) {
	var _options = jQuery.extend({
		slideElements : 'div.slideset > div',
		pagerLinks : 'div.pager a',
		btnNext : 'a.next',
		btnPrev : 'a.prev',
		btnPlayPause : 'a.play-pause',
		btnPlay : 'a.play',
		btnPause : 'a.pause',
		pausedClass : 'paused',
		disabledPrevClass : 'prev-disabled',
		disabledNextClass : 'next-disabled',
		playClass : 'playing',
		activeClass : 'active',
		loadingClass : 'ajax-loading',
		loadedClass : 'slide-loaded',
		dynamicImageLoad : false,
		dynamicImageLoadAttr : 'alt',
		currentNum : false,
		allNum : false,
		startSlide : null,
		noCircle : false,
		pauseOnHover : true,
		autoRotation : false,
		autoHeight : false,
		onBeforeFade : false,
		onAfterFade : false,
		onChange : false,
		disableWhileAnimating : false,
		switchTime : 5000,
		duration : 650,
		event : 'click'
	}, _options);

	return this
			.each(function() {
				// gallery options
				if (this.slideshowInit)
					return;
				else
					this.slideshowInit;
				var _this = jQuery(this);
				var _slides = jQuery(_options.slideElements, _this);
				var _pagerLinks = jQuery(_options.pagerLinks, _this);
				var _btnPrev = jQuery(_options.btnPrev, _this);
				var _btnNext = jQuery(_options.btnNext, _this);
				var _btnPlayPause = jQuery(_options.btnPlayPause, _this);
				var _btnPause = jQuery(_options.btnPause, _this);
				var _btnPlay = jQuery(_options.btnPlay, _this);
				var _pauseOnHover = _options.pauseOnHover;
				var _dynamicImageLoad = _options.dynamicImageLoad;
				var _dynamicImageLoadAttr = _options.dynamicImageLoadAttr;
				var _autoRotation = _options.autoRotation;
				var _activeClass = _options.activeClass;
				var _loadingClass = _options.loadingClass;
				var _loadedClass = _options.loadedClass;
				var _disabledNextClass = _options.disabledNextClass;
				var _disabledPrevClass = _options.disabledPrevClass;
				var _pausedClass = _options.pausedClass;
				var _playClass = _options.playClass;
				var _autoHeight = _options.autoHeight;
				var _duration = _options.duration;
				var _switchTime = _options.switchTime;
				var _controlEvent = _options.event;
				var _currentNum = (_options.currentNum ? jQuery(
						_options.currentNum, _this) : false);
				var _allNum = (_options.allNum ? jQuery(_options.allNum, _this)
						: false);
				var _startSlide = _options.startSlide;
				var _noCycle = _options.noCircle;
				var _onChange = _options.onChange;
				var _onBeforeFade = _options.onBeforeFade;
				var _onAfterFade = _options.onAfterFade;
				var _disableWhileAnimating = _options.disableWhileAnimating;

				// gallery init
				var _anim = false;
				var _hover = false;
				var _prevIndex = 0;
				var _currentIndex = 0;
				var _slideCount = _slides.length;
				var _timer;
				if (_slideCount < 2)
					return;

				_prevIndex = _slides.index(_slides.filter('.' + _activeClass));
				if (_prevIndex < 0)
					_prevIndex = _currentIndex = 0;
				else
					_currentIndex = _prevIndex;
				if (_startSlide != null) {
					if (_startSlide == 'random')
						_prevIndex = _currentIndex = Math.floor(Math.random()
								* _slideCount);
					else
						_prevIndex = _currentIndex = parseInt(_startSlide);
				}
				_slides.hide().eq(_currentIndex).show();
				if (_autoRotation)
					_this.removeClass(_pausedClass).addClass(_playClass);
				else
					_this.removeClass(_playClass).addClass(_pausedClass);
				if (_autoHeight)
					_slides.eq(_currentIndex).parent().css({
						height : _slides.eq(_currentIndex).outerHeight(true)
					});

				// gallery control
				if (_btnPrev.length) {
					_btnPrev.bind(_controlEvent, function() {
						prevSlide();
						return false;
					});
				}
				if (_btnNext.length) {
					_btnNext.bind(_controlEvent, function() {
						nextSlide();
						return false;
					});
				}
				if (_pagerLinks.length) {
					_pagerLinks.each(function(_ind) {
						jQuery(this).bind(_controlEvent, function() {
							if (_currentIndex != _ind) {
								if (_disableWhileAnimating && _anim)
									return;
								_prevIndex = _currentIndex;
								_currentIndex = _ind;
								switchSlide();
							}
							return false;
						});
					});
				}

				// play pause section
				if (_btnPlayPause.length) {
					_btnPlayPause.bind(_controlEvent, function() {
						if (_this.hasClass(_pausedClass)) {
							_this.removeClass(_pausedClass)
									.addClass(_playClass);
							_autoRotation = true;
							autoSlide();
						} else {
							_autoRotation = false;
							if (_timer)
								clearTimeout(_timer);
							_this.removeClass(_playClass)
									.addClass(_pausedClass);
						}
						return false;
					});
				}
				if (_btnPlay.length) {
					_btnPlay.bind(_controlEvent, function() {
						_this.removeClass(_pausedClass).addClass(_playClass);
						_autoRotation = true;
						autoSlide();
						return false;
					});
				}
				if (_btnPause.length) {
					_btnPause.bind(_controlEvent, function() {
						_autoRotation = false;
						if (_timer)
							clearTimeout(_timer);
						_this.removeClass(_playClass).addClass(_pausedClass);
						return false;
					});
				}

				// dynamic image loading (swap from ATTRIBUTE)
				function loadSlide(slide) {
					if (!slide.hasClass(_loadingClass)
							&& !slide.hasClass(_loadedClass)) {
						var images = slide.find(_dynamicImageLoad) // pass
																	// selector
																	// here
						var imagesCount = images.length;
						if (imagesCount) {
							slide.addClass(_loadingClass);
							images
									.each(
											function() {
												var img = this;
												img.onload = function() {
													img.loaded = true;
													img.onload = null;
													setTimeout(reCalc,
															_duration);
												}
												img
														.setAttribute(
																'src',
																img
																		.getAttribute(_dynamicImageLoadAttr));
												img.setAttribute(
														_dynamicImageLoadAttr,
														'');
											}).css({
										opacity : 0
									});

							function reCalc() {
								var cnt = 0;
								images.each(function() {
									if (this.loaded)
										cnt++;
								});
								if (cnt == imagesCount) {
									slide.removeClass(_loadingClass);
									images
											.animate(
													{
														opacity : 1
													},
													{
														duration : _duration,
														complete : function() {
															if (jQuery.browser.msie
																	&& jQuery.browser.version < 9)
																jQuery(this)
																		.css(
																				{
																					opacity : 'auto'
																				})
														}
													});
									slide.addClass(_loadedClass)
								}
							}
						}
					}
				}

				// gallery animation
				function prevSlide() {
					if (_disableWhileAnimating && _anim)
						return;
					_prevIndex = _currentIndex;
					if (_currentIndex > 0)
						_currentIndex--;
					else {
						if (_noCycle)
							return;
						else
							_currentIndex = _slideCount - 1;
					}
					switchSlide();
				}
				function nextSlide() {
					if (_disableWhileAnimating && _anim)
						return;
					_prevIndex = _currentIndex;
					if (_currentIndex < _slideCount - 1)
						_currentIndex++;
					else {
						if (_noCycle)
							return;
						else
							_currentIndex = 0;
					}
					switchSlide();
				}
				function refreshStatus() {
					if (_dynamicImageLoad)
						loadSlide(_slides.eq(_currentIndex));
					if (_pagerLinks.length)
						_pagerLinks.removeClass(_activeClass).eq(_currentIndex)
								.addClass(_activeClass);
					if (_currentNum)
						_currentNum.text(_currentIndex + 1);
					if (_allNum)
						_allNum.text(_slideCount);
					_slides.eq(_prevIndex).removeClass(_activeClass);
					_slides.eq(_currentIndex).addClass(_activeClass);
					if (_noCycle) {
						if (_btnPrev.length) {
							if (_currentIndex == 0)
								_btnPrev.addClass(_disabledPrevClass);
							else
								_btnPrev.removeClass(_disabledPrevClass);
						}
						if (_btnNext.length) {
							if (_currentIndex == _slideCount - 1)
								_btnNext.addClass(_disabledNextClass);
							else
								_btnNext.removeClass(_disabledNextClass);
						}
					}
					if (typeof _onChange === 'function') {
						_onChange(_this, _slides, _prevIndex, _currentIndex);
					}
				}
				function switchSlide() {
					_anim = true;
					if (typeof _onBeforeFade === 'function')
						_onBeforeFade(_this, _slides, _prevIndex, _currentIndex);
					_slides.eq(_prevIndex).fadeOut(_duration, function() {
						_anim = false;
					});
					_slides.eq(_currentIndex).fadeIn(
							_duration,
							function() {
								if (typeof _onAfterFade === 'function')
									_onAfterFade(_this, _slides, _prevIndex,
											_currentIndex);
							});
					if (_autoHeight)
						_slides.eq(_currentIndex).parent().animate(
								{
									height : _slides.eq(_currentIndex)
											.outerHeight(true)
								}, {
									duration : _duration,
									queue : false
								});
					refreshStatus();
					autoSlide();
				}

				// autoslide function
				function autoSlide() {
					if (!_autoRotation || _hover)
						return;
					if (_timer)
						clearTimeout(_timer);
					_timer = setTimeout(nextSlide, _switchTime + _duration);
				}
				if (_pauseOnHover) {
					_this.hover(function() {
						_hover = true;
						if (_timer)
							clearTimeout(_timer);
					}, function() {
						_hover = false;
						autoSlide();
					});
				}
				refreshStatus();
				autoSlide();
			});
}

// Forms
// //////////////////////////////////////////////////////////////////////////////////////////////////////
function clearFormFields(o) {
	if (o.clearInputs == null)
		o.clearInputs = true;
	if (o.clearTextareas == null)
		o.clearTextareas = true;
	if (o.passwordFieldText == null)
		o.passwordFieldText = false;
	if (o.addClassFocus == null)
		o.addClassFocus = false;
	if (!o.filter)
		o.filter = "default";
	if (o.clearInputs) {
		var inputs = document.getElementsByTagName("input");
		for ( var i = 0; i < inputs.length; i++) {
			if ((inputs[i].type == "text" || inputs[i].type == "password")
					&& inputs[i].className.indexOf(o.filterClass)) {
				inputs[i].valueHtml = inputs[i].value;
				inputs[i].onfocus = function() {
					if (this.valueHtml == this.value)
						this.value = "";
					if (this.fake) {
						inputsSwap(this, this.previousSibling);
						this.previousSibling.focus();
					}
					if (o.addClassFocus && !this.fake) {
						this.className += " " + o.addClassFocus;
						this.parentNode.className += " parent-"
								+ o.addClassFocus;
					}
				}
				inputs[i].onblur = function() {
					if (this.value == "") {
						this.value = this.valueHtml;
						if (o.passwordFieldText && this.type == "password")
							inputsSwap(this, this.nextSibling);
					}
					if (o.addClassFocus) {
						this.className = this.className.replace(
								o.addClassFocus, "");
						this.parentNode.className = this.parentNode.className
								.replace("parent-" + o.addClassFocus, "");
					}
				}
				if (o.passwordFieldText && inputs[i].type == "password") {
					var fakeInput = document.createElement("input");
					fakeInput.type = "text";
					fakeInput.value = inputs[i].value;
					fakeInput.className = inputs[i].className;
					fakeInput.fake = true;
					inputs[i].parentNode.insertBefore(fakeInput,
							inputs[i].nextSibling);
					inputsSwap(inputs[i], null);
				}
			}
		}
	}
	if (o.clearTextareas) {
		var textareas = document.getElementsByTagName("textarea");
		for ( var i = 0; i < textareas.length; i++) {
			if (textareas[i].className.indexOf(o.filterClass)) {
				textareas[i].valueHtml = textareas[i].value;
				textareas[i].onfocus = function() {
					if (this.value == this.valueHtml)
						this.value = "";
					if (o.addClassFocus) {
						this.className += " " + o.addClassFocus;
						this.parentNode.className += " parent-"
								+ o.addClassFocus;
					}
				}
				textareas[i].onblur = function() {
					if (this.value == "")
						this.value = this.valueHtml;
					if (o.addClassFocus) {
						this.className = this.className.replace(
								o.addClassFocus, "");
						this.parentNode.className = this.parentNode.className
								.replace("parent-" + o.addClassFocus, "");
					}
				}
			}
		}
	}
	function inputsSwap(el, el2) {
		if (el)
			el.style.display = "none";
		if (el2)
			el2.style.display = "inline";
	}
};

/**
 * jQuery Log Fast & safe logging in Firebug console
 * 
 * @param mixed -
 *            as many parameters as needed
 * @return void
 * 
 * @url http://plugins.jquery.com/project/jQueryLog
 * @author Amal Samally [amal.samally(at)gmail.com]
 * @version 1.0
 * @example: $.log(someObj, someVar); $.log("%s is %d years old.", "Bob", 42);
 *           $('div.someClass').log().hide();
 */
;
(function(a) {
	a.log = function() {
		if (window.console && window.console.log) {
			console.log.apply(window.console, arguments)
		}
	};
	a.fn.log = function() {
		a.log(this);
		return this
	}
})(jQuery);

/*
 * ! jQuery UI 1.8.6
 * 
 * Copyright 2010, AUTHORS.txt (http://jqueryui.com/about) Dual licensed under
 * the MIT or GPL Version 2 licenses. http://jquery.org/license
 * 
 * http://docs.jquery.com/UI
 */
;
(function(c, j) {
	function k(a) {
		return !c(a).parents().andSelf().filter(
				function() {
					return c.curCSS(this, "visibility") === "hidden"
							|| c.expr.filters.hidden(this)
				}).length
	}
	c.ui = c.ui || {};
	if (!c.ui.version) {
		c.extend(c.ui, {
			version : "1.8.6",
			keyCode : {
				ALT : 18,
				BACKSPACE : 8,
				CAPS_LOCK : 20,
				COMMA : 188,
				COMMAND : 91,
				COMMAND_LEFT : 91,
				COMMAND_RIGHT : 93,
				CONTROL : 17,
				DELETE : 46,
				DOWN : 40,
				END : 35,
				ENTER : 13,
				ESCAPE : 27,
				HOME : 36,
				INSERT : 45,
				LEFT : 37,
				MENU : 93,
				NUMPAD_ADD : 107,
				NUMPAD_DECIMAL : 110,
				NUMPAD_DIVIDE : 111,
				NUMPAD_ENTER : 108,
				NUMPAD_MULTIPLY : 106,
				NUMPAD_SUBTRACT : 109,
				PAGE_DOWN : 34,
				PAGE_UP : 33,
				PERIOD : 190,
				RIGHT : 39,
				SHIFT : 16,
				SPACE : 32,
				TAB : 9,
				UP : 38,
				WINDOWS : 91
			}
		});
		c.fn
				.extend({
					_focus : c.fn.focus,
					focus : function(a, b) {
						return typeof a === "number" ? this.each(function() {
							var d = this;
							setTimeout(function() {
								c(d).focus();
								b && b.call(d)
							}, a)
						}) : this._focus.apply(this, arguments)
					},
					scrollParent : function() {
						var a;
						a = c.browser.msie
								&& /(static|relative)/.test(this
										.css("position"))
								|| /absolute/.test(this.css("position")) ? this
								.parents()
								.filter(
										function() {
											return /(relative|absolute|fixed)/
													.test(c.curCSS(this,
															"position", 1))
													&& /(auto|scroll)/
															.test(c.curCSS(
																	this,
																	"overflow",
																	1)
																	+ c
																			.curCSS(
																					this,
																					"overflow-y",
																					1)
																	+ c
																			.curCSS(
																					this,
																					"overflow-x",
																					1))
										}).eq(0)
								: this
										.parents()
										.filter(
												function() {
													return /(auto|scroll)/
															.test(c.curCSS(
																	this,
																	"overflow",
																	1)
																	+ c
																			.curCSS(
																					this,
																					"overflow-y",
																					1)
																	+ c
																			.curCSS(
																					this,
																					"overflow-x",
																					1))
												}).eq(0);
						return /fixed/.test(this.css("position")) || !a.length ? c(document)
								: a
					},
					zIndex : function(a) {
						if (a !== j)
							return this.css("zIndex", a);
						if (this.length) {
							a = c(this[0]);
							for ( var b; a.length && a[0] !== document;) {
								b = a.css("position");
								if (b === "absolute" || b === "relative"
										|| b === "fixed") {
									b = parseInt(a.css("zIndex"), 10);
									if (!isNaN(b) && b !== 0)
										return b
								}
								a = a.parent()
							}
						}
						return 0
					},
					disableSelection : function() {
						return this.bind((c.support.selectstart ? "selectstart"
								: "mousedown")
								+ ".ui-disableSelection", function(a) {
							a.preventDefault()
						})
					},
					enableSelection : function() {
						return this.unbind(".ui-disableSelection")
					}
				});
		c.each([ "Width", "Height" ],
				function(a, b) {
					function d(f, g, l, m) {
						c.each(e,
								function() {
									g -= parseFloat(c.curCSS(f, "padding"
											+ this, true)) || 0;
									if (l)
										g -= parseFloat(c.curCSS(f, "border"
												+ this + "Width", true)) || 0;
									if (m)
										g -= parseFloat(c.curCSS(f, "margin"
												+ this, true)) || 0
								});
						return g
					}
					var e = b === "Width" ? [ "Left", "Right" ] : [ "Top",
							"Bottom" ], h = b.toLowerCase(), i = {
						innerWidth : c.fn.innerWidth,
						innerHeight : c.fn.innerHeight,
						outerWidth : c.fn.outerWidth,
						outerHeight : c.fn.outerHeight
					};
					c.fn["inner" + b] = function(f) {
						if (f === j)
							return i["inner" + b].call(this);
						return this.each(function() {
							c(this).css(h, d(this, f) + "px")
						})
					};
					c.fn["outer" + b] = function(f, g) {
						if (typeof f !== "number")
							return i["outer" + b].call(this, f);
						return this.each(function() {
							c(this).css(h, d(this, f, true, g) + "px")
						})
					}
				});
		c
				.extend(
						c.expr[":"],
						{
							data : function(a, b, d) {
								return !!c.data(a, d[3])
							},
							focusable : function(a) {
								var b = a.nodeName.toLowerCase(), d = c.attr(a,
										"tabindex");
								if ("area" === b) {
									b = a.parentNode;
									d = b.name;
									if (!a.href
											|| !d
											|| b.nodeName.toLowerCase() !== "map")
										return false;
									a = c("img[usemap=#" + d + "]")[0];
									return !!a && k(a)
								}
								return (/input|select|textarea|button|object/
										.test(b) ? !a.disabled
										: "a" == b ? a.href || !isNaN(d)
												: !isNaN(d))
										&& k(a)
							},
							tabbable : function(a) {
								var b = c.attr(a, "tabindex");
								return (isNaN(b) || b >= 0)
										&& c(a).is(":focusable")
							}
						});
		c(function() {
			var a = document.body, b = a.appendChild(b = document
					.createElement("div"));
			c.extend(b.style, {
				minHeight : "100px",
				height : "auto",
				padding : 0,
				borderWidth : 0
			});
			c.support.minHeight = b.offsetHeight === 100;
			c.support.selectstart = "onselectstart" in b;
			a.removeChild(b).style.display = "none"
		});
		c.extend(c.ui, {
			plugin : {
				add : function(a, b, d) {
					a = c.ui[a].prototype;
					for ( var e in d) {
						a.plugins[e] = a.plugins[e] || [];
						a.plugins[e].push([ b, d[e] ])
					}
				},
				call : function(a, b, d) {
					if ((b = a.plugins[b]) && a.element[0].parentNode)
						for ( var e = 0; e < b.length; e++)
							a.options[b[e][0]] && b[e][1].apply(a.element, d)
				}
			},
			contains : function(a, b) {
				return document.compareDocumentPosition ? a
						.compareDocumentPosition(b) & 16 : a !== b
						&& a.contains(b)
			},
			hasScroll : function(a, b) {
				if (c(a).css("overflow") === "hidden")
					return false;
				b = b && b === "left" ? "scrollLeft" : "scrollTop";
				var d = false;
				if (a[b] > 0)
					return true;
				a[b] = 1;
				d = a[b] > 0;
				a[b] = 0;
				return d
			},
			isOverAxis : function(a, b, d) {
				return a > b && a < b + d
			},
			isOver : function(a, b, d, e, h, i) {
				return c.ui.isOverAxis(a, d, h) && c.ui.isOverAxis(b, e, i)
			}
		})
	}
})(jQuery);

/*
 * ! jQuery UI Widget 1.8.6
 * 
 * Copyright 2010, AUTHORS.txt (http://jqueryui.com/about) Dual licensed under
 * the MIT or GPL Version 2 licenses. http://jquery.org/license
 * 
 * http://docs.jquery.com/UI/Widget
 */
;
(function(b, j) {
	if (b.cleanData) {
		var k = b.cleanData;
		b.cleanData = function(a) {
			for ( var c = 0, d; (d = a[c]) != null; c++)
				b(d).triggerHandler("remove");
			k(a)
		}
	} else {
		var l = b.fn.remove;
		b.fn.remove = function(a, c) {
			return this.each(function() {
				if (!c)
					if (!a || b.filter(a, [ this ]).length)
						b("*", this).add([ this ]).each(function() {
							b(this).triggerHandler("remove")
						});
				return l.call(b(this), a, c)
			})
		}
	}
	b.widget = function(a, c, d) {
		var e = a.split(".")[0], f;
		a = a.split(".")[1];
		f = e + "-" + a;
		if (!d) {
			d = c;
			c = b.Widget
		}
		b.expr[":"][f] = function(h) {
			return !!b.data(h, a)
		};
		b[e] = b[e] || {};
		b[e][a] = function(h, g) {
			arguments.length && this._createWidget(h, g)
		};
		c = new c;
		c.options = b.extend(true, {}, c.options);
		b[e][a].prototype = b.extend(true, c, {
			namespace : e,
			widgetName : a,
			widgetEventPrefix : b[e][a].prototype.widgetEventPrefix || a,
			widgetBaseClass : f
		}, d);
		b.widget.bridge(a, b[e][a])
	};
	b.widget.bridge = function(a, c) {
		b.fn[a] = function(d) {
			var e = typeof d === "string", f = Array.prototype.slice.call(
					arguments, 1), h = this;
			d = !e && f.length ? b.extend.apply(null, [ true, d ].concat(f))
					: d;
			if (e && d.charAt(0) === "_")
				return h;
			e ? this.each(function() {
				var g = b.data(this, a), i = g && b.isFunction(g[d]) ? g[d]
						.apply(g, f) : g;
				if (i !== g && i !== j) {
					h = i;
					return false
				}
			}) : this.each(function() {
				var g = b.data(this, a);
				g ? g.option(d || {})._init() : b.data(this, a, new c(d, this))
			});
			return h
		}
	};
	b.Widget = function(a, c) {
		arguments.length && this._createWidget(a, c)
	};
	b.Widget.prototype = {
		widgetName : "widget",
		widgetEventPrefix : "",
		options : {
			disabled : false
		},
		_createWidget : function(a, c) {
			b.data(c, this.widgetName, this);
			this.element = b(c);
			this.options = b.extend(true, {}, this.options, this
					._getCreateOptions(), a);
			var d = this;
			this.element.bind("remove." + this.widgetName, function() {
				d.destroy()
			});
			this._create();
			this._trigger("create");
			this._init()
		},
		_getCreateOptions : function() {
			return b.metadata
					&& b.metadata.get(this.element[0])[this.widgetName]
		},
		_create : function() {
		},
		_init : function() {
		},
		destroy : function() {
			this.element.unbind("." + this.widgetName).removeData(
					this.widgetName);
			this.widget().unbind("." + this.widgetName).removeAttr(
					"aria-disabled").removeClass(
					this.widgetBaseClass + "-disabled ui-state-disabled")
		},
		widget : function() {
			return this.element
		},
		option : function(a, c) {
			var d = a;
			if (arguments.length === 0)
				return b.extend({}, this.options);
			if (typeof a === "string") {
				if (c === j)
					return this.options[a];
				d = {};
				d[a] = c
			}
			this._setOptions(d);
			return this
		},
		_setOptions : function(a) {
			var c = this;
			b.each(a, function(d, e) {
				c._setOption(d, e)
			});
			return this
		},
		_setOption : function(a, c) {
			this.options[a] = c;
			if (a === "disabled")
				this.widget()[c ? "addClass" : "removeClass"](
						this.widgetBaseClass + "-disabled ui-state-disabled")
						.attr("aria-disabled", c);
			return this
		},
		enable : function() {
			return this._setOption("disabled", false)
		},
		disable : function() {
			return this._setOption("disabled", true)
		},
		_trigger : function(a, c, d) {
			var e = this.options[a];
			c = b.Event(c);
			c.type = (a === this.widgetEventPrefix ? a : this.widgetEventPrefix
					+ a).toLowerCase();
			d = d || {};
			if (c.originalEvent) {
				a = b.event.props.length;
				for ( var f; a;) {
					f = b.event.props[--a];
					c[f] = c.originalEvent[f]
				}
			}
			this.element.trigger(c, d);
			return !(b.isFunction(e) && e.call(this.element[0], c, d) === false || c
					.isDefaultPrevented())
		}
	}
})(jQuery);

/*
 * jQuery UI Imagemenu 1.1
 * 
 * Based on phatfusion Image Menu by Samuel Birch
 * 
 * Copyright 2010, Sebastian Possner Dual licensed under the MIT or GPL Version
 * 2 licenses. http://jquery.org/license
 * 
 * http://www.possner.de/imagemenu
 * 
 * Depends: jquery.ui.core.js jquery.ui.widget.js
 */
(function($, undefined) {

	$.widget("ui.imagemenu",
					{
						options : {
							openWidth : 200,
							duration : 300,
							easing : "swing",
							open : null,
							animateOpen : false,
							fadeOutCollapsed : null,
							border : 0,
							interval : null
						},

						/**
						 * Create the imagemenu by decorating all <a..>-child
						 * elements. Called by widget framework.
						 */
						_create : function() {
							this.elements = this.element.find("div.holder-box");

							// no imagemenu when no menu items were found
							if (this.elements.length == 0)
								return;

							this.widths = {};
							this.widths.closed = this.elements.eq(0).width();
							this.widths.openSelected = this.options.openWidth;
							this.widths.openOthers = Math
									.round(((this.widths.closed * this.elements.length) - (this.widths.openSelected + this.options.border))
											/ (this.elements.length - 1));

							var self = this;
							var options = this.options;

							// bind all mouse events
							this.elements
									.each(function(i, el) {
										$(el)
												.mouseenter(
														function(evt) {
															self
																	.stopAutoswitcher()
																	.expandMenu(
																			i)
																	._trigger(
																			'menuenter',
																			evt,
																			el);
															self.toggleClasses(
																	i, 'in');
														})
												.mouseleave(
														function(evt) {
															self
																	.expandMenu(
																			options.open)
																	.startAutoswitcher()
																	._trigger(
																			'menuleave',
																			evt,
																			el);
															self.toggleClasses(
																	i, 'out');
														})
												.click(
														function(evt) {
															options.open = (i == options.open ? null
																	: i);
															self
																	.expandMenu(
																			i)
																	._trigger(
																			options.open == null ? 'clickclose'
																					: 'clickopen',
																			evt,
																			el);
														});
									});

							// open default menu
							if (this.options.open != null) {
								// when no index was given, find the index
								if ($.type(this.options.open) !== 'number') {
									// preset to null (no index was found)
									this.elements.each(function(i, el) {
										if (el.id == options.open) {
											// overwrite open with the id
											options.open = i;
										}
									});
								}
								if ($.type(this.options.open) === 'number') {
									this._setMenu(this.options.open,
											this.options.animateOpen === true);
								} else {
									// id not found
									this.options.open = null;
								}
							}

							// start autorotation of menu items
							this.startAutoswitcher();
						},

						/**
						 * Expands animated the menu item with the specified
						 * index (0 = first). If no num is given (null), all
						 * items will be resetted to initial size
						 */
						expandMenu : function(num) {
							return this._setMenu(num, true);
						},

						/**
						 * Expands the menu item with the specified index (0 =
						 * first). If no num is given (null), all items will be
						 * resetted to initial size animated: true to animate
						 * the expanding/collapsing effect; false otherwise
						 */
						_setMenu : function(num, animated) {
							var expanding = ($.type(num) === 'number'), width = (expanding ? this.widths.openOthers
									: this.widths.closed), newSizes = {}, self = this;

							if (animated) {
								// setup array of start and end sizes (one for
								// each menu item)
								this.elements
										.each(function(i, el) {
											newSizes[i] = {
												start : $(el).stop().width(),
												// give some extra width on last
												// element to avoid flickering
												// when rounding (especially in
												// IE )
												end : (i == self.elements.length - 1 ? width
														+ self.options.border
														: width)
											};
										});

								// set new open width of specified element for
								// animation
								if (expanding) {
									newSizes[num] = {
										'width' : this.widths.openSelected
									};
								} else {
									// animate any - e.g. the first one
									num = 0;
									// transform start,end in animateable map
									newSizes[0] = {
										'width' : newSizes[0].end
									};
								}

								// animate the item and sync the others with the
								// step method
								$(this.elements[num])
										.animate(
												newSizes[num],
												{
													duration : self.options.duration,
													easing : self.options.easing,
													queue : false,
													step : function(current, fx) {
														// expand/shrink other
														// elements
														self.elements
																.each(function(
																		i, el) {
																	if (i != num) {
																		$(el)
																				.width(
																						(newSizes[i].end - newSizes[i].start)
																								* fx.pos
																								+ newSizes[i].start);
																	}
																});
													}
												});
							} else {
								this.elements
										.each(function(i, el) {
											if (expanding) {
												if (i == num) {
													$(el)
															.width(
																	self.widths.openSelected);
												} else {
													$(el)
															.width(
																	i == self.elements.length - 1 ? width
																			+ self.options.border
																			: width);
												}
											} else {
												$(el).width(width);
											}
										});

							}

							// fade in and out the menu items if configured
							if ($.type(this.options.fadeOutCollapsed) === 'number'
									&& this.options.fadeOutCollapsed > 0) {
							}

							// return this in otder to be chainable
							return this;
						},

						toggleClasses : function(notMe, what) {
							this.elements = this.element.find("div.holder-box");
							if (what == 'in')
								this.elements.each(function(k, v) {
									if (k != notMe)
										$(this).addClass("inactive");
								});
							if (what == 'out')
								this.elements.each(function(k, v) {
									if (k != notMe)
										$(this).removeClass("inactive");
								});
						},

						/**
						 * Starts the window interval to switch to the next menu
						 * item.
						 */
						startAutoswitcher : function() {
							if ($.type(this.options.interval) === 'number'
									&& this.options.interval > 0) {
								this.stopAutoswitcher();
								var self = this, options = this.options;
								this.autoswitcher = setInterval(
										function() {
											self
													.expandMenu(options.open = (options.open + 1)
															% self.elements.length);
										}, this.options.interval);
							}
							return this;
						},

						/**
						 * Stops the current auto switcher interval if there is
						 * any.
						 */
						stopAutoswitcher : function() {
							if (this.autoswitcher != null) {
								clearInterval(this.autoswitcher);
								this.autoswitcher = null;
							}
							return this;
						}

					});
})(jQuery);

///////////// RIGHT TABS - Twitter and facebook Start /////////////
function initTabs()
{
	var sets = document.getElementsByTagName("div");
	for (var i = 0; i < sets.length; i++)
	{
		if (sets[i].className.indexOf("tabset") != -1)
		{
			var tabs = [];
			var links = sets[i].getElementsByTagName("a");
			for (var j = 0; j < links.length; j++)
			{
				if (links[j].className.indexOf("tab") != -1)
				{
					tabs.push(links[j]);
					links[j].tabs = tabs;
					var c = document.getElementById(links[j].href.substr(links[j].href.indexOf("#") + 1));

					//reset all tabs on start
					if (c) if (links[j].className.indexOf("active") != -1) c.style.display = "block";
					else c.style.display = "none";

					links[j].onclick = function ()
					{
						var c = document.getElementById(this.href.substr(this.href.indexOf("#") + 1));
						if (c)
						{
							//reset all tabs before change
							for (var i = 0; i < this.tabs.length; i++)
							{
								var tab = document.getElementById(this.tabs[i].href.substr(this.tabs[i].href.indexOf("#") + 1));
								if (tab)
								{
									tab.style.display = "none";
								}
								this.tabs[i].className = this.tabs[i].className.replace("active", "");
							}
							this.className += " active";
							c.style.display = "block";
							return false;
						}
					}
				}
			}
		}
	}
}

if (window.addEventListener)
	window.addEventListener("load", initTabs, false);
else if (window.attachEvent && !window.opera)
	window.attachEvent("onload", initTabs);
///////////// RIGHT TABS - Twitter and facebook Ends /////////////

///////////// AutoSuggest Search Start /////////////

(function($) {
	
$.fn.extend({
	autocomplete: function(urlOrData, options) {
		var isUrl = typeof urlOrData == "string";
		options = $.extend({}, $.Autocompleter.defaults, {
			url: isUrl ? urlOrData : null,
			data: isUrl ? null : urlOrData,
			delay: isUrl ? $.Autocompleter.defaults.delay : 10,
			max: options && !options.scroll ? 10 : 150
		}, options);
		
		// if highlight is set to false, replace it with a do-nothing function
		options.highlight = options.highlight || function(value) { return value; };
		
		// if the formatMatch option is not specified, then use formatItem for backwards compatibility
		options.formatMatch = options.formatMatch || options.formatItem;
		
		return this.each(function() {
			new $.Autocompleter(this, options);
		});
	},
	result: function(handler) {
		return this.bind("result", handler);
	},
	search: function(handler) {
		return this.trigger("search", [handler]);
	},
	flushCache: function() {
		return this.trigger("flushCache");
	},
	setOptions: function(options){
		return this.trigger("setOptions", [options]);
	},
	unautocomplete: function() {
		return this.trigger("unautocomplete");
	}
});

$.Autocompleter = function(input, options) {

	var KEY = {
		UP: 38,
		DOWN: 40,
		DEL: 46,
		TAB: 9,
		RETURN: 13,
		ESC: 27,
		COMMA: 188,
		PAGEUP: 33,
		PAGEDOWN: 34,
		BACKSPACE: 8
	};

	// Create $ object for input element
	var $input = $(input).attr("autocomplete", "off").addClass(options.inputClass);

	var timeout;
	var previousValue = "";
	var cache = $.Autocompleter.Cache(options);
	var hasFocus = 0;
	var lastKeyPressCode;
	var config = {
		mouseDownOnSelect: false
	};
	var select = $.Autocompleter.Select(options, input, selectCurrent, config);
	
	var blockSubmit;
	
	// prevent form submit in opera when selecting with return key
	$.browser.opera && $(input.form).bind("submit.autocomplete", function() {
		if (blockSubmit) {
			blockSubmit = false;
			return false;
		}
	});
	
	// only opera doesn't trigger keydown multiple times while pressed, others don't work with keypress at all
	$input.bind(($.browser.opera ? "keypress" : "keydown") + ".autocomplete", function(event) {
		// a keypress means the input has focus
		// avoids issue where input had focus before the autocomplete was applied
		hasFocus = 1;
		// track last key pressed
		lastKeyPressCode = event.keyCode;
		switch(event.keyCode) {
		
			case KEY.UP:
				event.preventDefault();
				if ( select.visible() ) {
					select.prev();
				} else {
					onChange(0, true);
				}
				break;
				
			case KEY.DOWN:
				event.preventDefault();
				if ( select.visible() ) {
					select.next();
				} else {
					onChange(0, true);
				}
				break;
				
			case KEY.PAGEUP:
				event.preventDefault();
				if ( select.visible() ) {
					select.pageUp();
				} else {
					onChange(0, true);
				}
				break;
				
			case KEY.PAGEDOWN:
				event.preventDefault();
				if ( select.visible() ) {
					select.pageDown();
				} else {
					onChange(0, true);
				}
				break;
			
			// matches also semicolon
			case options.multiple && $.trim(options.multipleSeparator) == "," && KEY.COMMA:
			case KEY.TAB:
			case KEY.RETURN:
				if( selectCurrent() ) {
					// stop default to prevent a form submit, Opera needs special handling
					event.preventDefault();
					blockSubmit = true;
					return false;
				}
				break;
				
			case KEY.ESC:
				select.hide();
				break;
				
			default:
				clearTimeout(timeout);
				timeout = setTimeout(onChange, options.delay);
				break;
		}
	}).focus(function(){
		// track whether the field has focus, we shouldn't process any
		// results if the field no longer has focus
		hasFocus++;
	}).blur(function() {
		hasFocus = 0;
		if (!config.mouseDownOnSelect) {
			hideResults();
		}
	}).click(function() {
		// show select when clicking in a focused field
		if ( hasFocus++ > 1 && !select.visible() ) {
			onChange(0, true);
		}
	}).bind("search", function() {
		// TODO why not just specifying both arguments?
		var fn = (arguments.length > 1) ? arguments[1] : null;
		function findValueCallback(q, data) {
			var result;
			if( data && data.length ) {
				for (var i=0; i < data.length; i++) {
					if( data[i].result.toLowerCase() == q.toLowerCase() ) {
						result = data[i];
						break;
					}
				}
			}
			if( typeof fn == "function" ) fn(result);
			else $input.trigger("result", result && [result.data, result.value]);
		}
		$.each(trimWords($input.val()), function(i, value) {
			request(value, findValueCallback, findValueCallback);
		});
	}).bind("flushCache", function() {
		cache.flush();
	}).bind("setOptions", function() {
		$.extend(options, arguments[1]);
		// if we've updated the data, repopulate
		if ( "data" in arguments[1] )
			cache.populate();
	}).bind("unautocomplete", function() {
		select.unbind();
		$input.unbind();
		$(input.form).unbind(".autocomplete");
	});
	
	
	function selectCurrent() {
		var selected = select.selected();
		if( !selected )
			return false;
		
		var v = selected.result;
		previousValue = v;
		
		if ( options.multiple ) {
			var words = trimWords($input.val());
			if ( words.length > 1 ) {
				var seperator = options.multipleSeparator.length;
				var cursorAt = $(input).selection().start;
				var wordAt, progress = 0;
				$.each(words, function(i, word) {
					progress += word.length;
					if (cursorAt <= progress) {
						wordAt = i;
						return false;
					}
					progress += seperator;
				});
				words[wordAt] = v;
				// TODO this should set the cursor to the right position, but it gets overriden somewhere
				//$.Autocompleter.Selection(input, progress + seperator, progress + seperator);
				v = words.join( options.multipleSeparator );
			}
			v += options.multipleSeparator;
		}
		
		$input.val(v);
		hideResultsNow();
		$input.trigger("result", [selected.data, selected.value]);
		return true;
	}
	
	function onChange(crap, skipPrevCheck) {
		if( lastKeyPressCode == KEY.DEL ) {
			select.hide();
			return;
		}
		
		var currentValue = $input.val();
		
		if ( !skipPrevCheck && currentValue == previousValue )
			return;
		
		previousValue = currentValue;
		
		currentValue = lastWord(currentValue);
		if ( currentValue.length >= options.minChars) {
			$input.addClass(options.loadingClass);
			if (!options.matchCase)
				currentValue = currentValue.toLowerCase();
			request(currentValue, receiveData, hideResultsNow);
		} else {
			stopLoading();
			select.hide();
		}
	};
	
	function trimWords(value) {
		if (!value)
			return [""];
		if (!options.multiple)
			return [$.trim(value)];
		return $.map(value.split(options.multipleSeparator), function(word) {
			return $.trim(value).length ? $.trim(word) : null;
		});
	}
	
	function lastWord(value) {
		if ( !options.multiple )
			return value;
		var words = trimWords(value);
		if (words.length == 1) 
			return words[0];
		var cursorAt = $(input).selection().start;
		if (cursorAt == value.length) {
			words = trimWords(value)
		} else {
			words = trimWords(value.replace(value.substring(cursorAt), ""));
		}
		return words[words.length - 1];
	}
	
	// fills in the input box w/the first match (assumed to be the best match)
	// q: the term entered
	// sValue: the first matching result
	function autoFill(q, sValue){
		// autofill in the complete box w/the first match as long as the user hasn't entered in more data
		// if the last user key pressed was backspace, don't autofill
		if( options.autoFill && (lastWord($input.val()).toLowerCase() == q.toLowerCase()) && lastKeyPressCode != KEY.BACKSPACE ) {
			// fill in the value (keep the case the user has typed)
			$input.val($input.val() + sValue.substring(lastWord(previousValue).length));
			// select the portion of the value not typed by the user (so the next character will erase)
			$(input).selection(previousValue.length, previousValue.length + sValue.length);
		}
	};

	function hideResults() {
		clearTimeout(timeout);
		timeout = setTimeout(hideResultsNow, 200);
	};

	function hideResultsNow() {
		var wasVisible = select.visible();
		select.hide();
		clearTimeout(timeout);
		stopLoading();
		if (options.mustMatch) {
			// call search and run callback
			$input.search(
				function (result){
					// if no value found, clear the input box
					if( !result ) {
						if (options.multiple) {
							var words = trimWords($input.val()).slice(0, -1);
							$input.val( words.join(options.multipleSeparator) + (words.length ? options.multipleSeparator : "") );
						}
						else {
							$input.val( "" );
							$input.trigger("result", null);
						}
					}
				}
			);
		}
	};

	function receiveData(q, data) {
		if ( data && data.length && hasFocus ) {
			stopLoading();
			select.display(data, q);
			autoFill(q, data[0].value);
			select.show();
		} else {
			hideResultsNow();
		}
	};

	function request(term, success, failure) {
		if (!options.matchCase)
			term = term.toLowerCase();
		var data = cache.load(term);
		// recieve the cached data
		if (data && data.length) {
			success(term, data);
		// if an AJAX url has been supplied, try loading the data now
		} else if( (typeof options.url == "string") && (options.url.length > 0) ){
			
			var extraParams = {
				timestamp: +new Date()
			};
			$.each(options.extraParams, function(key, param) {
				extraParams[key] = typeof param == "function" ? param() : param;
			});
			
			$.ajax({
				// try to leverage ajaxQueue plugin to abort previous requests
				mode: "abort",
				// limit abortion to this input
				port: "autocomplete" + input.name,
				dataType: options.dataType,
				url: options.url,
				data: $.extend({
					q: lastWord(term),
					limit: options.max
				}, extraParams),
				success: function(data) {
					var parsed = options.parse && options.parse(data) || parse(data);
					cache.add(term, parsed);
					success(term, parsed);
				}
			});
		} else {
			// if we have a failure, we need to empty the list -- this prevents the the [TAB] key from selecting the last successful match
			select.emptyList();
			failure(term);
		}
	};
	
	function parse(data) {
		var parsed = [];
		var rows = data.split("\n");
		for (var i=0; i < rows.length; i++) {
			var row = $.trim(rows[i]);
			if (row) {
				row = row.split("|");
				parsed[parsed.length] = {
					data: row,
					value: row[0],
					result: options.formatResult && options.formatResult(row, row[0]) || row[0]
				};
			}
		}
		return parsed;
	};

	function stopLoading() {
		$input.removeClass(options.loadingClass);
	};

};

$.Autocompleter.defaults = {
	inputClass: "ac_input",
	resultsClass: "ac_results",
	loadingClass: "ac_loading",
	minChars: 1,
	delay: 400,
	matchCase: false,
	matchSubset: true,
	matchContains: false,
	cacheLength: 10,
	max: 100,
	mustMatch: false,
	extraParams: {},
	selectFirst: true,
	formatItem: function(row) { return row[0]; },
	formatMatch: null,
	autoFill: false,
	width: 0,
	multiple: false,
	multipleSeparator: ", ",
	highlight: function(value, term) {
		return value.replace(new RegExp("(?![^&;]+;)(?!<[^<>]*)(" + term.replace(/([\^\$\(\)\[\]\{\}\*\.\+\?\|\\])/gi, "\\$1") + ")(?![^<>]*>)(?![^&;]+;)", "gi"), "<strong>$1</strong>");
	},
    scroll: false,
    scrollHeight: 180
};

$.Autocompleter.Cache = function(options) {

	var data = {};
	var length = 0;
	
	function matchSubset(s, sub) {
		if (!options.matchCase) 
			s = s.toLowerCase();
		var i = s.indexOf(sub);
		if (options.matchContains == "word"){
			i = s.toLowerCase().search("\\b" + sub.toLowerCase());
		}
		if (i == -1) return false;
		return i == 0 || options.matchContains;
	};
	
	function add(q, value) {
		if (length > options.cacheLength){
			flush();
		}
		if (!data[q]){ 
			length++;
		}
		data[q] = value;
	}
	
	function populate(){
		if( !options.data ) return false;
		// track the matches
		var stMatchSets = {},
			nullData = 0;

		// no url was specified, we need to adjust the cache length to make sure it fits the local data store
		if( !options.url ) options.cacheLength = 1;
		
		// track all options for minChars = 0
		stMatchSets[""] = [];
		
		// loop through the array and create a lookup structure
		for ( var i = 0, ol = options.data.length; i < ol; i++ ) {
			var rawValue = options.data[i];
			// if rawValue is a string, make an array otherwise just reference the array
			rawValue = (typeof rawValue == "string") ? [rawValue] : rawValue;
			
			var value = options.formatMatch(rawValue, i+1, options.data.length);
			if ( value === false )
				continue;
				
			var firstChar = value.charAt(0).toLowerCase();
			// if no lookup array for this character exists, look it up now
			if( !stMatchSets[firstChar] ) 
				stMatchSets[firstChar] = [];

			// if the match is a string
			var row = {
				value: value,
				data: rawValue,
				result: options.formatResult && options.formatResult(rawValue) || value
			};
			
			// push the current match into the set list
			stMatchSets[firstChar].push(row);

			// keep track of minChars zero items
			if ( nullData++ < options.max ) {
				stMatchSets[""].push(row);
			}
		};

		// add the data items to the cache
		$.each(stMatchSets, function(i, value) {
			// increase the cache size
			options.cacheLength++;
			// add to the cache
			add(i, value);
		});
	}
	
	// populate any existing data
	setTimeout(populate, 25);
	
	function flush(){
		data = {};
		length = 0;
	}
	
	return {
		flush: flush,
		add: add,
		populate: populate,
		load: function(q) {
			if (!options.cacheLength || !length)
				return null;
			/* 
			 * if dealing w/local data and matchContains than we must make sure
			 * to loop through all the data collections looking for matches
			 */
			if( !options.url && options.matchContains ){
				// track all matches
				var csub = [];
				// loop through all the data grids for matches
				for( var k in data ){
					// don't search through the stMatchSets[""] (minChars: 0) cache
					// this prevents duplicates
					if( k.length > 0 ){
						var c = data[k];
						$.each(c, function(i, x) {
							// if we've got a match, add it to the array
							if (matchSubset(x.value, q)) {
								csub.push(x);
							}
						});
					}
				}				
				return csub;
			} else 
			// if the exact item exists, use it
			if (data[q]){
				return data[q];
			} else
			if (options.matchSubset) {
				for (var i = q.length - 1; i >= options.minChars; i--) {
					var c = data[q.substr(0, i)];
					if (c) {
						var csub = [];
						$.each(c, function(i, x) {
							if (matchSubset(x.value, q)) {
								csub[csub.length] = x;
							}
						});
						return csub;
					}
				}
			}
			return null;
		}
	};
};

$.Autocompleter.Select = function (options, input, select, config) {
	var CLASSES = {
		ACTIVE: "ac_over"
	};
	
	var listItems,
		active = -1,
		data,
		term = "",
		needsInit = true,
		element,
		list;
	
	// Create results
	function init() {
		if (!needsInit)
			return;
		element = $("<div/>")
		.hide()
		.addClass(options.resultsClass)
		.css("position", "absolute")
		.appendTo(document.body);
	
		list = $("<ul/>").appendTo(element).mouseover( function(event) {
			if(target(event).nodeName && target(event).nodeName.toUpperCase() == 'LI') {
	            active = $("li", list).removeClass(CLASSES.ACTIVE).index(target(event));
			    $(target(event)).addClass(CLASSES.ACTIVE);            
	        }
		}).click(function(event) {
			$(target(event)).addClass(CLASSES.ACTIVE);
			select();
			// TODO provide option to avoid setting focus again after selection? useful for cleanup-on-focus
			input.focus();
			return false;
		}).mousedown(function() {
			config.mouseDownOnSelect = true;
		}).mouseup(function() {
			config.mouseDownOnSelect = false;
		});
		
		if( options.width > 0 )
			element.css("width", options.width);
			
		needsInit = false;
	} 
	
	function target(event) {
		var element = event.target;
		while(element && element.tagName != "LI")
			element = element.parentNode;
		// more fun with IE, sometimes event.target is empty, just ignore it then
		if(!element)
			return [];
		return element;
	}

	function moveSelect(step) {
		listItems.slice(active, active + 1).removeClass(CLASSES.ACTIVE);
		movePosition(step);
        var activeItem = listItems.slice(active, active + 1).addClass(CLASSES.ACTIVE);
        if(options.scroll) {
            var offset = 0;
            listItems.slice(0, active).each(function() {
				offset += this.offsetHeight;
			});
            if((offset + activeItem[0].offsetHeight - list.scrollTop()) > list[0].clientHeight) {
                list.scrollTop(offset + activeItem[0].offsetHeight - list.innerHeight());
            } else if(offset < list.scrollTop()) {
                list.scrollTop(offset);
            }
        }
	};
	
	function movePosition(step) {
		active += step;
		if (active < 0) {
			active = listItems.size() - 1;
		} else if (active >= listItems.size()) {
			active = 0;
		}
	}
	
	function limitNumberOfItems(available) {
		return options.max && options.max < available
			? options.max
			: available;
	}
	
	function fillList() {
		list.empty();
		var max = limitNumberOfItems(data.length);
		for (var i=0; i < max; i++) {
			if (!data[i])
				continue;
			var formatted = options.formatItem(data[i].data, i+1, max, data[i].value, term);
			if ( formatted === false )
				continue;
			var li = $("<li/>").html( options.highlight(formatted, term) ).addClass(i%2 == 0 ? "ac_even" : "ac_odd").appendTo(list)[0];
			$.data(li, "ac_data", data[i]);
		}
		listItems = list.find("li");
		if ( options.selectFirst ) {
			listItems.slice(0, 1).addClass(CLASSES.ACTIVE);
			active = 0;
		}
		// apply bgiframe if available
		if ( $.fn.bgiframe )
			list.bgiframe();
	}
	
	return {
		display: function(d, q) {
			init();
			data = d;
			term = q;
			fillList();
		},
		next: function() {
			moveSelect(1);
		},
		prev: function() {
			moveSelect(-1);
		},
		pageUp: function() {
			if (active != 0 && active - 8 < 0) {
				moveSelect( -active );
			} else {
				moveSelect(-8);
			}
		},
		pageDown: function() {
			if (active != listItems.size() - 1 && active + 8 > listItems.size()) {
				moveSelect( listItems.size() - 1 - active );
			} else {
				moveSelect(8);
			}
		},
		hide: function() {
			element && element.hide();
			listItems && listItems.removeClass(CLASSES.ACTIVE);
			active = -1;
		},
		visible : function() {
			return element && element.is(":visible");
		},
		current: function() {
			return this.visible() && (listItems.filter("." + CLASSES.ACTIVE)[0] || options.selectFirst && listItems[0]);
		},
		show: function() {
			var offset = $(input).offset();
			element.css({
				width: typeof options.width == "string" || options.width > 0 ? options.width : $(input).width(),
				top: offset.top + input.offsetHeight,
				left: offset.left
			}).show();
            if(options.scroll) {
                list.scrollTop(0);
                list.css({
					maxHeight: options.scrollHeight,
					overflow: 'auto'
				});
				
                if($.browser.msie && typeof document.body.style.maxHeight === "undefined") {
					var listHeight = 0;
					listItems.each(function() {
						listHeight += this.offsetHeight;
					});
					var scrollbarsVisible = listHeight > options.scrollHeight;
                    list.css('height', scrollbarsVisible ? options.scrollHeight : listHeight );
					if (!scrollbarsVisible) {
						// IE doesn't recalculate width when scrollbar disappears
						listItems.width( list.width() - parseInt(listItems.css("padding-left")) - parseInt(listItems.css("padding-right")) );
					}
                }
                
            }
			$(".ac_results UL").mouseover(function(){
				if(typeof(timer) !== 'undefined')  {
					window.clearTimeout(timer);
				}
			}) 
			$(".ac_results UL").mouseout(function(){
				if(typeof(timer) !== 'undefined')  {
					window.clearTimeout(timer);
				}
				timer = setTimeout(function(){$("#SearchBox, .ac_results").hide()},2000)
			});

		},
		selected: function() {
			var selected = listItems && listItems.filter("." + CLASSES.ACTIVE).removeClass(CLASSES.ACTIVE);
			return selected && selected.length && $.data(selected[0], "ac_data");
		},
		emptyList: function (){
			list && list.empty();
		},
		unbind: function() {
			element && element.remove();
		}
	};
};

$.fn.selection = function(start, end) {
	if (start !== undefined) {
		return this.each(function() {
			if( this.createTextRange ){
				var selRange = this.createTextRange();
				if (end === undefined || start == end) {
					selRange.move("character", start);
					selRange.select();
				} else {
					selRange.collapse(true);
					selRange.moveStart("character", start);
					selRange.moveEnd("character", end);
					selRange.select();
				}
			} else if( this.setSelectionRange ){
				this.setSelectionRange(start, end);
			} else if( this.selectionStart ){
				this.selectionStart = start;
				this.selectionEnd = end;
			}
		});
	}
	var field = this[0];
	if ( field.createTextRange ) {
		var range = document.selection.createRange(),
			orig = field.value,
			teststring = "<->",
			textLength = range.text.length;
		range.text = teststring;
		var caretAt = field.value.indexOf(teststring);
		field.value = orig;
		this.selection(caretAt, caretAt + textLength);
		return {
			start: caretAt,
			end: caretAt + textLength
		}
	} else if( field.selectionStart !== undefined ){
		return {
			start: field.selectionStart,
			end: field.selectionEnd
		}
	}
};

})(jQuery);

///////////// AutoSuggest Search Ends /////////////

///////////// HTML Tables Start /////////////
var hovercolor = "#bfbfc1";
$(document).ready(function() {

 $("body").append('<div id="backgroundPopup" class="backgroundPopup"></div>');

 $(".buttonpopup").click(function() {
  $("#backgroundPopup").css({ "opacity": "0.85", "z-index": "2001" });

  var dv = $("<div id='popupcontent' style='position:absolute;z-index:2002;top:0;left:0;background:#fff;padding:5px; font:10px Arial, Helvetica, sans-serif; display:none'>"); //class="TableCnt col3"
  dv.html($(this).parent().parent().html());
  dv.find(".buttonpopup").each(function() { $(this).parent().remove() });
  dv.append("<a href='javascript:closepopup()' class='lightbox-btn-close'>Close</a>");

  $("body").append(dv);

  var w = $(this).parent().parent().find(".data").width()
  dv.find(".data").parent().width("100%");
  dv.width(w > 975 ? 975 : w);
  dv.find(".data").activateHover();

  //centering
  var windowWidth = document.documentElement.clientWidth;
  var windowHeight = document.documentElement.clientHeight;
  var popupHeight = dv.height();
  var popupWidth = dv.width();
  var left = (windowWidth - popupWidth) / 2;
  var top = $(document).scrollTop() + 20;
  if (windowHeight > (popupHeight + 20))
   top += (windowHeight - popupHeight - 20) / 2;
  dv.css({ "left": left, "top": top });

  $("#backgroundPopup").fadeIn("slow");
  dv.fadeIn("slow");

 });

 $("#backgroundPopup").click(closepopup);
 $(".data").activateHover();

});

function closepopup() {
 $("#backgroundPopup").fadeOut("slow");
 $("#backgroundPopup").css({ "z-index": "1" });
 $("#popupcontent").remove();
}


$.fn.activateHover = function() {
 //header
 $(this).find("th").hover(
  function() {
   if ($(this).index() < 0) return;
   if ($(this).attr('colspan') > 1) return;
   var index = $(this).getNonColSpanIndex();
   $(this).parent().parent().find("tr td:nth-child(" + (index + 1) + ")").addClass("tdbg");
   $(this).parent().parent().find("th").each(function() {
    var cs = $(this).attr('colspan');
    if (typeof (cs) == 'undefined') cs = 1;
    if (cs == 1 && index == $(this).getNonColSpanIndex())
     $(this).addClass("tdbg");
   });

  },
  function() {
   if ($(this).index() < 0) return;
   if ($(this).attr('colspan') > 1) return;

   var index = $(this).getNonColSpanIndex();
   $(this).parent().parent().find("tr td:nth-child(" + (index + 1) + ")").each(function() {
    $(this).removeClass("tdbg");
    if ($(this).attr("class") == "") $(this).removeAttr("class");
   });

   $(this).parent().parent().find("th").each(function() {
    var cs = $(this).attr('colspan');
    if (typeof (cs) == 'undefined') cs = 1;
    if (cs == 1 && index == $(this).getNonColSpanIndex()) {
     $(this).removeClass("tdbg");
     if ($(this).attr("class") == "") $(this).removeAttr("class");
    }
   });
  });

 $(this).find("td").hover(
  function() {
   if ($(this).index() < 0) //fixed column
    $(this).parent().find("td").addClass("tdbg");
   else {
    $(this).parent().find("td").addClass("tdbg");
    var index = $(this).index();
    $(this).parent().parent().find("tr td:nth-child(" + (index + 1) + ")").addClass("tdbg");

    $(this).parent().parent().find("th").each(function() {
     var cs = $(this).attr('colspan');
     if (typeof (cs) == 'undefined') cs = 1;
     if (cs == 1 && index == $(this).getNonColSpanIndex())
      $(this).addClass("tdbg");
    });
   }
  },
  function() {
   if ($(this).index() < 0) { //fixed column
    $(this).parent().find("td").each(function() {
     $(this).removeClass("tdbg");
     if ($(this).attr("class") == "") $(this).removeAttr("class");
    });
   }
   else {
    $(this).parent().find("td").each(function() {
     $(this).removeClass("tdbg");
     if ($(this).attr("class") == "") $(this).removeAttr("class");
    });

    var index = $(this).index();
    $(this).parent().parent().find("tr td:nth-child(" + (index + 1) + ")").each(function() {
     $(this).removeClass("tdbg");
     if ($(this).attr("class") == "") $(this).removeAttr("class");
    });

    $(this).parent().parent().find("th").each(function() {
     var cs = $(this).attr('colspan');
     if (typeof (cs) == 'undefined') cs = 1;
     if (cs == 1 && index == $(this).getNonColSpanIndex())
      $(this).removeClass("tdbg");
      if ($(this).attr("class") == "") $(this).removeAttr("class");
    });
   }
  });
};


$.fn.getNonColSpanIndex = function() {
 if (!$(this).is('td') && !$(this).is('th'))
  return -1;

 var allCells = this.parent('tr').children();
 var normalIndex = allCells.index(this);
 var nonColSpanIndex = 0;

 allCells.each(
        function(i, item) {
         if (i == normalIndex)
          return false;

         var colspan = $(this).attr('colspan');
         colspan = colspan ? parseInt(colspan) : 1;
         nonColSpanIndex += colspan;
        }
    );

 return nonColSpanIndex;
};
///////////// HTML Tables Ends /////////////

///////////// Popup window starts /////////////
function fctOpenWin(resource,Wheight,Wwidth,top,left,blnScrollbar,blnResizable,blnMenubar,targetname) { 
	if(!targetname || targetname=="") targetname="telekomPopUp";
   if (typeof blnScrollbar == "boolean") {
      if (blnScrollbar) blnScrollbar='yes'; else blnScrollbar='no';
    }
    if (typeof blnScrollbar == "boolean"){
      if (blnResizable) blnResizable='yes'; else blnResizable='no';
    }
    if (typeof blnScrollbar == "boolean"){
      if (blnMenubar) blnMenubar='yes'; else blnMenubar='no';
    }
   	telekomPU = window.open(resource,targetname,"height="+Wheight+",width="+Wwidth+",menubar="+blnMenubar+",resizable="+blnResizable+",scrollbars="+blnScrollbar+",left="+left+",top="+top+'"');
	if(!$.browser.msie) {
		telekomPU.focus();
	}
	return false;
}
///////////// Popup window ends /////////////

///////////// Custom Selectbox start /////////////
$(function(){
	var _t;
	initChangeSelText();
	initTargetBlank();
});

function initTargetBlank() {
	$("a.link-styles--external, a.link-styles--targetblank, #sidebar a.link-styles--hoverul").not("[target]").attr("target","_blank");
}

function initCustomForms(){
	$('.backbutton').click(function(){window.history.back()});
	$('select').not('#QuickSearch select').customSelect();
	$('.scrollable').customScroll();
	$('FORM').attr('autocomplete','off');
}
function initChangeSelText(){
	var val0 = $('#sel1 > option:eq(0)').val();
	var val1 = $('#sel3 > option:eq(0)').val();
	$('#sel1').change(function(){
		if ($(this).val() != val0) {
			$('#sel2').prev().find('.disabled').hide();
			$('#sel2').prev().removeClass('disable');
			$('#sel2').attr('disabled', false);
			$('#sel2').next().removeClass('btn-off');
		}
	});
	$('#sel3').change(function(){
		if ($(this).val() != val1) {
			$('#sel3').next().removeClass('btn-off');
		}
	});
}

// Configure widgets ///////////////////////////////////////////////////////////////////////////////
jQuery.fn.customSelect = function(_options) {
	var _options = jQuery.extend({
		selectStructure: '<div class="selectArea"><div class="left"></div><div class="center"></div><a href="#" class="selectButton">&nbsp;</a><div class="disabled"></div></div>',
		hideOnMouseOut: true,
		copyClass: true,
		selectText: '.center',
		selectBtn: '.selectButton',
		selectDisabled: '.disabled',
		optStructure: '<div class="selectOptions"><div class="t"></div><div class="scrollable"><ul></ul></div><div class="b"></div></div>',
		optList: 'ul'
	}, _options);
return this.each(function() {
	var select = jQuery(this);
	if(!select.hasClass('outtaHere')) {
		if(select.is(':visible')) {
			var hideOnMouseOut = _options.hideOnMouseOut;
			var copyClass = _options.copyClass;
			var replaced = jQuery(_options.selectStructure);
			var selectText = replaced.find(_options.selectText);
			var selectBtn = replaced.find(_options.selectBtn);
			var selectDisabled = replaced.find(_options.selectDisabled).hide();
			var optHolder = jQuery(_options.optStructure);
			var optList = optHolder.find(_options.optList);
			if(copyClass) optHolder.addClass(select.attr('class'));


			if (select.attr('disabled')) {
				replaced.addClass('disable');
				selectDisabled.show();
			}
			if (select.attr('id')) {
				replaced.attr('id', select.attr('id')+"Div");
			}			
			select.find('option').each(function() {
				var selOpt = $(this);
				var _opt = jQuery('<li><a href="#">' + selOpt.html() + '</a></li>');
				if(selOpt.attr('selected')) {
					selectText.html(selOpt.html());
					_opt.addClass('selected');
				}
				_opt.children('a').click(function() {
					selectBtn.parent().removeClass('select-active');
					optList.find('li').removeClass('selected');
					select.find('option').removeAttr('selected');
					$(this).parent().addClass('selected');
					selOpt.attr('selected', 'selected');
					selectText.html(selOpt.html());
					select.change();
					optHolder.hide();
					return false;
				});
				optList.append(_opt);
			});
			replaced.width(select.outerWidth());
			replaced.insertBefore(select);
			optHolder.css({
				width: select.outerWidth(),
				display: 'none',
				position: 'absolute'
			});
			jQuery(document.body).append(optHolder);
			optHolder.find('div.scrollable').customScroll();
			
			var optTimer;
			replaced.hover(function() {
				if(optTimer) clearTimeout(optTimer);
			}, function() {
				if(hideOnMouseOut) {
					optTimer = setTimeout(function() {
						selectBtn.parent().removeClass('select-active');
						optHolder.hide();
					}, 200);
				}
			});
			optHolder.hover(function(){
				if(optTimer) clearTimeout(optTimer);
			}, function() {
				if(hideOnMouseOut) {
					optTimer = setTimeout(function() {
						selectBtn.parent().removeClass('select-active');
						optHolder.hide();
					}, 200);
				}
			});
			// Show options
			selectBtn.click(function() {
				if(optHolder.is(':visible')) {
					selectBtn.parent().removeClass('select-active');
					optHolder.hide();
				}
				else{
					selectBtn.parent().addClass('select-active');
					optHolder.children('ul').css({height:'auto', overflow:'hidden'});
					if(optHolder.hasClass('drop-bottom')){
						optHolder.css({
							top: - 100,
							left: -200,
							display: 'block'
						});
						setTimeout(
						  function() {
							optHolder.css({
								top: replaced.offset().top - replaced.outerHeight() - replaced.height() - 29,
								left: replaced.offset().left
							});
						}, 400);
					}
					else{
						optHolder.css({
							top: - 100,
							left: -200,
							display: 'block'
						});
						//wait for images to load
						setTimeout(
						  function() {
							optHolder.css({
								top: replaced.offset().top + replaced.outerHeight() - 11,
								left: replaced.offset().left
							});						
						}, 400);
					}
					if (optHolder.find('div.scrollable').height() > 100) {
						optHolder.find('div.scrollable').css({height:100, overflow:'auto'});
						optHolder.find('div.scrollable').customScroll();
					}
				}
				return false;
			});
			select.addClass('outtaHere');
		}
	}
});
}

/*--- mouse wheel function ---*/
var types = ['DOMMouseScroll', 'mousewheel'];
$.event.special.mousewheel = {
	setup: function() {
		if ( this.addEventListener )
			for ( var i=types.length; i; )
				this.addEventListener( types[--i], handler, false );
		else
			this.onmousewheel = handler;
	},
	teardown: function() {
		if ( this.removeEventListener )
			for ( var i=types.length; i; )
				this.removeEventListener( types[--i], handler, false );
		else
			this.onmousewheel = null;
	}
};
$.fn.extend({
	mousewheel: function(fn) {
		return fn ? this.bind("mousewheel", fn) : this.trigger("mousewheel");
	},
	unmousewheel: function(fn) {
		return this.unbind("mousewheel", fn);
	}
});
function handler(event) {
	var args = [].slice.call( arguments, 1 ), delta = 0, returnValue = true;
	event = $.event.fix(event || window.event);
	event.type = "mousewheel";
	if ( event.wheelDelta ) delta = event.wheelDelta/120;
	if ( event.detail     ) delta = -event.detail/3;
	// Add events and delta to the front of the arguments
	args.unshift(event, delta);
	return $.event.handle.apply(this, args);
}
/*--- function custom scroll ---*/
jQuery.fn.customScroll = function(_options) {
var _options = jQuery.extend({
	lineWidth: 14
}, _options);
return this.each(function(){
	var _box = jQuery(this);
	if(_box.is(':visible')){
		if(_box.children('.scroll-content').length == 0){
			var line_w = _options.lineWidth;
			/*--- init part ---*/
			var scrollBar = jQuery('<div class="vscroll-bar"><div class="vscroll-up"></div><div class="vscroll-line"><div class="vscroll-slider"><div></div></div></div><div class="vscroll-down"></div></div>');
			_box.wrapInner('<div class="scroll-content"></div>').append(scrollBar);
			var scrollContent = _box.children('.scroll-content');
			var scrollSlider = scrollBar.find('.vscroll-slider');
			var scrollSliderH = scrollSlider.parent();
			var scrollUp = scrollBar.find('.vscroll-up');
			var scrollDown = scrollBar.find('.vscroll-down');
			/*--- different variables ---*/
			var box_h = _box.height();
			var box_w = _box.width();
			var slider_h = 0;
			var slider_f = 0;
			var cont_h = scrollContent.height();
			var _f = false;
			var _f1 = false;
			var _f2 = true;
			var _t1, _t2, _s1, _s2;
			/*--- set styles ---*/
			_box.css({
				position: 'relative',
				overflow: 'hidden',
				width: box_w,
				height: box_h
			});
			scrollContent.css({
				position: 'absolute',
				top: 0,
				left: 0,
				zIndex: 1,
				width: box_w - line_w,
				height: 'auto'
			});
			scrollBar.css({
				position: 'absolute',
				top: 0,
				left: box_w - line_w -2,
				zIndex:2,
				width: line_w,
				height: box_h,
				overflow: 'hidden'
			});
			scrollUp.css({
				width: line_w,
				height: line_w,
				overflow: 'hidden',
				cursor: 'pointer'
			});
			scrollDown.css({
				width: line_w,
				height: line_w,
				overflow: 'hidden',
				cursor: 'pointer'
			});
			slider_h = scrollBar.height();
			if(scrollUp.is(':visible')) slider_h -= scrollUp.height();
			if(scrollDown.is(':visible')) slider_h -= scrollDown.height();
			scrollSliderH.css({
				position: 'relative',
				width: line_w,
				height: slider_h,
				overflow: 'hidden'
			});
			slider_h = 0;
			scrollSlider.css({
				position: 'absolute',
				top: 0,
				left: 0,
				width: line_w,
				height: slider_h,
				overflow: 'hidden',
				cursor: 'pointer'
			});
			box_h = _box.height();
			cont_h = scrollContent.height();
			if(box_h < cont_h){
				_f = true;
				slider_h = Math.round(box_h/cont_h*scrollSliderH.height());
				if(slider_h < 5) slider_h = 5;
				scrollSlider.height(slider_h);
				slider_h = scrollSlider.height();
				slider_f = (cont_h - box_h)/(scrollSliderH.height() - scrollSlider.height());
				_s1 = (scrollSliderH.height() - scrollSlider.height())/20;
				_s2 = (scrollSliderH.height() - scrollSlider.height())/3;
			}
			else{
				_f = false;
				scrollBar.hide();
				scrollContent.css({width: _box.width(), top: 0, left:0});
			}
			var _top = 0;
			/*--- element's events ---*/
			scrollUp.mousedown(function(){
				_top -= _s1;
				scrollCont();
				_t1 = setTimeout(function(){
					_t2 = setInterval(function(){
						_top -= 4/slider_f;
						scrollCont();
					}, 20);
				}, 500);
			}).mouseup(function(){
				if(_t1) clearTimeout(_t1);
				if(_t2) clearInterval(_t2);
			}).mouseleave(function(){
				if(_t1) clearTimeout(_t1);
				if(_t2) clearInterval(_t2);
			});
			scrollDown.mousedown(function(){
				_top += _s1;
				scrollCont();
				_t1 = setTimeout(function(){
					_t2 = setInterval(function(){
						_top += 4/slider_f;
						scrollCont();
					}, 20);
				}, 500);
			}).mouseup(function(){
				if(_t1) clearTimeout(_t1);
				if(_t2) clearInterval(_t2);
			}).mouseleave(function(){
				if(_t1) clearTimeout(_t1);
				if(_t2) clearInterval(_t2);
			});
			scrollSlider.mouseenter(function(e){
				$(this).addClass('scroll-hover');
			}).mouseleave(function(){
				$(this).removeClass('scroll-hover');
			});
			scrollSliderH.click(function(e){
				if(_f2){
					if(scrollSlider.offset().top + slider_h < e.pageY){
						_top += _s2;
					}
					else if(scrollSlider.offset().top > e.pageY){
						_top -= _s2;
					}
					scrollCont();
				}
				else{
					_f2 = true;
				}
			});
			var t_y = 0;
			scrollSlider.mousedown(function(e){
				t_y = e.pageY - $(this).position().top;
				_f1 = true;
			}).mouseup(function(){
				_f1 = false;
			});
			$('body').mousemove(function(e){
				if(_f1){
					 _f2 = false;
					 _top = e.pageY - t_y;
					 scrollCont();
				}
			});
			document.body.onselectstart = function(){
				if(_f1) return false;
			}
			_box.bind('mousewheel', function(event, delta){
				if(_f){
					_top -=delta*_s1;
					scrollCont();
					if((_top > 0) && (_top+slider_h < scrollSliderH.height())) return false;
				}
			});
			function scrollCont(){
				if(_top < 0) _top = 0;
				else if(_top+slider_h > scrollSliderH.height()) _top = scrollSliderH.height() - slider_h;
				scrollSlider.css('top', _top);
				scrollContent.css('top', -_top*slider_f);
			}
			this.scrollResize = function(){
				box_h = _box.height();
				cont_h = scrollContent.height();
				if(box_h < cont_h){
					_f = true;
					scrollBar.show();
					scrollContent.width(box_w - line_w);
					slider_h = Math.round(box_h/cont_h*scrollSliderH.height());
					if(slider_h < 5) slider_h = 5;
					scrollSlider.height(slider_h);
					slider_h = scrollSlider.height();
					slider_f = (cont_h - box_h)/(scrollSliderH.height() - scrollSlider.height());
					if(cont_h + scrollContent.position().top < box_h) scrollContent.css('top', -(cont_h - box_h));
					_top = - scrollContent.position().top/slider_f;
					scrollSlider.css('top', _top);
					_s1 = (scrollSliderH.height() - scrollSlider.height())/20;
					_s2 = (scrollSliderH.height() - scrollSlider.height())/3;
				}
				else{
					_f = false;
					scrollBar.hide();
					scrollContent.css({width: _box.width(), top: 0, left:0});
				}
			}
			/*
			setInterval(function(){
				if(_box.is(':visible') && cont_h != scrollContent.height()) _box.get(0).scrollResize();
			}, 200);
			*/
		}
		else{
			this.scrollResize();
		}
	}
});
}

///////////// Custom Selectbox ends /////////////

///////////// Lightbox photo slider Start /////////////

$(document).ready(function(){	
		$(".slider").easySlider({
			prevText: 'prev',
			nextText: 'next',
			firstText: 'first',
			lastText: 'last',
			firstShow: true,
			lastShow: true,
			horizontal: true, 
			continuous: false 		
		});
        $('.main-pic .zoom').lightBox({fixedNavigation:true});
		$('.photoshow .zoom').lightBox({fixedNavigation:true});
		$('.imagebox .zoom').lightBox({fixedNavigation:true});
		$('.block-imageBG .zoom').lightBox({fixedNavigation:true});
		$('.block-imageBg .zoom').lightBox({fixedNavigation:true});
		$('.block-image .zoom').lightBox({fixedNavigation:true});
});	
///////////// Lightbox photo slider Ends /////////////

///////////// Lightbox JS start /////////////

// Offering a Custom Alias support - More info: http://docs.jquery.com/Plugins/Authoring#Custom_Alias
(function($) {
	/**
	 * $ is an alias to jQuery object
	 */
	$.fn.lightBox = function(settings) {
		// Settings to configure the jQuery lightBox plugin how you like
		settings = jQuery.extend({
			// Configuration related to overlay
			overlayBgColor: 		'#000',		// (string) Background color to overlay; inform a hexadecimal value like: #RRGGBB. Where RR, GG, and BB are the hexadecimal values for the red, green, and blue values of the color.
			overlayOpacity:			0.85,		// (integer) Opacity value to overlay; inform: 0.X. Where X are number from 0 to 9
			// Configuration related to navigation
			fixedNavigation:		false,		// (boolean) Boolean that informs if the navigation (next and prev button) will be fixed or not in the interface.
			// Configuration related to images
			// Configuration related to container image box
			containerBorderSize:	10,			// (integer) If you adjust the padding in the CSS for the container, #lightbox-container-image-box, you will need to update this value
			containerResizeSpeed:	400,		// (integer) Specify the resize duration of container image. These number are miliseconds. 400 is default.
			// Configuration related to texts in caption. For example: Image 2 of 8. You can alter either "Image" and "of" texts.
			txtImage:				telekom_txtImage,	// (string) Specify text "Image"
			txtOf:					telekom_txtOf,		// (string) Specify text "of"
			// Configuration related to keyboard navigation
			keyToClose:				'c',		// (string) (c = close) Letter to close the jQuery lightBox interface. Beyond this letter, the letter X and the SCAPE key is used to.
			keyToPrev:				'p',		// (string) (p = previous) Letter to show the previous image
			keyToNext:				'n',		// (string) (n = next) Letter to show the next image.
			// Don´t alter these variables in any way
			imageArray:				[],
			activeImage:			0,
			activeThumbPage: 		0
		},settings);
		// Caching the jQuery object with all elements matched
		var jQueryMatchedObj = this; // This, in this context, refer to jQuery object
		/**
		 * Initializing the plugin calling the start function
		 *
		 * @return boolean false
		 */
		function _initialize() {
			_start(this,jQueryMatchedObj); // This, in this context, refer to object (link) which the user have clicked
			return false; // Avoid the browser following the link
		}
		/**
		 * Start the jQuery lightBox plugin
		 *
		 * @param object objClicked The object (link) which the user has clicked
		 * @param object jQueryMatchedObj The jQuery object with all elements matched
		 */
		function _start(objClicked,jQueryMatchedObj) {
			// Hime some elements to avoid conflict with overlay in IE. These elements appear above the overlay.
			$('embed, object, select').css({ 'visibility' : 'hidden' });
			// Call the function to create the markup structure; style some elements; assign events in some elements.
			_set_interface(objClicked);
			// Unset total images in imageArray
			settings.imageArray.length = 0;
			// Unset image active information
			settings.activeImage = 0;
			settings.thumbPage = 0;
			// We have an image set? Or just an image? Let´s see it.
			if ( jQueryMatchedObj.length == 1 ) {
				settings.imageArray.push(new Array(objClicked.getAttribute('href'),objClicked.getAttribute('title1')));
			} else {
				
				// Filter by specific parents
				var groupingParent = null; 
				var groups = ['.main-pic', '.photoshow', '.imagebox', '.block-imageBG', '.block-imageBg', '.block-image'];
				
				for (var i = 0; i < groups.length; i++) {
					if ($(objClicked).parents(groups[i]).length > 0) {
						groupingParent = $(objClicked).parents(groups[i]);
						break;
					}
				}
				
				// Add an Array (as many as we have), with href and title atributes, inside the Array that stores	 the images references		
				for ( var i = 0; i < jQueryMatchedObj.length; i++ ) {
					if (groupingParent == null) {
						settings.imageArray.push(new Array(jQueryMatchedObj[i].getAttribute('href'),jQueryMatchedObj[i].getAttribute('title1')));
					} else if (groupingParent.find($(jQueryMatchedObj[i])).length > 0) {
						settings.imageArray.push(new Array(jQueryMatchedObj[i].getAttribute('href'),jQueryMatchedObj[i].getAttribute('title1')));
					}
				}
			}
			while ( settings.imageArray[settings.activeImage][0] != objClicked.getAttribute('href') ) {
				settings.activeImage++;
			}
			// Call the function that prepares image exibition
			_set_image_to_view();
		}
		
		function _set_interface(objClicked) {
			// Apply the HTML markup into body tag
			if ($(objClicked).parent().parent().hasClass("imagebox") || $(objClicked).parent().hasClass("main-pic")) 
				$('body').append('<div id="jquery-overlay"></div><div id="jquery-lightbox"><div id="lightbox-container-image-box"><div id="lightbox-container-image"><img id="lightbox-image"><a href="#" id="lightbox-secNav-btnClose"></a><div id="lightbox-loading"><a href="#" id="lightbox-loading-link"></a></div></div></div><div id="lightbox-container-image-data-box"><div id="lightbox-container-image-data"><div id="lightbox-image-details"><span id="lightbox-image-details-caption" class="singleImg"></span></div><div id="lightbox-secNav"></div></div></div></div>');
			else
				$('body').append('<div id="jquery-overlay"></div><div id="jquery-lightbox"><div id="lightbox-container-image-box"><div id="lightbox-container-image"><div id="lightbox-thumbs"></div><img id="lightbox-image"><a href="#" id="lightbox-secNav-btnClose"></a><div style="" id="lightbox-nav"><a href="javascript:;" id="lightbox-nav-btnPrev"></a><a href="javascript:;" id="lightbox-nav-btnNext"></a></div><div id="lightbox-loading"><a href="#" id="lightbox-loading-link"></a></div></div></div><div id="lightbox-container-image-data-box"><div id="lightbox-container-image-data"><div id="lightbox-image-details"><span id="lightbox-image-details-caption"></span><span id="lightbox-image-details-currentNumber"></span></div><div id="lightbox-secNav"></div></div></div></div>');
			// Get page sizes
			var arrPageSizes = ___getPageSize();
			// Style overlay and show it
			$('#jquery-overlay').css({
				backgroundColor:	settings.overlayBgColor,
				opacity:			settings.overlayOpacity,
				width:				arrPageSizes[0],
				height:				arrPageSizes[1]
			}).fadeIn();
			// Get page scroll
			var arrPageScroll = ___getPageScroll();
			// Calculate top and left offset for the jquery-lightbox div object and show it
			$('#jquery-lightbox').css({
				top:	arrPageScroll[1] + (arrPageSizes[3] / 10),
				left:	arrPageScroll[0]
			}).show();
			// Assigning click events in elements to close overlay
//			$('#jquery-overlay,#jquery-lightbox').click(function() {
//				_finish();									
//			});
			// Assign the _finish function to lightbox-loading-link and lightbox-secNav-btnClose objects
			$('#lightbox-loading-link,#lightbox-secNav-btnClose').click(function() {
				_finish();
				return false;
			});
			/* load overview 
			$('#lightbox-secNav').click(function() {
				showOverview(objClicked);
			});*/
			// If window was resized, calculate the new overlay dimensions
			$(window).resize(function() {
				// Get page sizes

				var arrPageSizes = ___getPageSize();
				// Style overlay and show it
				$('#jquery-overlay').css({
					width:		arrPageSizes[0],
					height:		arrPageSizes[1]
				});
				// Get page scroll
				var arrPageScroll = ___getPageScroll();
				// Calculate top and left offset for the jquery-lightbox div object and show it
				$('#jquery-lightbox').css({
					top:	arrPageScroll[1] + (arrPageSizes[3] / 10),
					left:	arrPageScroll[0]
				});
			});
		}
		/* Show the thumbnail view */
		function showOverview(objClicked) {
			settings.activeThumbPage = Math.floor(settings.activeImage / 16);
			$("#lightbox-image, #lightbox-image-details-caption, #lightbox-secNav").hide();
			$('#lightbox-loading').show();
			// reset Thumbnail view
			$('#lightbox-thumbs').empty();
			_resize_container_image_box(650,410,true);
			// get thumbnail URLs
			$(objClicked).parents('.photoshow').find('.thumbnails .page_1 LI A').each(function(index,element) {
				var thumbFile = $(element).attr('href');
				$('#lightbox-thumbs').append('<a href="#'+index+'"><img src="'+thumbFile+'" /></a>');
			});
			$('#lightbox-loading').hide();
			$('#lightbox-thumbs').show();
			// Handle click on thumb - go to single image
			$('#lightbox-thumbs A').click(function(){
				settings.activeImage = parseInt($(this).attr('href').substr(1));
				$('#lightbox-thumbs').hide();
				_set_image_to_view();
				$("#lightbox-image, #lightbox-image-details-caption, #lightbox-secNav").show();
				_show_image();
				return false;
			})
		}
		/* Prepares image exibition; doing a image´s preloader to calculate it´s size */
		function _set_image_to_view() { 
			// Show the loading
			$('#lightbox-loading').show();
			if ( settings.fixedNavigation ) {
				$('#lightbox-image,#lightbox-container-image-data-box,#lightbox-image-details-currentNumber').hide();
			} else {
				// Hide some elements
				$('#lightbox-image,#lightbox-nav,#lightbox-nav-btnPrev,#lightbox-nav-btnNext,#lightbox-container-image-data-box,#lightbox-image-details-currentNumber').hide();
			}
			// Image preload process
			var objImagePreloader = new Image();
			objImagePreloader.onload = function() {
				$('#lightbox-image').attr('src',settings.imageArray[settings.activeImage][0]);
				// Perform an effect on the image container resizing it
				_resize_container_image_box(objImagePreloader.width,objImagePreloader.height);
				//	clear onLoad, IE behaves irratically with animated gifs otherwise
				objImagePreloader.onload=function(){};
			};
			objImagePreloader.src = settings.imageArray[settings.activeImage][0];
		};
		/**
		 * Perfomance an effect in the image container resizing it
		 *
		 * @param integer intImageWidth The image´s width that will be showed
		 * @param integer intImageHeight The image´s height that will be showed
		 */
		function _resize_container_image_box(intImageWidth,intImageHeight,boolOverview) {
			// Get current width and height
			var intCurrentWidth = $('#lightbox-container-image-box').width();
			var intCurrentHeight = $('#lightbox-container-image-box').height();
			// Get the width and height of the selected image plus the padding
			var intWidth = (intImageWidth + (settings.containerBorderSize * 2)); // Plus the image´s width and the left and right padding value
			var intHeight = (intImageHeight + (settings.containerBorderSize * 2)); // Plus the image´s height and the left and right padding value
			// Diferences
			var intDiffW = intCurrentWidth - intWidth;
			var intDiffH = intCurrentHeight - intHeight;
			// Perfomance the effect
			$('#lightbox-container-image-box').animate({ width: intWidth, height: intHeight },settings.containerResizeSpeed,function() { if(!boolOverview) _show_image(); });
			if ( ( intDiffW == 0 ) && ( intDiffH == 0 ) ) {
				if ( $.browser.msie ) {
					___pause(250);
				} else {
					___pause(100);	
				}
			} 
			$('#lightbox-container-image-data-box').css({ width: intImageWidth });
			$('#lightbox-nav-btnPrev,#lightbox-nav-btnNext').css({ height: intImageHeight + (settings.containerBorderSize * 2) });
		};
		/**
		 * Show the prepared image
		 *
		 */
		function _show_image() {
			$('#lightbox-loading').hide();
			$('#lightbox-image').fadeIn(function() {
				_set_navigation();
				_show_image_data();
			});
			_preload_neighbor_images();
		};
		/**
		 * Show the image information
		 *
		 */
		function _show_image_data() {
			$('#lightbox-container-image-data-box').slideDown('fast');
			$('#lightbox-image-details-caption').hide();
			if ( settings.imageArray[settings.activeImage][1] ) {
				$('#lightbox-image-details-caption').html(settings.imageArray[settings.activeImage][1]).show();
			}
			// If we have an image set, display 'Image X of X'
			if ( settings.imageArray.length > 1 ) {
				$('#lightbox-image-details-currentNumber').html(settings.txtImage + ' ' + ( settings.activeImage + 1 ) + ' ' + settings.txtOf + ' ' + settings.imageArray.length).show();
			}	
			$('#lightbox-image-details-caption .chk-lit').each(sync2lightbox);
		}
		/**
		 * Display the button navigations
		 *
		 */
		function _set_navigation() {
			$('#lightbox-nav').show();

			// Instead to define this configuration in CSS file, we define here. And it´s need to IE. Just.
			//$('#lightbox-nav-btnPrev,#lightbox-nav-btnNext').css({ 'background' : 'transparent url(' + settings.imageBlank + ') no-repeat' });
			
			if ( settings.fixedNavigation ) {
				$('#lightbox-nav-btnPrev')
					.unbind()
					.bind('click',function() {
						settings.activeImage = _get_previous_image_index();
						_set_image_to_view();
						return false;
					});
			} else {
				// Show the images button for Prev buttons
				$('#lightbox-nav-btnPrev').unbind().hover(function() {
					$(this)
				},function() {
					$(this)
				}).show().bind('click',function() {
					settings.activeImage = _get_previous_image_index();
					_set_image_to_view();
					return false;
				});
			}
			
			// Show the next button
			if ( settings.fixedNavigation ) {
				$('#lightbox-nav-btnNext')
					.unbind()
					.bind('click',function() {
						settings.activeImage = _get_next_image_index();
						_set_image_to_view();
						return false;
					});
			} else {
				// Show the images button for Next buttons
				$('#lightbox-nav-btnNext').unbind().hover(function() {
					$(this)
				},function() {
					$(this).css({ 'background' : 'transparent url(' + settings.imageBlank + ') no-repeat' });
				}).show().bind('click',function() {
					settings.activeImage = _get_next_image_index();;
					_set_image_to_view();
					return false;
				});
			}
			
			// Enable keyboard navigation
			_enable_keyboard_navigation();
		}
		
		function _get_previous_image_index() {
			if (settings.activeImage > 0) {
				return settings.activeImage - 1;
			}
			return settings.imageArray.length - 1;
		}
		
		function _get_next_image_index() {
			return (settings.activeImage+1) % settings.imageArray.length;
		}
		
		/**
		 * Enable a support to keyboard navigation
		 *
		 */
		function _enable_keyboard_navigation() {
			$(document).keydown(function(objEvent) {
				_keyboard_action(objEvent);
			});
		}
		/**
		 * Disable the support to keyboard navigation
		 *
		 */
		function _disable_keyboard_navigation() {
			$(document).unbind();
		}
		/**
		 * Perform the keyboard actions
		 *
		 */
		function _keyboard_action(objEvent) {
			// To ie
			if ( objEvent == null ) {
				keycode = event.keyCode;
				escapeKey = 27;
			// To Mozilla
			} else {
				keycode = objEvent.keyCode;
				escapeKey = objEvent.DOM_VK_ESCAPE;
			}
			// Get the key in lower case form
			key = String.fromCharCode(keycode).toLowerCase();
			// Verify the keys to close the ligthBox
			if ( ( key == settings.keyToClose ) || ( key == 'x' ) || ( keycode == escapeKey ) ) {
				_finish();
			}
			// Verify the key to show the previous image
			if ( ( key == settings.keyToPrev ) || ( keycode == 37 ) ) {
				// If we´re not showing the first image, call the previous
				if ( settings.activeImage != 0 ) {
					settings.activeImage = settings.activeImage - 1;
					_set_image_to_view();
					_disable_keyboard_navigation();
				}
			}
			// Verify the key to show the next image
			if ( ( key == settings.keyToNext ) || ( keycode == 39 ) ) {
				// If we´re not showing the last image, call the next
				if ( settings.activeImage != ( settings.imageArray.length - 1 ) ) {
					settings.activeImage = settings.activeImage + 1;
					_set_image_to_view();
					_disable_keyboard_navigation();
				}
			}
		}
		/**
		 * Preload prev and next images being showed
		 *
		 */
		function _preload_neighbor_images() {
			if ( (settings.imageArray.length -1) > settings.activeImage ) {
				objNext = new Image();
				objNext.src = settings.imageArray[settings.activeImage + 1][0];
			}
			if ( settings.activeImage > 0 ) {

				objPrev = new Image();
				objPrev.src = settings.imageArray[settings.activeImage -1][0];
			}
		}
		/**
		 * Remove jQuery lightBox plugin HTML markup
		 *
		 */
		function _finish() {
			$('#jquery-lightbox').remove();
			$('#jquery-overlay').fadeOut(function() { $('#jquery-overlay').remove(); });
			// Show some elements to avoid conflict with overlay in IE. These elements appear above the overlay.
			$('embed, object, select').css({ 'visibility' : 'visible' });
		}
		/**
		 / THIRD FUNCTION
		 * getPageSize() by quirksmode.com
		 *
		 * @return Array Return an array with page width, height and window width, height
		 */
		function ___getPageSize() {
			var xScroll, yScroll;
			if (window.innerHeight && window.scrollMaxY) {	
				xScroll = window.innerWidth + window.scrollMaxX;
				yScroll = window.innerHeight + window.scrollMaxY;
			} else if (document.body.scrollHeight > document.body.offsetHeight){ // all but Explorer Mac
				xScroll = document.body.scrollWidth;
				yScroll = document.body.scrollHeight;
			} else { // Explorer Mac...would also work in Explorer 6 Strict, Mozilla and Safari
				xScroll = document.body.offsetWidth;
				yScroll = document.body.offsetHeight;
			}
			var windowWidth, windowHeight;
			if (self.innerHeight) {	// all except Explorer
				if(document.documentElement.clientWidth){
					windowWidth = document.documentElement.clientWidth; 
				} else {
					windowWidth = self.innerWidth;
				}
				windowHeight = self.innerHeight;
			} else if (document.documentElement && document.documentElement.clientHeight) { // Explorer 6 Strict Mode
				windowWidth = document.documentElement.clientWidth;
				windowHeight = document.documentElement.clientHeight;
			} else if (document.body) { // other Explorers
				windowWidth = document.body.clientWidth;
				windowHeight = document.body.clientHeight;
			}	
			// for small pages with total height less then height of the viewport
			if(yScroll < windowHeight){
				pageHeight = windowHeight;
			} else { 
				pageHeight = yScroll;
			}
			// for small pages with total width less then width of the viewport
			if(xScroll < windowWidth){	
				pageWidth = xScroll;		
			} else {
				pageWidth = windowWidth;
			}
			arrayPageSize = new Array(pageWidth,pageHeight,windowWidth,windowHeight);
			return arrayPageSize;
		};
		/**
		 / THIRD FUNCTION
		 * getPageScroll() by quirksmode.com
		 *
		 * @return Array Return an array with x,y page scroll values.
		 */
		function ___getPageScroll() {
			var xScroll, yScroll;
			if (self.pageYOffset) {
				yScroll = self.pageYOffset;
				xScroll = self.pageXOffset;
			} else if (document.documentElement && document.documentElement.scrollTop) {	 // Explorer 6 Strict
				yScroll = document.documentElement.scrollTop;
				xScroll = document.documentElement.scrollLeft;
			} else if (document.body) {// all other Explorers
				yScroll = document.body.scrollTop;
				xScroll = document.body.scrollLeft;	
			}
			arrayPageScroll = new Array(xScroll,yScroll);
			return arrayPageScroll;
		};
		 /**
		  * Stop the code execution from a escified time in milisecond
		  *
		  */
		 function ___pause(ms) {
			var date = new Date(); 
			curDate = null;
			do { var curDate = new Date(); }
			while ( curDate - date < ms);
		 };
		// Return the jQuery object for chaining. The unbind method is used to avoid click conflict when the plugin is called more than once
		return this.unbind('click').click(_initialize);
	};
})(jQuery); // Call and execute the function immediately passing the jQuery object

///////////// Lightbox JS Ends /////////////

///////////// Checkbox Synchronization start /////////////
// For Download pages - syncs checkboxes in list and preview, writes description to big image caption (via "title1")
function initCheckBoxes() {
 $(".chk-lit").each(syncchecked);
 $(".chk-lit").change(syncchecked);
};

function syncchecked() {
  var dv = $("<div>");
  var ul = $('<ul class="list">')
  dv.append(ul);
  ul.html($(this).parent().parent().html());

  if ($(this).is(':checked'))
   ul.find(".chk-lit").attr('checked', 'checked');
  else
   ul.find(".chk-lit").removeAttr('checked');

  ul.find(".chk-lit").removeAttr('id');
  ul.find(".chk-lit").attr('ref-id', this.id);
  ul.find(".chk-lit").attr('onchange', 'lightboxcheck(event)');
  $(this).parent().parent().parent().find("a.zoom").not("[title1]").attr('title1', dv.html());
 }

function lightboxcheck(e) {
	 var obj;
	 if (e.target)
	  obj = e.target;
	 else if (e.srcElement)
	  obj = e.srcElement;
	 else return;
	 
	 var id = $(obj).attr('ref-id');
	 var checked1 = $(obj).is(':checked');
	 var ref = $("#"+id);
	 if (checked1)
	  $(ref).attr('checked', 'checked');
	 else
	  $(ref).removeAttr('checked');
	  
	 $(ref).each(syncchecked);
}
function sync2lightbox(){
	 var id = $(this).attr('ref-id'); // "this" is the checkbox in the lightbox
	 var ref = $("#"+id);
	 var checked1 = ref.is(':checked');
	 if (checked1)
	  $(this).attr('checked', 'checked');
	 else
	  $(this).removeAttr('checked');
}
///////////// Checkbox Synchronization ends /////////////

///////////// TableStyle JS ends /////////////

///////////// Calender Date-Time JS start /////////////

(function($) {

	$.fn.dynDateTime = function(options) {
	  
		  // plugin defaults
		  $.fn.dynDateTime.defaults = {
			displayArea:  null,
			button:       null,
			eventName:    "click",
			ifFormat:     "%d.%m.%Y",
			daFormat:     "%d.%m.%Y",
			singleClick:  true,
			dateStatusFunc: null,
			dateText:     null,
			firstDay:     null,
			align:        "Br",
			range:        [1900, 2999],
			weekNumbers:  true,
			flat:         null,
			flatCallback: null,
			onSelect:     null,
			onClose:      null,
			onUpdate:     null,
			date:         null,
			showsTime:    false,
			timeFormat:   "24",
			electric:     true,
			step:         2,
			position:     null,
			cache:        false,
			showOthers:   false,
			multiple:     null,
			debug:        false
		  };		
		
		var opts = $.extend({}, $.fn.dynDateTime.defaults, options);
	
		return this.each(function() {
		
			//opts are shared per jQuery call; create per inputField closures of non-shared values for each instance
			var this_inputField = this;
			var this_displayArea = null;
			var this_button = null;
			var this_flat = null;
			if(opts.displayArea) {
				try {
					this_displayArea = eval("jQuery(this)" + opts.displayArea + ".get(0);");
				} catch (err) {
					opts.displayArea = null;
				}
			}
			if(opts.button) {
				try {
					this_button = eval("jQuery(this)" + opts.button + ".get(0);");
				} catch (err) {
					opts.button = null;
				}
			}
			if(opts.flat) {
				try {
					this_flat = eval("jQuery(this)" + opts.flat + ".get(0);");
				} catch (err) {
					opts.flat = null;
				}
			}

			
		
			if (!(this_flat || opts.multiple || this_inputField || this_displayArea || this_button)) {
				log("opts");
				//nothing to do
				return;
			}
			
			//default onSelect
			function onSelect(cal) {
				var p = cal.opts;
				var update = (cal.dateClicked || p.electric);
				if (update && this_inputField) {
					this_inputField.value = cal.date.print(p.ifFormat);
					if (typeof this_inputField.onchange == "function")
						this_inputField.onchange();
				}
				if (update && this_displayArea)
					this_displayArea.innerHTML = cal.date.print(p.daFormat);
				if (update && typeof p.onUpdate == "function")
					p.onUpdate(cal);
				if (update && p.flat) {
					if (typeof p.flatCallback == "function")
						p.flatCallback(cal);
				}
				if (update && p.singleClick && cal.dateClicked)
					cal.callCloseHandler();
			};
		
			//flat setup
			if (this_flat != null) {

				var cal = new Calendar(opts.firstDay, opts.date, opts.onSelect || onSelect);
				cal.showsOtherMonths = opts.showOthers;
				cal.showsTime = opts.showsTime;
				cal.time24 = (opts.timeFormat == "24");
				cal.opts = opts;
				cal.weekNumbers = opts.weekNumbers;
				cal.setRange(opts.range[0], opts.range[1]);
				cal.setDateStatusHandler(opts.dateStatusFunc);
				cal.getDateText = opts.dateText;
				if (opts.ifFormat) {
					cal.setDateFormat(opts.ifFormat);
				}
				if (this_inputField && typeof this_inputField.value == "string") {
					//cal.parseDate(this_inputField.value);
					log("rar");
				}
				cal.create(this_flat);
				cal.show();
				return;
			}
		
			//find the element to mount show/hide event 
			var triggerEl = this_button || this_displayArea || this_inputField  ;

			//bolt on event
			triggerEl["on" + opts.eventName] = function() {
				log("clicked");
				var dateEl = this_inputField || this_displayArea;
				var dateFmt = this_inputField ? opts.ifFormat : opts.daFormat;
				var mustCreate = false;
				var cal = window.calendar;
				if (dateEl)
					opts.date = Date.parseDate(dateEl.value || dateEl.innerHTML, dateFmt);
				if (!(cal && opts.cache)) {
					window.calendar = cal = new Calendar(opts.firstDay,
									     opts.date,
									     opts.onSelect || onSelect,
									     opts.onClose || function(cal) { cal.hide(); });
					cal.showsTime = opts.showsTime;
					cal.time24 = (opts.timeFormat == "24");
					cal.weekNumbers = opts.weekNumbers;
					mustCreate = true;
				} else {
					if (opts.date)
						cal.setDate(opts.date);
					cal.hide();
				}
				if (opts.multiple) {
					cal.multiple = {};
					for (var i = opts.multiple.length; --i >= 0;) {
						var d = opts.multiple[i];
						var ds = d.print("%Y%m%d");
						cal.multiple[ds] = d;
					}
				}
				cal.showsOtherMonths = opts.showOthers;
				cal.yearStep = opts.step;
				cal.setRange(opts.range[0], opts.range[1]);
				cal.opts = opts;
				cal.setDateStatusHandler(opts.dateStatusFunc);
				cal.getDateText = opts.dateText;
				cal.setDateFormat(dateFmt);
				if (mustCreate)
					cal.create();
				cal.refresh();
				if (!opts.position)
					cal.showAtElement(this_button || this_displayArea || this_inputField, opts.align);
				else
					cal.showAt(opts.position[0], opts.position[1]);
				return false;
			};
		});
		
		// private function for debugging
		function log(msg) {
			if(opts.debug) {
				window.loadFirebugConsole(); // file:// based access seems to disable this for me!
				if (window.console && window.console.log ) window.console.log("dynDateTime: " + msg);
			}
		};
	};
})(jQuery);

// Begin old dynarch code

/*  Copyright Mihai Bazon, 2002-2005  |  www.bazon.net/mishoo
 * -----------------------------------------------------------
 *
 * The DHTML Calendar, version 1.0 "It is happening again"
 *
 * Details and latest version at:
 * www.dynarch.com/projects/calendar
 *
 * This script is developed by Dynarch.com.  Visit us at www.dynarch.com.
 *
 * This script is distributed under the GNU Lesser General Public License.
 * Read the entire license text here: http://www.gnu.org/licenses/lgpl.html
 */

// $Id: calendar.js,v 1.51 2005/03/07 16:44:31 mishoo Exp $

/** The Calendar object constructor. */
Calendar = function (firstDayOfWeek, dateStr, onSelected, onClose) {
	// member variables
	this.activeDiv = null;
	this.currentDateEl = null;
	this.getDateStatus = null;
	this.getDateToolTip = null;
	this.getDateText = null;
	this.timeout = null;
	this.onSelected = onSelected || null;
	this.onClose = onClose || null;
	this.dragging = false;
	this.hidden = false;
	this.minYear = 1970;
	this.maxYear = 2050;
	this.dateFormat = Calendar._TT["DEF_DATE_FORMAT"];
	this.ttDateFormat = Calendar._TT["TT_DATE_FORMAT"];
	this.isPopup = true;
	this.weekNumbers = true;
	this.firstDayOfWeek = typeof firstDayOfWeek == "number" ? firstDayOfWeek : Calendar._FD; // 0 for Sunday, 1 for Monday, etc.
	this.showsOtherMonths = false;
	this.dateStr = dateStr;
	this.ar_days = null;
	this.showsTime = false;
	this.time24 = true;
	this.yearStep = 2;
	this.hiliteToday = true;
	this.multiple = null;
	// HTML elements
	this.table = null;
	this.element = null;
	this.tbody = null;
	this.firstdayname = null;
	// Combo boxes
	this.monthsCombo = null;
	this.yearsCombo = null;
	this.hilitedMonth = null;
	this.activeMonth = null;
	this.hilitedYear = null;
	this.activeYear = null;
	// Information
	this.dateClicked = false;

	// one-time initializations
	if (typeof Calendar._SDN == "undefined") {
		// table of short day names
		if (typeof Calendar._SDN_len == "undefined")
			Calendar._SDN_len = 3;
		var ar = new Array();
		for (var i = 8; i > 0;) {
			ar[--i] = Calendar._DN[i].substr(0, Calendar._SDN_len);
		}
		Calendar._SDN = ar;
		// table of short month names
		if (typeof Calendar._SMN_len == "undefined")
			Calendar._SMN_len = 3;
		ar = new Array();
		for (var i = 12; i > 0;) {
			ar[--i] = Calendar._MN[i].substr(0, Calendar._SMN_len);
		}
		Calendar._SMN = ar;
	}
};

// ** constants

/// "static", needed for event handlers.
Calendar._C = null;

/// detect a special case of "web browser"
Calendar.is_ie = ( /msie/i.test(navigator.userAgent) &&
		   !/opera/i.test(navigator.userAgent) );

Calendar.is_ie5 = ( Calendar.is_ie && /msie 5\.0/i.test(navigator.userAgent) );

/// detect Opera browser
Calendar.is_opera = /opera/i.test(navigator.userAgent);

/// detect KHTML-based browsers
Calendar.is_khtml = /Konqueror|Safari|KHTML/i.test(navigator.userAgent);

// BEGIN: UTILITY FUNCTIONS; beware that these might be moved into a separate
//        library, at some point.

Calendar.getAbsolutePos = function(el) {
	var SL = 0, ST = 0;
	var is_div = /^div$/i.test(el.tagName);
	if (is_div && el.scrollLeft)
		
		SL = el.scrollLeft;
	if (is_div && el.scrollTop)
		ST = el.scrollTop;
	var r = { x: el.offsetLeft - SL, y: el.offsetTop - ST };
	if (el.offsetParent) {
		var tmp = this.getAbsolutePos(el.offsetParent);
		r.x += tmp.x;
		r.y += tmp.y;
	}
	return r;
};

Calendar.isRelated = function (el, evt) {
	var related = evt.relatedTarget;
	if (!related) {
		var type = evt.type;
		if (type == "mouseover") {
			related = evt.fromElement;
		} else if (type == "mouseout") {
			related = evt.toElement;
		}
	}
	while (related) {
		if (related == el) {
			return true;
		}
		related = related.parentNode;
	}
	return false;
};

Calendar.removeClass = function(el, className) {
	if (!(el && el.className)) {
		return;
	}
	var cls = el.className.split(" ");
	var ar = new Array();
	for (var i = cls.length; i > 0;) {
		if (cls[--i] != className) {
			ar[ar.length] = cls[i];
		}
	}
	el.className = ar.join(" ");
};

Calendar.addClass = function(el, className) {
	Calendar.removeClass(el, className);
	el.className += " " + className;
};

// FIXME: the following 2 functions totally suck, are useless and should be replaced immediately.
Calendar.getElement = function(ev) {
	var f = Calendar.is_ie ? window.event.srcElement : ev.currentTarget;
	while (f.nodeType != 1 || /^div$/i.test(f.tagName))
		f = f.parentNode;
	return f;
};

Calendar.getTargetElement = function(ev) {
	var f = Calendar.is_ie ? window.event.srcElement : ev.target;
	while (f.nodeType != 1)
		f = f.parentNode;
	return f;
};

Calendar.stopEvent = function(ev) {
	ev || (ev = window.event);
	if (Calendar.is_ie) {
		ev.cancelBubble = true;
		ev.returnValue = false;
	} else {
		ev.preventDefault();
		ev.stopPropagation();
	}
	return false;
};

Calendar.addEvent = function(el, evname, func) {
	if (el.attachEvent) { // IE
		el.attachEvent("on" + evname, func);
	} else if (el.addEventListener) { // Gecko / W3C
		el.addEventListener(evname, func, true);
	} else {
		el["on" + evname] = func;
	}
};

Calendar.removeEvent = function(el, evname, func) {
	if (el.detachEvent) { // IE
		el.detachEvent("on" + evname, func);
	} else if (el.removeEventListener) { // Gecko / W3C
		el.removeEventListener(evname, func, true);
	} else {
		el["on" + evname] = null;
	}
};

Calendar.createElement = function(type, parent) {
	var el = null;
	if (document.createElementNS) {
		// use the XHTML namespace; IE won't normally get here unless
		// _they_ "fix" the DOM2 implementation.
		el = document.createElementNS("http://www.w3.org/1999/xhtml", type);
	} else {
		el = document.createElement(type);
	}
	if (typeof parent != "undefined") {
		parent.appendChild(el);
	}
	return el;
};

// END: UTILITY FUNCTIONS

// BEGIN: CALENDAR STATIC FUNCTIONS

/** link-styles--internal -- adds a set of events to make some element behave like a button. */
Calendar._add_evs = function(el) {
	with (Calendar) {
		addEvent(el, "mouseover", dayMouseOver);
		addEvent(el, "mousedown", dayMouseDown);
		addEvent(el, "mouseout", dayMouseOut);
		if (is_ie) {
			addEvent(el, "dblclick", dayMouseDblClick);
			el.setAttribute("unselectable", true);
		}
	}
};

Calendar.findMonth = function(el) {
	if (typeof el.month != "undefined") {
		return el;
	} else if (typeof el.parentNode.month != "undefined") {
		return el.parentNode;
	}
	return null;
};

Calendar.findYear = function(el) {
	if (typeof el.year != "undefined") {
		return el;
	} else if (typeof el.parentNode.year != "undefined") {
		return el.parentNode;
	}
	return null;
};

Calendar.showMonthsCombo = function () {
	var cal = Calendar._C;
	if (!cal) {
		return false;
	}
	var cal = cal;
	var cd = cal.activeDiv;
	var mc = cal.monthsCombo;
	if (cal.hilitedMonth) {
		Calendar.removeClass(cal.hilitedMonth, "hilite");
	}
	if (cal.activeMonth) {
		Calendar.removeClass(cal.activeMonth, "active");
	}
	var mon = cal.monthsCombo.getElementsByTagName("div")[cal.date.getMonth()];
	Calendar.addClass(mon, "active");
	cal.activeMonth = mon;
	var s = mc.style;
	s.display = "block";
	if (cd.navtype < 0)
		s.left = cd.offsetLeft + "px";
	else {
		var mcw = mc.offsetWidth;
		if (typeof mcw == "undefined")
			// Konqueror brain-dead techniques
			mcw = 50;
		s.left = (cd.offsetLeft + cd.offsetWidth - mcw) + "px";
	}
	s.top = (cd.offsetTop + cd.offsetHeight) + "px";
};

Calendar.showYearsCombo = function (fwd) {
	var cal = Calendar._C;
	if (!cal) {
		return false;
	}
	var cal = cal;
	var cd = cal.activeDiv;
	var yc = cal.yearsCombo;
	if (cal.hilitedYear) {
		Calendar.removeClass(cal.hilitedYear, "hilite");
	}
	if (cal.activeYear) {
		Calendar.removeClass(cal.activeYear, "active");
	}
	cal.activeYear = null;
	var Y = cal.date.getFullYear() + (fwd ? 1 : -1);
	var yr = yc.firstChild;
	var show = false;
	for (var i = 12; i > 0; --i) {
		if (Y >= cal.minYear && Y <= cal.maxYear) {
			yr.innerHTML = Y;
			yr.year = Y;
			yr.style.display = "block";
			show = true;
		} else {
			yr.style.display = "none";
		}
		yr = yr.nextSibling;
		Y += fwd ? cal.yearStep : -cal.yearStep;
	}
	if (show) {
		var s = yc.style;
		s.display = "block";
		if (cd.navtype < 0)
			s.left = cd.offsetLeft + "px";
		else {
			var ycw = yc.offsetWidth;
			if (typeof ycw == "undefined")
				// Konqueror brain-dead techniques
				ycw = 50;
			s.left = (cd.offsetLeft + cd.offsetWidth - ycw) + "px";
		}
		s.top = (cd.offsetTop + cd.offsetHeight) + "px";
	}
};

// event handlers

Calendar.tableMouseUp = function(ev) {
	var cal = Calendar._C;
	if (!cal) {
		return false;
	}
	if (cal.timeout) {
		clearTimeout(cal.timeout);
	}
	var el = cal.activeDiv;
	if (!el) {
		return false;
	}
	var target = Calendar.getTargetElement(ev);
	ev || (ev = window.event);
	Calendar.removeClass(el, "active");
	if (target == el || target.parentNode == el) {
		Calendar.cellClick(el, ev);
	}
	var mon = Calendar.findMonth(target);
	var date = null;
	if (mon) {
		date = new Date(cal.date);
		if (mon.month != date.getMonth()) {
			date.setMonth(mon.month);
			cal.setDate(date);
			cal.dateClicked = false;
			cal.callHandler();
		}
	} else {
		var year = Calendar.findYear(target);
		if (year) {
			date = new Date(cal.date);
			if (year.year != date.getFullYear()) {
				date.setFullYear(year.year);
				cal.setDate(date);
				cal.dateClicked = false;
				cal.callHandler();
			}
		}
	}
	with (Calendar) {
		removeEvent(document, "mouseup", tableMouseUp);
		removeEvent(document, "mouseover", tableMouseOver);
		removeEvent(document, "mousemove", tableMouseOver);
		cal._hideCombos();
		_C = null;
		return stopEvent(ev);
	}
};

Calendar.tableMouseOver = function (ev) {
	var cal = Calendar._C;
	if (!cal) {
		return;
	}
	var el = cal.activeDiv;
	var target = Calendar.getTargetElement(ev);
	if (target == el || target.parentNode == el) {
		Calendar.addClass(el, "hilite active");
		Calendar.addClass(el.parentNode, "rowhilite");
	} else {
		if (typeof el.navtype == "undefined" || (el.navtype != 50 && (el.navtype == 0 || Math.abs(el.navtype) > 2)))
			Calendar.removeClass(el, "active");
		Calendar.removeClass(el, "hilite");
		Calendar.removeClass(el.parentNode, "rowhilite");
	}
	ev || (ev = window.event);
	if (el.navtype == 50 && target != el) {
		var pos = Calendar.getAbsolutePos(el);
		var w = el.offsetWidth;
		var x = ev.clientX;
		var dx;
		var decrease = true;
		if (x > pos.x + w) {
			dx = x - pos.x - w;
			decrease = false;
		} else
			dx = pos.x - x;

		if (dx < 0) dx = 0;
		var range = el._range;
		var current = el._current;
		var count = Math.floor(dx / 10) % range.length;
		for (var i = range.length; --i >= 0;)
			if (range[i] == current)
				break;
		while (count-- > 0)
			if (decrease) {
				if (--i < 0)
					i = range.length - 1;
			} else if ( ++i >= range.length )
				i = 0;
		var newval = range[i];
		el.innerHTML = newval;

		cal.onUpdateTime();
	}
	var mon = Calendar.findMonth(target);
	if (mon) {
		if (mon.month != cal.date.getMonth()) {
			if (cal.hilitedMonth) {
				Calendar.removeClass(cal.hilitedMonth, "hilite");
			}
			Calendar.addClass(mon, "hilite");
			cal.hilitedMonth = mon;
		} else if (cal.hilitedMonth) {
			Calendar.removeClass(cal.hilitedMonth, "hilite");
		}
	} else {
		if (cal.hilitedMonth) {
			Calendar.removeClass(cal.hilitedMonth, "hilite");
		}
		var year = Calendar.findYear(target);
		if (year) {
			if (year.year != cal.date.getFullYear()) {
				if (cal.hilitedYear) {
					Calendar.removeClass(cal.hilitedYear, "hilite");
				}
				Calendar.addClass(year, "hilite");
				cal.hilitedYear = year;
			} else if (cal.hilitedYear) {
				Calendar.removeClass(cal.hilitedYear, "hilite");
			}
		} else if (cal.hilitedYear) {
			Calendar.removeClass(cal.hilitedYear, "hilite");
		}
	}
	return Calendar.stopEvent(ev);
};

Calendar.tableMouseDown = function (ev) {
	if (Calendar.getTargetElement(ev) == Calendar.getElement(ev)) {
		return Calendar.stopEvent(ev);
	}
};

Calendar.calDragIt = function (ev) {
	var cal = Calendar._C;
	if (!(cal && cal.dragging)) {
		return false;
	}
	var posX;
	var posY;
	if (Calendar.is_ie) {
		posY = window.event.clientY + document.body.scrollTop;
		posX = window.event.clientX + document.body.scrollLeft;
	} else {
		posX = ev.pageX;
		posY = ev.pageY;
	}
	cal.hideShowCovered();
	var st = cal.element.style;
	st.left = (posX - cal.xOffs) + "px";
	st.top = (posY - cal.yOffs) + "px";
	return Calendar.stopEvent(ev);
};

Calendar.calDragEnd = function (ev) {
	var cal = Calendar._C;
	if (!cal) {
		return false;
	}
	cal.dragging = false;
	with (Calendar) {
		removeEvent(document, "mousemove", calDragIt);
		removeEvent(document, "mouseup", calDragEnd);
		tableMouseUp(ev);
	}
	cal.hideShowCovered();
};

Calendar.dayMouseDown = function(ev) {
	var el = Calendar.getElement(ev);
	if (el.disabled) {
		return false;
	}
	var cal = el.calendar;
	cal.activeDiv = el;
	Calendar._C = cal;
	if (el.navtype != 300) with (Calendar) {
		if (el.navtype == 50) {
			el._current = el.innerHTML;
			addEvent(document, "mousemove", tableMouseOver);
		} else
			addEvent(document, Calendar.is_ie5 ? "mousemove" : "mouseover", tableMouseOver);
		addClass(el, "hilite active");
		addEvent(document, "mouseup", tableMouseUp);
	} else if (cal.isPopup) {
		cal._dragStart(ev);
	}
	if (el.navtype == -1 || el.navtype == 1) {
		if (cal.timeout) clearTimeout(cal.timeout);
		cal.timeout = setTimeout("Calendar.showMonthsCombo()", 250);
	} else if (el.navtype == -2 || el.navtype == 2) {
		if (cal.timeout) clearTimeout(cal.timeout);
		cal.timeout = setTimeout((el.navtype > 0) ? "Calendar.showYearsCombo(true)" : "Calendar.showYearsCombo(false)", 250);
	} else {
		cal.timeout = null;
	}
	return Calendar.stopEvent(ev);
};

Calendar.dayMouseDblClick = function(ev) {
	Calendar.cellClick(Calendar.getElement(ev), ev || window.event);
	if (Calendar.is_ie) {
		document.selection.empty();
	}
};

Calendar.dayMouseOver = function(ev) {
	var el = Calendar.getElement(ev);
	if (Calendar.isRelated(el, ev) || Calendar._C || el.disabled) {
		return false;
	}
	if (el.ttip) {
		if (el.ttip.substr(0, 1) == "_") {
			el.ttip = el.caldate.print(el.calendar.ttDateFormat) + el.ttip.substr(1);
		}
		el.calendar.tooltips.innerHTML = el.ttip;
	}
	if (el.navtype != 300) {
		Calendar.addClass(el, "hilite");
		if (el.caldate) {
			Calendar.addClass(el.parentNode, "rowhilite");
		}
	}
	return Calendar.stopEvent(ev);
};

Calendar.dayMouseOut = function(ev) {
	with (Calendar) {
		var el = getElement(ev);
		if (isRelated(el, ev) || _C || el.disabled)
			return false;

		removeClass(el, "hilite");
		if (el.caldate)
			removeClass(el.parentNode, "rowhilite");
		if (el.calendar)
			el.calendar.tooltips.innerHTML = _TT["SEL_DATE"];
		return stopEvent(ev);
	}
};

/**
 *  A generic "click" handler :) handles all types of buttons defined in this
 *  calendar.
 */
Calendar.cellClick = function(el, ev) {
	var cal = el.calendar;
	var closing = false;
	var newdate = false;
	var date = null;
	if (typeof el.navtype == "undefined") {
		if (cal.currentDateEl) {
			Calendar.removeClass(cal.currentDateEl, "selected");
			Calendar.addClass(el, "selected");
			closing = (cal.currentDateEl == el);
			if (!closing) {
				cal.currentDateEl = el;
			}
		}
		cal.date.setDateOnly(el.caldate);
		date = cal.date;
		var other_month = !(cal.dateClicked = !el.otherMonth);
		if (!other_month && !cal.currentDateEl)
			cal._toggleMultipleDate(new Date(date));
		else
			newdate = !el.disabled;
		// a date was clicked
		if (other_month)
			cal._init(cal.firstDayOfWeek, date);
	} else {
		if (el.navtype == 200) {
			Calendar.removeClass(el, "hilite");
			cal.callCloseHandler();
			return;
		}
		date = new Date(cal.date);
		if (el.navtype == 0)
			date.setDateOnly(new Date()); // TODAY
		// unless "today" was clicked, we assume no date was clicked so
		// the selected handler will know not to close the calenar when
		// in single-click mode.
		// cal.dateClicked = (el.navtype == 0);
		cal.dateClicked = false;
		var year = date.getFullYear();
		var mon = date.getMonth();
		function setMonth(m) {
			var day = date.getDate();
			var max = date.getMonthDays(m);
			if (day > max) {
				date.setDate(max);
			}
			date.setMonth(m);
		};
		switch (el.navtype) {
		    case 400:
			Calendar.removeClass(el, "hilite");
			var text = Calendar._TT["ABOUT"];
			if (typeof text != "undefined") {
				text += cal.showsTime ? Calendar._TT["ABOUT_TIME"] : "";
			} else {
				// FIXME: this should be removed as soon as lang files get updated!
				text = "Help and about box text is not translated into this language.\n" +
					"If you know this language and you feel generous please update\n" +
					"the corresponding file in \"lang\" subdir to match calendar-en.js\n" +
					"and send it back to <mihai_bazon@yahoo.com> to get it into the distribution  ;-)\n\n" +
					"Thank you!\n" +
					"http://dynarch.com/mishoo/calendar.epl\n";
			}
			alert(text);
			return;
		    case -2:
			if (year > cal.minYear) {
				date.setFullYear(year - 1);
			}
			break;
		    case -1:
			if (mon > 0) {
				setMonth(mon - 1);
			} else if (year-- > cal.minYear) {
				date.setFullYear(year);
				setMonth(11);
			}
			break;
		    case 1:
			if (mon < 11) {
				setMonth(mon + 1);
			} else if (year < cal.maxYear) {
				date.setFullYear(year + 1);
				setMonth(0);
			}
			break;
		    case 2:
			if (year < cal.maxYear) {
				date.setFullYear(year + 1);
			}
			break;
		    case 100:
			cal.setFirstDayOfWeek(el.fdow);
			return;
		    case 50:
			var range = el._range;
			var current = el.innerHTML;
			for (var i = range.length; --i >= 0;)
				if (range[i] == current)
					break;
			if (ev && ev.shiftKey) {
				if (--i < 0)
					i = range.length - 1;
			} else if ( ++i >= range.length )
				i = 0;
			var newval = range[i];
			el.innerHTML = newval;
			cal.onUpdateTime();
			return;
		    case 0:
			// TODAY will bring us here
			if ((typeof cal.getDateStatus == "function") &&
			    cal.getDateStatus(date, date.getFullYear(), date.getMonth(), date.getDate())) {
				return false;
			}
			break;
		}
		if (!date.equalsTo(cal.date)) {
			cal.setDate(date);
			newdate = true;
		} else if (el.navtype == 0)
			newdate = closing = true;
	}
	if (newdate) {
		ev && cal.callHandler();
	}
	if (closing) {
		Calendar.removeClass(el, "hilite");
		ev && cal.callCloseHandler();
	}
};

// END: CALENDAR STATIC FUNCTIONS

// BEGIN: CALENDAR OBJECT FUNCTIONS

/**
 *  This function creates the calendar inside the given parent.  If _par is
 *  null than it creates a popup calendar inside the BODY element.  If _par is
 *  an element, be it BODY, then it creates a non-popup calendar (still
 *  hidden).  Some properties need to be set before calling this function.
 */
Calendar.prototype.create = function (_par) {
	var parent = null;
	if (! _par) {
		// default parent is the document body, in which case we create
		// a popup calendar.
		parent = document.getElementsByTagName("body")[0];
		this.isPopup = true;
	} else {
		parent = _par;
		this.isPopup = false;
	}
	this.date = this.dateStr ? new Date(this.dateStr) : new Date();

	var table = Calendar.createElement("table");
	this.table = table;
	table.cellSpacing = 1;
	table.cellPadding = 1;
	table.border = 0;
	table.calendar = this;
	Calendar.addEvent(table, "mousedown", Calendar.tableMouseDown);

	var div = Calendar.createElement("div");
	this.element = div;
	div.className = "calendar";
	if (this.isPopup) {
		div.style.position = "absolute";
		div.style.display = "none";
	}
	div.appendChild(table);

	var thead = Calendar.createElement("thead", table);
	var cell = null;
	var row = null;

	var cal = this;
	var hh = function (text, cs, navtype) {
		cell = Calendar.createElement("td", row);
		cell.colSpan = cs;
		cell.className = "button";
		if (cs != 0 && Math.abs(cs) <= 2)
			cell.className += "close";
		if (navtype != 0 && Math.abs(navtype) <= 2)
			cell.className += "nav";
		Calendar._add_evs(cell);
		cell.calendar = cal;
		cell.navtype = navtype;
		cell.innerHTML = "<div unselectable='on'>" + text + "</div>";
		return cell;
	};

	row = Calendar.createElement("tr", thead);
	row.className = "title_hd";
	var title_length = 7;
	(this.isPopup) && --title_length;
	(this.weekNumbers) && ++title_length;

	//hh("?", 1, 400).ttip = Calendar._TT["INFO"];
	this.title = hh("", title_length, 300);
	this.title.className = "title";
	if (this.isPopup) {
		this.title.ttip = Calendar._TT["DRAG_TO_MOVE"];
		this.title.style.cursor = "move";
		hh("&#x00d7;", 1, 200).ttip = Calendar._TT["CLOSE"];
	}

	row = Calendar.createElement("tr", thead);
	row.className = "headrow";

	this._nav_py = hh("&#x00ab;", 1, -2);
	this._nav_py.ttip = Calendar._TT["PREV_YEAR"];

	this._nav_pm = hh("&#x2039;", 1, -1);
	this._nav_pm.ttip = Calendar._TT["PREV_MONTH"];

	this._nav_now = hh(Calendar._TT["TODAY"], this.weekNumbers ? 4 : 3, 0);
	this._nav_now.ttip = Calendar._TT["GO_TODAY"];
	this._nav_now.className = "TodayFont";

	this._nav_nm = hh("&#x203a;", 1, 1);
	this._nav_nm.ttip = Calendar._TT["NEXT_MONTH"];

	this._nav_ny = hh("&#x00bb;", 1, 2);
	this._nav_ny.ttip = Calendar._TT["NEXT_YEAR"];

	// day names
	row = Calendar.createElement("tr", thead);
	row.className = "daynames";
	if (this.weekNumbers) {
		cell = Calendar.createElement("td", row);
		cell.className = "name wn";
		cell.innerHTML = Calendar._TT["WK"];
	}
	for (var i = 7; i > 0; --i) {
		cell = Calendar.createElement("td", row);
		if (!i) {
			cell.navtype = 100;
			cell.calendar = this;
			Calendar._add_evs(cell);
		}
	}
	this.firstdayname = (this.weekNumbers) ? row.firstChild.nextSibling : row.firstChild;
	this._displayWeekdays();

	var tbody = Calendar.createElement("tbody", table);
	this.tbody = tbody;

	for (i = 6; i > 0; --i) {
		row = Calendar.createElement("tr", tbody);
		if (this.weekNumbers) {
			cell = Calendar.createElement("td", row);
		}
		for (var j = 7; j > 0; --j) {
			cell = Calendar.createElement("td", row);
			cell.calendar = this;
			Calendar._add_evs(cell);
		}
	}

	if (this.showsTime) {
		row = Calendar.createElement("tr", tbody);
		row.className = "time";

		cell = Calendar.createElement("td", row);
		cell.className = "time";
		cell.colSpan = 2;
		cell.innerHTML = Calendar._TT["TIME"] || "&nbsp;";

		cell = Calendar.createElement("td", row);
		cell.className = "time";
		cell.colSpan = this.weekNumbers ? 4 : 3;

		(function(){
			function makeTimePart(className, init, range_start, range_end) {
				var part = Calendar.createElement("span", cell);
				part.className = className;
				part.innerHTML = init;
				part.calendar = cal;
				part.ttip = Calendar._TT["TIME_PART"];
				part.navtype = 50;
				part._range = [];
				if (typeof range_start != "number")
					part._range = range_start;
				else {
					for (var i = range_start; i <= range_end; ++i) {
						var txt;
						if (i < 10 && range_end >= 10) txt = '0' + i;
						else txt = '' + i;
						part._range[part._range.length] = txt;
					}
				}
				Calendar._add_evs(part);
				return part;
			};
			var hrs = cal.date.getHours();
			var mins = cal.date.getMinutes();
			var t12 = !cal.time24;
			var pm = (hrs > 12);
			if (t12 && pm) hrs -= 12;
			var H = makeTimePart("hour", hrs, t12 ? 1 : 0, t12 ? 12 : 23);
			var span = Calendar.createElement("span", cell);
			span.innerHTML = ":";
			span.className = "colon";
			var M = makeTimePart("minute", mins, 0, 59);
			var AP = null;
			cell = Calendar.createElement("td", row);
			cell.className = "time";
			cell.colSpan = 2;
			if (t12)
				AP = makeTimePart("ampm", pm ? "pm" : "am", ["am", "pm"]);
			else
				cell.innerHTML = "&nbsp;";

			cal.onSetTime = function() {
				var pm, hrs = this.date.getHours(),
					mins = this.date.getMinutes();
				if (t12) {
					pm = (hrs >= 12);
					if (pm) hrs -= 12;
					if (hrs == 0) hrs = 12;
					AP.innerHTML = pm ? "pm" : "am";
				}
				H.innerHTML = (hrs < 10) ? ("0" + hrs) : hrs;
				M.innerHTML = (mins < 10) ? ("0" + mins) : mins;
			};

			cal.onUpdateTime = function() {
				var date = this.date;
				var h = parseInt(H.innerHTML, 10);
				if (t12) {
					if (/pm/i.test(AP.innerHTML) && h < 12)
						h += 12;
					else if (/am/i.test(AP.innerHTML) && h == 12)
						h = 0;
				}
				var d = date.getDate();
				var m = date.getMonth();
				var y = date.getFullYear();
				date.setHours(h);
				date.setMinutes(parseInt(M.innerHTML, 10));
				date.setFullYear(y);
				date.setMonth(m);
				date.setDate(d);
				this.dateClicked = false;
				this.callHandler();
			};
		})();
	} else {
		this.onSetTime = this.onUpdateTime = function() {};
	}

	var tfoot = Calendar.createElement("tfoot", table);

	row = Calendar.createElement("tr", tfoot);
	row.className = "footrow";

	cell = hh(Calendar._TT["SEL_DATE"], this.weekNumbers ? 8 : 7, 300);
	cell.className = "ttip";
	if (this.isPopup) {
		cell.ttip = Calendar._TT["DRAG_TO_MOVE"];
		cell.style.cursor = "move";
	}
	this.tooltips = cell;

	div = Calendar.createElement("div", this.element);
	this.monthsCombo = div;
	div.className = "combo";
	for (i = 0; i < Calendar._MN.length; ++i) {
		var mn = Calendar.createElement("div");
		mn.className = Calendar.is_ie ? "label-IEfix" : "label";
		mn.month = i;
		mn.innerHTML = Calendar._SMN[i];
		div.appendChild(mn);
	}

	div = Calendar.createElement("div", this.element);
	this.yearsCombo = div;
	div.className = "combo";
	for (i = 12; i > 0; --i) {
		var yr = Calendar.createElement("div");
		yr.className = Calendar.is_ie ? "label-IEfix" : "label";
		div.appendChild(yr);
	}

	this._init(this.firstDayOfWeek, this.date);
	parent.appendChild(this.element);
};

/** keyboard navigation, only for popup calendars */
Calendar._keyEvent = function(ev) {
	var cal = window._dynarch_popupCalendar;
	if (!cal || cal.multiple)
		return false;
	(Calendar.is_ie) && (ev = window.event);
	var act = (Calendar.is_ie || ev.type == "keypress"),
		K = ev.keyCode;
	if (ev.ctrlKey) {
		switch (K) {
		    case 37: // KEY left
			act && Calendar.cellClick(cal._nav_pm);
			break;
		    case 38: // KEY up
			act && Calendar.cellClick(cal._nav_py);
			break;
		    case 39: // KEY right
			act && Calendar.cellClick(cal._nav_nm);
			break;
		    case 40: // KEY down
			act && Calendar.cellClick(cal._nav_ny);
			break;
		    default:
			return false;
		}
	} else switch (K) {
	    case 32: // KEY space (now)
		Calendar.cellClick(cal._nav_now);
		break;
	    case 27: // KEY esc
		act && cal.callCloseHandler();
		break;
	    case 37: // KEY left
	    case 38: // KEY up
	    case 39: // KEY right
	    case 40: // KEY down
		if (act) {
			var prev, x, y, ne, el, step;
			prev = K == 37 || K == 38;
			step = (K == 37 || K == 39) ? 1 : 7;
			function setVars() {
				el = cal.currentDateEl;
				var p = el.pos;
				x = p & 15;
				y = p >> 4;
				ne = cal.ar_days[y][x];
			};setVars();
			function prevMonth() {
				var date = new Date(cal.date);
				date.setDate(date.getDate() - step);
				cal.setDate(date);
			};
			function nextMonth() {
				var date = new Date(cal.date);
				date.setDate(date.getDate() + step);
				cal.setDate(date);
			};
			while (1) {
				switch (K) {
				    case 37: // KEY left
					if (--x >= 0)
						ne = cal.ar_days[y][x];
					else {
						x = 6;
						K = 38;
						continue;
					}
					break;
				    case 38: // KEY up
					if (--y >= 0)
						ne = cal.ar_days[y][x];
					else {
						prevMonth();
						setVars();
					}
					break;
				    case 39: // KEY right
					if (++x < 7)
						ne = cal.ar_days[y][x];
					else {
						x = 0;
						K = 40;
						continue;
					}
					break;
				    case 40: // KEY down
					if (++y < cal.ar_days.length)
						ne = cal.ar_days[y][x];
					else {
						nextMonth();
						setVars();
					}
					break;
				}
				break;
			}
			if (ne) {
				if (!ne.disabled)
					Calendar.cellClick(ne);
				else if (prev)
					prevMonth();
				else
					nextMonth();
			}
		}
		break;
	    case 13: // KEY enter
		if (act)
			Calendar.cellClick(cal.currentDateEl, ev);
		break;
	    default:
		return false;
	}
	return Calendar.stopEvent(ev);
};

/**
 *  (RE)Initializes the calendar to the given date and firstDayOfWeek
 */
Calendar.prototype._init = function (firstDayOfWeek, date) {
	var today = new Date(),
		TY = today.getFullYear(),
		TM = today.getMonth(),
		TD = today.getDate();
	this.table.style.visibility = "hidden";
	var year = date.getFullYear();
	if (year < this.minYear) {
		year = this.minYear;
		date.setFullYear(year);
	} else if (year > this.maxYear) {
		year = this.maxYear;
		date.setFullYear(year);
	}
	this.firstDayOfWeek = firstDayOfWeek;
	this.date = new Date(date);
	var month = date.getMonth();
	var mday = date.getDate();
	var no_days = date.getMonthDays();

	// calendar voodoo for computing the first day that would actually be
	// displayed in the calendar, even if it's from the previous month.
	// WARNING: this is magic. ;-)
	date.setDate(1);
	var day1 = (date.getDay() - this.firstDayOfWeek) % 7;
	if (day1 < 0)
		day1 += 7;
	date.setDate(-day1);
	date.setDate(date.getDate() + 1);

	var row = this.tbody.firstChild;
	var MN = Calendar._SMN[month];
	var ar_days = this.ar_days = new Array();
	var weekend = Calendar._TT["WEEKEND"];
	var dates = this.multiple ? (this.datesCells = {}) : null;
	for (var i = 0; i < 6; ++i, row = row.nextSibling) {
		var cell = row.firstChild;
		if (this.weekNumbers) {
			cell.className = "day wn";
			cell.innerHTML = date.getWeekNumber();
			cell = cell.nextSibling;
		}
		row.className = "daysrow";
		var hasdays = false, iday, dpos = ar_days[i] = [];
		for (var j = 0; j < 7; ++j, cell = cell.nextSibling, date.setDate(iday + 1)) {
			iday = date.getDate();
			var wday = date.getDay();
			cell.className = "day";
			cell.pos = i << 4 | j;
			dpos[j] = cell;
			var current_month = (date.getMonth() == month);
			if (!current_month) {
				if (this.showsOtherMonths) {
					cell.className += " othermonth";
					cell.otherMonth = true;
				} else {
					cell.className = "emptycell";
					cell.innerHTML = "&nbsp;";
					cell.disabled = true;
					continue;
				}
			} else {
				cell.otherMonth = false;
				hasdays = true;
			}
			cell.disabled = false;
			cell.innerHTML = this.getDateText ? this.getDateText(date, iday) : iday;
			if (dates)
				dates[date.print("%Y%m%d")] = cell;
			if (this.getDateStatus) {

				var status = this.getDateStatus(date, year, month, iday);
				if (this.getDateToolTip) {
					var toolTip = this.getDateToolTip(date, year, month, iday);
					if (toolTip)
						cell.title = toolTip;
				}
				if (status === true) {
					cell.className += " disabled";
					cell.disabled = true;
				} else {
					if (/disabled/i.test(status))
						cell.disabled = true;
					cell.className += " " + status;
				}
			}
			if (!cell.disabled) {
				cell.caldate = new Date(date);
				cell.ttip = "_";
				if (!this.multiple && current_month
				    && iday == mday && this.hiliteToday) {
					cell.className += " selected";
					this.currentDateEl = cell;
				}
				if (date.getFullYear() == TY &&
				    date.getMonth() == TM &&
				    iday == TD) {
					cell.className += " today";
					cell.ttip += Calendar._TT["PART_TODAY"];
				}
				if (weekend.indexOf(wday.toString()) != -1)
					cell.className += cell.otherMonth ? " oweekend" : "";
			}
		}
		if (!(hasdays || this.showsOtherMonths))
			row.className = "emptyrow";
	}
	this.title.innerHTML = Calendar._MN[month] + ", " + year;
	this.onSetTime();
	this.table.style.visibility = "visible";
	this._initMultipleDates();
	// PROFILE
	// this.tooltips.innerHTML = "Generated in " + ((new Date()) - today) + " ms";
};

Calendar.prototype._initMultipleDates = function() {
	if (this.multiple) {
		for (var i in this.multiple) {
			var cell = this.datesCells[i];
			var d = this.multiple[i];
			if (!d)
				continue;
			if (cell)
				cell.className += " selected";
		}
	}
};

Calendar.prototype._toggleMultipleDate = function(date) {
	if (this.multiple) {
		var ds = date.print("%Y%m%d");
		var cell = this.datesCells[ds];
		if (cell) {
			var d = this.multiple[ds];
			if (!d) {
				Calendar.addClass(cell, "selected");
				this.multiple[ds] = date;
			} else {
				Calendar.removeClass(cell, "selected");
				delete this.multiple[ds];
			}
		}
	}
};

Calendar.prototype.setDateToolTipHandler = function (unaryFunction) {
	this.getDateToolTip = unaryFunction;
};

/**
 *  Calls _init function above for going to a certain date (but only if the
 *  date is different than the currently selected one).
 */
Calendar.prototype.setDate = function (date) {
	if (!date.equalsTo(this.date)) {
		this._init(this.firstDayOfWeek, date);
	}
};

/**
 *  Refreshes the calendar.  Useful if the "disabledHandler" function is
 *  dynamic, meaning that the list of disabled date can change at runtime.
 *  Just * call this function if you think that the list of disabled dates
 *  should * change.
 */
Calendar.prototype.refresh = function () {
	this._init(this.firstDayOfWeek, this.date);
};

/** Modifies the "firstDayOfWeek" parameter (pass 0 for Synday, 1 for Monday, etc.). */
Calendar.prototype.setFirstDayOfWeek = function (firstDayOfWeek) {
	this._init(firstDayOfWeek, this.date);
	this._displayWeekdays();
};

/**
 *  Allows customization of what dates are enabled.  The "unaryFunction"
 *  parameter must be a function object that receives the date (as a JS Date
 *  object) and returns a boolean value.  If the returned value is true then
 *  the passed date will be marked as disabled.
 */
Calendar.prototype.setDateStatusHandler = Calendar.prototype.setDisabledHandler = function (unaryFunction) {
	this.getDateStatus = unaryFunction;
};

/** Customization of allowed year range for the calendar. */
Calendar.prototype.setRange = function (a, z) {
	this.minYear = a;
	this.maxYear = z;
};

/** Calls the first user handler (selectedHandler). */
Calendar.prototype.callHandler = function () {
	if (this.onSelected) {
		this.onSelected(this, this.date.print(this.dateFormat));
	}
};

/** Calls the second user handler (closeHandler). */
Calendar.prototype.callCloseHandler = function () {
	if (this.onClose) {
		this.onClose(this);
	}
	this.hideShowCovered();
};

/** Removes the calendar object from the DOM tree and destroys it. */
Calendar.prototype.destroy = function () {
	var el = this.element.parentNode;
	el.removeChild(this.element);
	Calendar._C = null;
	window._dynarch_popupCalendar = null;
};

/**
 *  Moves the calendar element to a different section in the DOM tree (changes
 *  its parent).
 */
Calendar.prototype.reparent = function (new_parent) {
	var el = this.element;
	el.parentNode.removeChild(el);
	new_parent.appendChild(el);
};

// This gets called when the user presses a mouse button anywhere in the
// document, if the calendar is shown.  If the click was outside the open
// calendar this function closes it.
Calendar._checkCalendar = function(ev) {
	var calendar = window._dynarch_popupCalendar;
	if (!calendar) {
		return false;
	}
	var el = Calendar.is_ie ? Calendar.getElement(ev) : Calendar.getTargetElement(ev);
	for (; el != null && el != calendar.element; el = el.parentNode);
	if (el == null) {
		// calls closeHandler which should hide the calendar.
		window._dynarch_popupCalendar.callCloseHandler();
		return Calendar.stopEvent(ev);
	}
};

/** Shows the calendar. */
Calendar.prototype.show = function () {
	var rows = this.table.getElementsByTagName("tr");
	for (var i = rows.length; i > 0;) {
		var row = rows[--i];
		Calendar.removeClass(row, "rowhilite");
		var cells = row.getElementsByTagName("td");
		for (var j = cells.length; j > 0;) {
			var cell = cells[--j];
			Calendar.removeClass(cell, "hilite");
			Calendar.removeClass(cell, "active");
		}
	}
	this.element.style.display = "block";
	this.hidden = false;
	if (this.isPopup) {
		window._dynarch_popupCalendar = this;
		Calendar.addEvent(document, "keydown", Calendar._keyEvent);
		Calendar.addEvent(document, "keypress", Calendar._keyEvent);
		Calendar.addEvent(document, "mousedown", Calendar._checkCalendar);
	}
	this.hideShowCovered();
};

/**
 *  Hides the calendar.  Also removes any "hilite" from the class of any TD
 *  element.
 */
Calendar.prototype.hide = function () {
	if (this.isPopup) {
		Calendar.removeEvent(document, "keydown", Calendar._keyEvent);
		Calendar.removeEvent(document, "keypress", Calendar._keyEvent);
		Calendar.removeEvent(document, "mousedown", Calendar._checkCalendar);
	}
	this.element.style.display = "none";
	this.hidden = true;
	this.hideShowCovered();
};

/**
 *  Shows the calendar at a given absolute position (beware that, depending on
 *  the calendar element style -- position property -- this might be relative
 *  to the parent's containing rectangle).
 */
Calendar.prototype.showAt = function (x, y) {
	var s = this.element.style;
	s.left = x + "px";
	s.top = y + "px";
	this.show();
};

/** Shows the calendar near a given element. */
Calendar.prototype.showAtElement = function (el, opts) {
	var self = this;
	var p = Calendar.getAbsolutePos(el);
	if (!opts || typeof opts != "string") {
		this.showAt(p.x, p.y + el.offsetHeight);
		return true;
	}
	function fixPosition(box) {
		if (box.x < 0)
			box.x = 0;
		if (box.y < 0)
			box.y = 0;
		var cp = document.createElement("div");
		var s = cp.style;
		s.position = "absolute";
		s.right = s.bottom = s.width = s.height = "0px";
		document.body.appendChild(cp);
		var br = Calendar.getAbsolutePos(cp);
		document.body.removeChild(cp);
		if (Calendar.is_ie) {
			br.y += document.body.scrollTop;
			br.x += document.body.scrollLeft;
		} else {
			br.y += window.scrollY;
			br.x += window.scrollX;
		}
		var tmp = box.x + box.width - br.x;
		if (tmp > 0) box.x -= tmp;
		tmp = box.y + box.height - br.y;
		if (tmp > 0) box.y -= tmp;
	};
	this.element.style.display = "block";
	Calendar.continuation_for_the_fucking_khtml_browser = function() {
		var w = self.element.offsetWidth;
		var h = self.element.offsetHeight;
		self.element.style.display = "none";
		var valign = opts.substr(0, 1);
		var halign = "l";
		if (opts.length > 1) {
			halign = opts.substr(1, 1);
		}
		// vertical alignment
		switch (valign) {
		    case "T": p.y -= h; break;
		    case "B": p.y += el.offsetHeight; break;
		    case "C": p.y += (el.offsetHeight - h) / 2; break;
		    case "t": p.y += el.offsetHeight - h; break;
		    case "b": break; // already there
		}
		// horizontal alignment
		switch (halign) {
		    case "L": p.x -= w; break;
		    case "R": p.x += el.offsetWidth; break;
		    case "C": p.x += (el.offsetWidth - w) / 2; break;
		    case "l": p.x += el.offsetWidth - w; break;
		    case "r": break; // already there
		}
		p.width = w;
		p.height = h + 40;
		self.monthsCombo.style.display = "none";
		fixPosition(p);
		self.showAt(p.x, p.y);
	};
	if (Calendar.is_khtml)
		setTimeout("Calendar.continuation_for_the_fucking_khtml_browser()", 10);
	else
		Calendar.continuation_for_the_fucking_khtml_browser();
};

/** Customizes the date format. */
Calendar.prototype.setDateFormat = function (str) {
	this.dateFormat = str;
};

/** Customizes the tooltip date format. */
Calendar.prototype.setTtDateFormat = function (str) {
	this.ttDateFormat = str;
};

/**
 *  Tries to identify the date represented in a string.  If successful it also
 *  calls this.setDate which moves the calendar to the given date.
 */
Calendar.prototype.parseDate = function(str, fmt) {
	if (!fmt)
		fmt = this.dateFormat;
	this.setDate(Date.parseDate(str, fmt));
};

Calendar.prototype.hideShowCovered = function () {
	if (!Calendar.is_ie && !Calendar.is_opera)
		return;
	function getVisib(obj){
		var value = obj.style.visibility;
		if (!value) {
			if (document.defaultView && typeof (document.defaultView.getComputedStyle) == "function") { // Gecko, W3C
				if (!Calendar.is_khtml)
					value = document.defaultView.
						getComputedStyle(obj, "").getPropertyValue("visibility");
				else
					value = '';
			} else if (obj.currentStyle) { // IE
				value = obj.currentStyle.visibility;
			} else
				value = '';
		}
		return value;
	};

	var tags = new Array("applet", "iframe", "select");
	var el = this.element;

	var p = Calendar.getAbsolutePos(el);
	var EX1 = p.x;
	var EX2 = el.offsetWidth + EX1;
	var EY1 = p.y;
	var EY2 = el.offsetHeight + EY1;

	for (var k = tags.length; k > 0; ) {
		var ar = document.getElementsByTagName(tags[--k]);
		var cc = null;

		for (var i = ar.length; i > 0;) {
			cc = ar[--i];

			p = Calendar.getAbsolutePos(cc);
			var CX1 = p.x;
			var CX2 = cc.offsetWidth + CX1;
			var CY1 = p.y;
			var CY2 = cc.offsetHeight + CY1;

			if (this.hidden || (CX1 > EX2) || (CX2 < EX1) || (CY1 > EY2) || (CY2 < EY1)) {
				if (!cc.__msh_save_visibility) {
					cc.__msh_save_visibility = getVisib(cc);
				}
				cc.style.visibility = cc.__msh_save_visibility;
			} else {
				if (!cc.__msh_save_visibility) {
					cc.__msh_save_visibility = getVisib(cc);
				}
				cc.style.visibility = "hidden";
			}
		}
	}
};

/** link-styles--internal function; it displays the bar with the names of the weekday. */
Calendar.prototype._displayWeekdays = function () {
	var fdow = this.firstDayOfWeek;
	var cell = this.firstdayname;
	var weekend = Calendar._TT["WEEKEND"];
	for (var i = 0; i < 7; ++i) {
		cell.className = "day name";
		var realday = (i + fdow) % 7;
		if (i) {
			cell.ttip = Calendar._TT["DAY_FIRST"].replace("%s", Calendar._DN[realday]);
			cell.navtype = 100;
			cell.calendar = this;
			cell.fdow = realday;
			Calendar._add_evs(cell);
		}
		if (weekend.indexOf(realday.toString()) != -1) {
			Calendar.addClass(cell, "");
		}
		cell.innerHTML = Calendar._SDN[(i + fdow) % 7];
		cell = cell.nextSibling;
	}
};

/** link-styles--internal function.  Hides all combo boxes that might be displayed. */
Calendar.prototype._hideCombos = function () {
	this.monthsCombo.style.display = "none";
	this.yearsCombo.style.display = "none";
};

/** link-styles--internal function.  Starts dragging the element. */
Calendar.prototype._dragStart = function (ev) {
	if (this.dragging) {
		return;
	}
	this.dragging = true;
	var posX;
	var posY;
	if (Calendar.is_ie) {
		posY = window.event.clientY + document.body.scrollTop;
		posX = window.event.clientX + document.body.scrollLeft;
	} else {
		posY = ev.clientY + window.scrollY;
		posX = ev.clientX + window.scrollX;
	}
	var st = this.element.style;
	this.xOffs = posX - parseInt(st.left);
	this.yOffs = posY - parseInt(st.top);
	with (Calendar) {
		addEvent(document, "mousemove", calDragIt);
		addEvent(document, "mouseup", calDragEnd);
	}
};

// BEGIN: DATE OBJECT PATCHES

/** Adds the number of days array to the Date object. */
Date._MD = new Array(31,28,31,30,31,30,31,31,30,31,30,31);

/** Constants used for time computations */
Date.SECOND = 1000 /* milliseconds */;
Date.MINUTE = 60 * Date.SECOND;
Date.HOUR   = 60 * Date.MINUTE;
Date.DAY    = 24 * Date.HOUR;
Date.WEEK   =  7 * Date.DAY;

Date.parseDate = function(str, fmt) {
	var today = new Date();
	var y = 0;
	var m = -1;
	var d = 0;
	var a = str.split(/\W+/);
	var b = fmt.match(/%./g);
	var i = 0, j = 0;
	var hr = 0;
	var min = 0;
	for (i = 0; i < a.length; ++i) {
		if (!a[i])
			continue;
		switch (b[i]) {
		    case "%d":
		    case "%e":
			d = parseInt(a[i], 10);
			break;

		    case "%m":
			m = parseInt(a[i], 10) - 1;
			break;

		    case "%Y":
		    case "%y":
			y = parseInt(a[i], 10);
			(y < 100) && (y += (y > 29) ? 1900 : 2000);
			break;

		    case "%b":
		    case "%B":
			for (j = 0; j < 12; ++j) {
				if (Calendar._MN[j].substr(0, a[i].length).toLowerCase() == a[i].toLowerCase()) { m = j; break; }
			}
			break;

		    case "%H":
		    case "%I":
		    case "%k":
		    case "%l":
			hr = parseInt(a[i], 10);
			break;

		    case "%P":
		    case "%p":
			if (/pm/i.test(a[i]) && hr < 12)
				hr += 12;
			else if (/am/i.test(a[i]) && hr >= 12)
				hr -= 12;
			break;

		    case "%M":
			min = parseInt(a[i], 10);
			break;
		}
	}
	if (isNaN(y)) y = today.getFullYear();
	if (isNaN(m)) m = today.getMonth();
	if (isNaN(d)) d = today.getDate();
	if (isNaN(hr)) hr = today.getHours();
	if (isNaN(min)) min = today.getMinutes();
	if (y != 0 && m != -1 && d != 0)
		return new Date(y, m, d, hr, min, 0);
	y = 0; m = -1; d = 0;
	for (i = 0; i < a.length; ++i) {
		if (a[i].search(/[a-zA-Z]+/) != -1) {
			var t = -1;
			for (j = 0; j < 12; ++j) {
				if (Calendar._MN[j].substr(0, a[i].length).toLowerCase() == a[i].toLowerCase()) { t = j; break; }
			}
			if (t != -1) {
				if (m != -1) {
					d = m+1;
				}
				m = t;
			}
		} else if (parseInt(a[i], 10) <= 12 && m == -1) {
			m = a[i]-1;
		} else if (parseInt(a[i], 10) > 31 && y == 0) {
			y = parseInt(a[i], 10);
			(y < 100) && (y += (y > 29) ? 1900 : 2000);
		} else if (d == 0) {
			d = a[i];
		}
	}
	if (y == 0)
		y = today.getFullYear();
	if (m != -1 && d != 0)
		return new Date(y, m, d, hr, min, 0);
	return today;
};

/** Returns the number of days in the current month */
Date.prototype.getMonthDays = function(month) {
	var year = this.getFullYear();
	if (typeof month == "undefined") {
		month = this.getMonth();
	}
	if (((0 == (year%4)) && ( (0 != (year%100)) || (0 == (year%400)))) && month == 1) {
		return 29;
	} else {
		return Date._MD[month];
	}
};

/** Returns the number of day in the year. */
Date.prototype.getDayOfYear = function() {
	var now = new Date(this.getFullYear(), this.getMonth(), this.getDate(), 0, 0, 0);
	var then = new Date(this.getFullYear(), 0, 0, 0, 0, 0);
	var time = now - then;
	return Math.floor(time / Date.DAY);
};

/** Returns the number of the week in year, as defined in ISO 8601. */
Date.prototype.getWeekNumber = function() {
	var d = new Date(this.getFullYear(), this.getMonth(), this.getDate(), 0, 0, 0);
	var DoW = d.getDay();
	d.setDate(d.getDate() - (DoW + 6) % 7 + 3); // Nearest Thu
	var ms = d.valueOf(); // GMT
	d.setMonth(0);
	d.setDate(4); // Thu in Week 1
	return Math.round((ms - d.valueOf()) / (7 * 864e5)) + 1;
};

/** Checks date and time equality */
Date.prototype.equalsTo = function(date) {
	return ((this.getFullYear() == date.getFullYear()) &&
		(this.getMonth() == date.getMonth()) &&
		(this.getDate() == date.getDate()) &&
		(this.getHours() == date.getHours()) &&
		(this.getMinutes() == date.getMinutes()));
};

/** Set only the year, month, date parts (keep existing time) */
Date.prototype.setDateOnly = function(date) {
	var tmp = new Date(date);
	this.setDate(1);
	this.setFullYear(tmp.getFullYear());
	this.setMonth(tmp.getMonth());
	this.setDate(tmp.getDate());
};

/** Prints the date in a string according to the given format. */
Date.prototype.print = function (str) {
	var m = this.getMonth();
	var d = this.getDate();
	var y = this.getFullYear();
	var wn = this.getWeekNumber();
	var w = this.getDay();
	var s = {};
	var hr = this.getHours();
	var pm = (hr >= 12);
	var ir = (pm) ? (hr - 12) : hr;
	var dy = this.getDayOfYear();
	if (ir == 0)
		ir = 12;
	var min = this.getMinutes();
	var sec = this.getSeconds();
	s["%a"] = Calendar._SDN[w]; // abbreviated weekday name [FIXME: I18N]
	s["%A"] = Calendar._DN[w]; // full weekday name
	s["%b"] = Calendar._SMN[m]; // abbreviated month name [FIXME: I18N]
	s["%B"] = Calendar._MN[m]; // full month name
	// FIXME: %c : preferred date and time representation for the current locale
	s["%C"] = 1 + Math.floor(y / 100); // the century number
	s["%d"] = (d < 10) ? ("0" + d) : d; // the day of the month (range 01 to 31)
	s["%e"] = d; // the day of the month (range 1 to 31)
	// FIXME: %D : american date style: %m/%d/%y
	// FIXME: %E, %F, %G, %g, %h (man strftime)
	s["%H"] = (hr < 10) ? ("0" + hr) : hr; // hour, range 00 to 23 (24h format)
	s["%I"] = (ir < 10) ? ("0" + ir) : ir; // hour, range 01 to 12 (12h format)
	s["%j"] = (dy < 100) ? ((dy < 10) ? ("00" + dy) : ("0" + dy)) : dy; // day of the year (range 001 to 366)
	s["%k"] = hr;		// hour, range 0 to 23 (24h format)
	s["%l"] = ir;		// hour, range 1 to 12 (12h format)
	s["%m"] = (m < 9) ? ("0" + (1+m)) : (1+m); // month, range 01 to 12
	s["%M"] = (min < 10) ? ("0" + min) : min; // minute, range 00 to 59
	s["%n"] = "\n";		// a newline character
	s["%p"] = pm ? "PM" : "AM";
	s["%P"] = pm ? "pm" : "am";
	// FIXME: %r : the time in am/pm notation %I:%M:%S %p
	// FIXME: %R : the time in 24-hour notation %H:%M
	s["%s"] = Math.floor(this.getTime() / 1000);
	s["%S"] = (sec < 10) ? ("0" + sec) : sec; // seconds, range 00 to 59
	s["%t"] = "\t";		// a tab character
	// FIXME: %T : the time in 24-hour notation (%H:%M:%S)
	s["%U"] = s["%W"] = s["%V"] = (wn < 10) ? ("0" + wn) : wn;
	s["%u"] = w + 1;	// the day of the week (range 1 to 7, 1 = MON)
	s["%w"] = w;		// the day of the week (range 0 to 6, 0 = SUN)
	// FIXME: %x : preferred date representation for the current locale without the time
	// FIXME: %X : preferred time representation for the current locale without the date
	s["%y"] = ('' + y).substr(2, 2); // year without the century (range 00 to 99)
	s["%Y"] = y;		// year with the century
	s["%%"] = "%";		// a literal '%' character

	var re = /%./g;
	if (!Calendar.is_ie5 && !Calendar.is_khtml)
		return str.replace(re, function (par) { return s[par] || par; });

	var a = str.match(re);
	for (var i = 0; i < a.length; i++) {
		var tmp = s[a[i]];
		if (tmp) {
			re = new RegExp(a[i], 'g');
			str = str.replace(re, tmp);
		}
	}

	return str;
};

Date.prototype.__msh_oldSetFullYear = Date.prototype.setFullYear;
Date.prototype.setFullYear = function(y) {
	var d = new Date(this);
	d.__msh_oldSetFullYear(y);
	if (d.getMonth() != this.getMonth())
		this.setDate(28);
	this.__msh_oldSetFullYear(y);
};

// END: DATE OBJECT PATCHES


// global object that remembers the calendar
window._dynarch_popupCalendar = null;

// First day of the week. "0" means display Sunday first, "1" means display
// Monday first, etc.
Calendar._FD = 0;

// tooltips
Calendar._TT = {};

// This may be locale-dependent.  It specifies the week-end days, as an array
// of comma-separated numbers.  The numbers are from 0 to 6: 0 means Sunday, 1
// means Monday, etc.
Calendar._TT["WEEKEND"] = "0,6";

// date formats
Calendar._TT["DEF_DATE_FORMAT"] = "%Y-%m-%d";
Calendar._TT["TT_DATE_FORMAT"] = "%a, %b %e";

// Date Control Initializing 
jQuery(document).ready(function() {
 jQuery("#multi input").dynDateTime({    
  button: ".next()", //next sibling
  align: "Bl"
 });      
});

///////////// Calender Date-Time JS ends /////////////

///////////// photoshow slider start /////////////
(function($) {

	$.fn.easySlider = function(options){
		var defaults = {			
			prevId: 		'prevBtn',
			prevText: 		'Previous',
			nextId: 		'nextBtn',	
			nextText: 		'Next',
			controlsShow:	true,
			controlsBefore:	'',
			controlsAfter:	'',	
			controlsFade:	true,
			firstId: 		'firstBtn',
			firstText: 		'First',
			firstShow:		false,
			lastId: 		'lastBtn',	
			lastText: 		'Last',
			lastShow:		false,				
			vertical:		false,
			speed: 			800,
			auto:			false,
			pause:			2000,
			continuous:		false
		}; 
		
		var options = $.extend(defaults, options);  
				
		this.each(function() {  
			var obj = $(this); 				
			var s = $("li", obj).length;
			var w = $("li", obj).width(); 
			var h = $("li", obj).height(); 
			obj.parent().find('.paging').text(telekom_txtImage+" 1 "+telekom_txtOf+" "+ s);	
			obj.width(w); 
			obj.height(h); 
			obj.css("overflow","hidden");
			var ts = s-1;
			var t = 0;
			$("ul", obj).css('width',s*w);		
			if(!options.vertical) $("li", obj).css('float','left');
			
			if(options.controlsShow){
				var html = options.controlsBefore;
				if(options.firstShow) html += '<div class="SlideBtn"><span class="'+ options.firstId +'"><a href=\"javascript:void(0);\">'+ options.firstText +'</a></span>';
				html += ' <span class="'+ options.prevId +'"><a href=\"javascript:void(0);\">'+ options.prevText +'</a></span>';
				html += ' <span class="'+ options.nextId +'"><a href=\"javascript:void(0);\">'+ options.nextText +'</a></span>';
				if(options.lastShow) html += ' <span class="'+ options.lastId +'"><a href=\"javascript:void(0);\">'+ options.lastText +'</a></span></div>';
				html += options.controlsAfter;						
				$(obj).after(html);										
			};
	
			$(".nextBtn a", obj.parent()).click(function(){		
				 if (t == ts) {
					 var new_first = $("<li style='float: left;' class='left_dummy'>" + $(".gallery", obj).find('li:last').html() + "</li>");
					 new_first.insertBefore($(".gallery", obj).find('li:first'));
					 $(".gallery", obj).width($(".gallery", obj).width() + 463);
					 $(".gallery", obj).css({ "margin-left": "0px" });
					 t = -1;
					}
				animate("next",true);
			});
			$(".prevBtn a", obj.parent()).click(function(){		
				 if (t == 0) {
					 var new_last = $("<li style='float: left;' class='right_dummy'>" + $(".gallery", obj).find('li:first').html() + "</li>");
					 new_last.insertAfter($(".gallery", obj).find('li:last'));
					 $(".gallery", obj).width($(".gallery", obj).width() + 463);
					 $(".gallery", obj).css({ "margin-left": "-"+($(".gallery", obj).width()-463)+"px" });
					 t = ts+1;
					}
				animate("prev",true);				
			});	
			$(".firstBtn a", obj.parent()).click(function(){		
				animate("first",true);
			});				
			$(".lastBtn a", obj.parent()).click(function(){		
				animate("last",true);				
			});		
			
			function animate(dir,clicked){
				var ot = t;				
				switch(dir){
					case "next":
						t = (ot>=ts) ? (options.continuous ? 0 : ts) : t+1;	
						break; 
					case "prev":
						t = (t<=0) ? (options.continuous ? ts : 0) : t-1;
						break; 
					case "first":
						t = 0;
						break; 
					case "last":
						t = ts;
						break; 
					default:
						break; 
				};	
				obj.parent().find('.paging').text(telekom_txtImage+" " + (t+1)  + " "+telekom_txtOf+" "+ (ts+1));	
	
				var diff = Math.abs(ot-t);
				var speed = diff*options.speed;						
				if(!options.vertical) {
					if (dir == "next" && t == 0) t = 1;
					p = (t*w*-1);
					$("ul",obj).animate(
						{ marginLeft: p }, 
						speed, function() {
						 if ($(".gallery .left_dummy",obj).length == 1) {
							  $(".gallery .left_dummy",obj).remove();
							  $(".gallery",obj).width($(".gallery",obj).width() - 463);
							  $(".gallery",obj).css({ "margin-left": "0px" });
							  t--;
						 }
						 if ($(".gallery .right_dummy",obj).length == 1) {
							  $(".gallery .right_dummy",obj).remove();
							  $(".gallery",obj).width($(".gallery",obj).width() - 463);
							  $(".gallery",obj).css({ "margin-left": "-"+($(".gallery",obj).width() - 463) + "px" });
							  //t--;
						 }
						}
					);				
				};								
			};					
		});
	};
})(jQuery);
///////////// photoshow slider ends /////////////

///////////// TableStyle JS start /////////////
$(function(){
   $(".DataTable tr td:first-child").addClass("FirstColumn");
   $(".DataTable > tbody > tr:nth-child(odd)").addClass("DarkGrayRaw");
   $(".middlerow").addClass("middlerow");
})

$(function(){
   $(".DataTableW tr td:first-child").addClass("FirstColumn");
	$(".DataTableW tr th:first-child").addClass("FirstColumn");
   $(".DataTableW > tbody > tr:nth-child(even)").addClass("DarkGrayRaw");
})
///////////// IE6 Warning Box Start /////////////
$(document).ready(function() { 
   if($.browser.msie && $.browser.version <= 6 && getCookie("ignoreIE6")!="true") showWarning();
});

function showWarning() {
	$("body").prepend('<div id="warningPopup" class="backgroundPopup"></div>'); // create grey background
	var dv = $("<div id='warningcontent'>"); 
	dv.html($("#ie6warning").html());
	dv.append("<a href='javascript:closewarning()' class='lightbox-btn-close'>Close</a>");
	$("body").append(dv);
	dv.width(450);
	
	//centering
	var windowWidth = document.documentElement.clientWidth;
	var windowHeight = document.documentElement.clientHeight;
	var popupHeight = dv.height();
	var popupWidth = dv.width();
	var left = (windowWidth - popupWidth) / 2;
	var top = $(document).scrollTop() + 20;
	if (windowHeight > (popupHeight + 20))
		top += (windowHeight - popupHeight - 20) / 2;
	dv.css({ "left": left, "top": top });
	$("#warningPopup").show();
	dv.show();

	$("#warningPopup").click(closewarning);
	$("#ignoreIE6warn").live("click", function(){setCookie('ignoreIE6', 'true', 14);closewarning();});
};
function closewarning() {
 $("#warningPopup").hide();
 $("#warningPopup").css({ "z-index": "1" });
 $("#warningcontent").remove();
}

function getCookie(name) {
	var pairs = document.cookie.split(";");
	for (var i = 0; i < pairs.length; i++) {
		pairs[i] = pairs[i].split("=");
		if (pairs[i][0].replace(/^ +| +$/g, "") == name)
		return unescape(pairs[i][1]);
	};
	return null;
}
function setCookie(name, value, expires, path, domain, secure) {
	if (expires) {
		var expdate = new Date();
		expdate.setTime(expdate.getTime() + (expires * 24 * 60 * 60 * 1000));
		expires = expdate;
	};
	document.cookie = name + "=" + escape(value) + (expires ? "; expires=" + expires.toGMTString() : "") + (path ? "; path=" + path : "") + (domain ? "; domain=" + domain : "") + (secure ? "; secure" : "");
}


///////////// IE6 Popup Ends /////////////

///////////// Popup Jobsuche Box Start /////////////
$(document).ready(function() { 
   if(document.getElementById("jobsuchewarning")) showPopup();
});

function showPopup() {
	var dv = $("<div id='popupcontent'>"); 
	dv.html($("#jobsuchewarning").html());
	dv.append("<a href='javascript:closepopupLayer()' class='lightbox-btn-close'>Close</a>");
	$("body").append(dv);
	dv.width(450);
	
	//centering
	var windowWidth = document.documentElement.clientWidth;
	var windowHeight = document.documentElement.clientHeight;
	var popupHeight = dv.height();
	var popupWidth = dv.width();
	var left = (windowWidth - popupWidth) / 2;
	var top = $(document).scrollTop() + 20;
	if (windowHeight > (popupHeight + 20))
		top += (windowHeight - popupHeight - 20) / 2;
	dv.css({ "left": left, "top": top });

	$("body").append('<div id="greyout" style="display:none; position: absolute; left: 0px; top: 0px; width: 100%; height: 100%; z-index: 2001; background-color: #000000; filter: Alpha(opacity=45); -moz-opacity: 0.45; opacity: 0.45;"></div>'); // create grey background
	
	$("#greyout").show();
	$("#content").hide();
	dv.show();

	$("#greyout").click(closepopupLayer);
};

function closepopupLayer() {
 $("#greyout").hide();
 $("#greyout").css({ "z-index": "1" });
 $("#popupcontent").remove();
 $("#content").show();
}

///////////// Popup Jobsuche Ends /////////////


/*
 * jQuery carouFredSel 4.2.0 Demo's and documentation: caroufredsel.frebsite.nl
 * 
 * Copyright (c) 2010 Fred Heusschen www.frebsite.nl
 * 
 * Dual licensed under the MIT and GPL licenses.
 * http://en.wikipedia.org/wiki/MIT_License
 * http://en.wikipedia.org/wiki/GNU_General_Public_License
 */

eval(function(p, a, c, k, e, r) {
	e = function(c) {
		return (c < a ? '' : e(parseInt(c / a)))
				+ ((c = c % a) > 35 ? String.fromCharCode(c + 29) : c
						.toString(36))
	};
	if (!''.replace(/^/, String)) {
		while (c--)
			r[e(c)] = k[c] || e(c);
		k = [ function(e) {
			return r[e]
		} ];
		e = function() {
			return '\\w+'
		};
		c = 1
	}
	;
	while (c--)
		if (k[c])
			p = p.replace(new RegExp('\\b' + e(c) + '\\b', 'g'), k[c]);
	return p
}
		(
				'(z($){r($.1q.1r)C;$.1q.1r=z(o){r(T.Z==0)C 1a(\'4z 4A 3j.\');r(T.Z>1){C T.1s(z(){$(T).1r(o)})}B n=T,$1c=n[0],$u=$(T);n.3k=z(o,b){B c=[\'w\',\'Y\',\'G\',\'S\',\'R\',\'V\'];o=2F(o);21(B a=0;a<c.Z;a++){o[c[a]]=2F(o[c[a]])}r(A o.Y==\'N\'){r(o.Y<=50)o.Y={w:o.Y};H o.Y={W:o.Y}}H{r(A o.Y==\'1i\')o.Y={U:o.Y}}r(A o.w==\'N\')o.w={D:o.w};H r(A o.w==\'1i\')o.w={D:o.w,22:o.w,2o:o.w};r(b){2p=$.23(F,{},$.1q.1r.3l,o)}4=$.23(F,{},$.1q.1r.3l,o);4.2q=Q;1D=(4.1D==\'3H\'||4.1D==\'1E\')?\'R\':\'S\';r(4.1D==\'3I\'||4.1D==\'1E\'){4.y=[\'22\',\'3J\',\'3K\',\'2o\',\'3L\',\'3M\',\'1E\',\'2G\',\'24\',0,1,2,3]}H{4.y=[\'2o\',\'3L\',\'3M\',\'22\',\'3J\',\'3K\',\'2G\',\'1E\',\'25\',3,2,1,0]}B d=J($u);B e=3m(d,4,5,Q);r(4[4.y[3]]==\'G\'){4[4.y[3]]=e;4.w[4.y[3]]=e}r(!4.w[4.y[3]]){4.w[4.y[3]]=(3n(d,4,5))?\'13\':d[4.y[5]](F)}r(!4[4.y[3]]){4[4.y[3]]=4.w[4.y[3]]}r(!4.w[4.y[0]]){4.w[4.y[0]]=(3n(d,4,2))?\'13\':d[4.y[2]](F)}r(!4.w.D&&4.w[4.y[0]]==\'13\'){4.w.D=\'13\'}r(!4.w.D&&!4[4.y[0]]){r(4.w[4.y[0]]!=\'13\'){4[4.y[0]]=3o(q.26(),4,1)}}r(!4.w.D){4.w.D=(A 4[4.y[0]]==\'N\'&&4.w[4.y[0]]!=\'13\')?1F.3N(4[4.y[0]]/4.w[4.y[0]]):\'13\'}r(!4[4.y[0]]){4[4.y[0]]=(4.w.D!=\'13\'&&4.w[4.y[0]]!=\'13\')?4.w.D*4.w[4.y[0]]:\'13\'}r(4.w.D==\'13\'){4.2q=F;4.3p=(4[4.y[0]]==\'13\')?3o(q.26(),4,1):4[4.y[0]];r(4.M===Q||4.M===0){4[4.y[0]]=\'13\'}4.w.D=2r($u,4,0)}H{r(4.M===Q){4.M=0}}r(A 4.M==\'1f\'){4.M=(4[4.y[0]]==\'13\')?0:\'G\'}4.w.1G=4.w.D;4.X=Q;r(4.M==\'G\'){4.M=[0,0,0,0];r(4[4.y[0]]!=\'13\'){4.X=\'G\';B p=2H(3O($u,4),4);4.M[4.y[10]]=p[0];4.M[4.y[12]]=p[0]}r(4[4.y[3]]!=\'13\'){B p=(4[4.y[3]]-e)/2;r(p<0)p=0;4.M[4.y[9]]=p;4.M[4.y[11]]=p}}H{4.M=3P(4.M);4.X=(4.M[0]==0&&4.M[1]==0&&4.M[2]==0&&4.M[3]==0)?Q:F}r(A 4.w.2I!=\'N\')4.w.2I=(4.2q)?1:4.w.D;r(A 4.Y.w!=\'N\')4.Y.w=(4.2q)?\'13\':4.w.D;r(A 4.Y.W!=\'N\')4.Y.W=4B;4.G=2s(4.G,Q,F);4.S=2s(4.S);4.R=2s(4.R);4.V=2s(4.V,F);4.G=$.23(F,{},4.Y,4.G);4.S=$.23(F,{},4.Y,4.S);4.R=$.23(F,{},4.Y,4.R);4.V=$.23(F,{},4.Y,4.V);r(A 4.V.2J!=\'16\')4.V.2J=Q;r(A 4.V.3q!=\'z\')4.V.3q=$.1q.1r.3Q;r(A 4.G.14!=\'16\')4.G.14=F;r(A 4.G.2t!=\'16\')4.G.2t=F;r(A 4.G.3r!=\'N\')4.G.3r=0;r(A 4.G.1O!=\'N\')4.G.1O=(4.G.W<10)?4C:4.G.W*5};n.3R=z(){r($u.K(\'1P\')==\'3S\'||$u.K(\'1P\')==\'4D\'){1a(\'4E 4F-4G "1P" 4H 4I "4J" 4K "3T".\')}q.K({1P:\'3T\',4L:\'3U\',2u:$u.K(\'2u\'),24:$u.K(\'24\'),25:$u.K(\'25\'),2v:$u.K(\'2v\')});$u.18(\'3V\',{22:$u.K(\'22\'),2o:$u.K(\'2o\'),2u:$u.K(\'2u\'),24:$u.K(\'24\'),25:$u.K(\'25\'),2v:$u.K(\'2v\'),\'3s\':$u.K(\'3s\'),1P:$u.K(\'1P\'),2G:$u.K(\'2G\'),1E:$u.K(\'1E\')}).K({2u:0,24:0,25:0,2v:0,\'3s\':\'3t\',1P:\'3S\'});r(4.X){J($u).1s(z(){B m=1H($(T).K(4.y[8]));r(1Q(m))m=0;$(T).18(\'1j\',m)})}};n.3W=z(){n.3u();$u.19(\'1y\',z(e,g){r(A g!=\'16\')g=Q;r(g)2w=F;r(2K!=27)4M(2K);r(2L!=27)3X(2L);r(2M!=27)3X(2M);B a=4.G.1O-28,1R=2N-1F.2O(a*2N/4.G.1O);r(1R!=0){r(4.G.3Y)4.G.3Y.1g($1c,1R,a)}});$u.19(\'14\',z(e,d,f,g){$u.E(\'1y\');r(!4.G.14)C;r(A g!=\'16\'){r(A f==\'16\')g=f;H r(A d==\'16\')g=d;H g=Q}r(A f!=\'N\'){r(A d==\'N\')f=d;H f=0}r(d!=\'S\'&&d!=\'R\')d=1D;r(g)2w=Q;r(2w)C;B a=4.G.1O-28,3Z=a+f;1R=2N-1F.2O(a*2N/4.G.1O);2K=41(z(){r($u.1z(\':3v\')){$u.E(\'14\',d)}H{28=0;$u.E(d,4.G)}},3Z);r(4.G.29===\'4N\'){2L=4O(z(){28+=50},50)}r(4.G.42&&1R==0){4.G.42.1g($1c,1R,a)}r(4.G.43){2M=41(z(){4.G.43.1g($1c,1R,a)},f)}});$u.19(\'S R\',z(e){r(2w||$u.1z(\':3v\')||$u.1z(\':3U\')){e.44();C}r(4.w.2I>=L){1a(\'2a 45 w: 2P 2Q\');e.44();C}28=0});r(4.2q){$u.19(\'S\',z(e,a,b){r(A a==\'N\')b=a;r(A a!=\'1k\')a=4.S;r(A b!=\'N\')b=(A a.w==\'N\')?a.w:4.w.D;2x=b;4.w.1G=4.w.D;B c=J($u);r(4.X){1l(c,4)}4.w.D=46($u,4,2x);b=4.w.D-4.w.1G+2x;r(b<=0){4.w.D=2r($u,4,L-2x);b=2x}r(4.X){1l(c,4,F)}$u.E(\'2R\',[a,b])});$u.19(\'R\',z(e,a,b){r(A a==\'N\')b=a;r(A a!=\'1k\')a=4.R;r(A b!=\'N\')b=(A a.w==\'N\')?a.w:4.w.D;4.w.1G=4.w.D;B c=J($u);1l(c,4);4.w.D=2r($u,4,b);r(4.w.1G-b>=4.w.D){4.w.D=2r($u,4,++b)}1l(c,4,F);$u.E(\'2S\',[a,b])})}H{$u.19(\'S\',z(e,a,b){$u.E(\'2R\',[a,b])});$u.19(\'R\',z(e,a,b){$u.E(\'2S\',[a,b])})}$u.19(\'2R\',z(e,c,d){r(A c==\'N\')d=c;r(A c!=\'1k\')c=4.S;r(A d!=\'N\')d=(A c.w==\'N\')?c.w:4.w.D;r(A d!=\'N\')C 1a(\'2a a 2T N: 2P 2Q\');r(c.2U&&!c.2U.1g($1c))C;r(!4.1I){B f=L-O;r(f-d<0){d=f}r(O==0){d=0}}O+=d;r(O>=L)O-=L;r(!4.1I){r(O==0&&d!=0&&c.2V)c.2V.1g($1c);r(4.2W){r(d==0){$u.E(\'R\',L-4.w.D);C}}H 1S(4,O)}r(d==0)C;J($u,\':1T(\'+(L-d-1)+\')\').4P($u);r(L<4.w.D+d)J($u,\':1m(\'+((4.w.D+d)-L)+\')\').2X(F).2y($u);B g=47($u,4,d),1t=3w($u,4),1U=J($u,\':1u(\'+(d-1)+\')\'),1v=g.1o(\':2b\'),1A=1t.1o(\':2b\');r(4.X){1l(1v,4);1l(1A,4)}r(4.X==\'G\'){B p=2H(3w($u,4,d),4)}B h=2c(J($u,\':1m(\'+d+\')\'),4,0),1J=2Y(2d(1t,4,F),4,!4.X);r(4.X){1l(1v,4,4.M[4.y[10]]);1l(1U,4,4.M[4.y[12]])}r(4.X==\'G\'){4.M[4.y[9]]=p[1];4.M[4.y[10]]=p[0];4.M[4.y[11]]=p[1];4.M[4.y[12]]=p[0]}B i={},3x={},2e={},2f={},I=c.W;r(c.1n==\'3t\')I=0;H r(I==\'G\')I=4.Y.W/4.Y.w*d;H r(I<=0)I=0;H r(I<10)I=h/I;r(c.2Z)c.2Z.1g($1c,g,1t,1J,I);r(4.X){B j=4.M[4.y[12]];2e[4.y[8]]=1U.18(\'1j\');3x[4.y[8]]=1A.18(\'1j\')+4.M[4.y[10]];2f[4.y[8]]=1v.18(\'1j\');1U.1V().1d(2e,{W:I,U:c.U});1A.1V().1d(3x,{W:I,U:c.U});1v.1V().1d(2f,{W:I,U:c.U})}H{B j=0}i[4.y[6]]=j;r(4[4.y[0]]==\'13\'||4[4.y[3]]==\'13\'){q.1V().1d(1J,{W:I,U:c.U})}1p(c.1n){P\'1K\':P\'1L\':P\'1w\':B k=$u.2X(F).2y(q);15}1p(c.1n){P\'1w\':J(k,\':1m(\'+d+\')\').1h();P\'1K\':P\'1L\':J(k,\':1T(\'+(4.w.1G-1)+\')\').1h();15}1p(c.1n){P\'2g\':1B(c,$u,0,I);15;P\'1K\':k.K({2h:0});1B(c,k,1,I);1B(c,$u,1,I,z(){k.1h()});15;P\'1L\':3y(c,$u,k,4,I,F);15;P\'1w\':3z(c,k,4,I,F);15}1p(c.1n){P\'2g\':P\'1K\':P\'1L\':P\'1w\':2i=I;I=0;15}B l=d;$u.K(4.y[6],-h);$u.1d(i,{W:I,U:c.U,1W:z(){B a=(c.30)?z(){c.30.1g($1c,g,1t,1J)}:Q;1p(c.1n){P\'2g\':1B(c,$u,1,2i,a);15;P\'1w\':$u.1d({2h:\'+=0\'},{W:2i,1W:a});15;3A:r(a)a();15}r(L<4.w.D+d){J($u,\':1T(\'+(L-1)+\')\').1h()}B b=J($u,\':1u(\'+(4.w.D+d-1)+\')\');r(4.X)b.K(4.y[8],b.18(\'1j\'))}});$u.E(\'1X\').E(\'14\',I)});$u.19(\'2S\',z(e,d,f){r(A d==\'N\')f=d;r(A d!=\'1k\')d=4.R;r(A f!=\'N\')f=(A d.w==\'N\')?d.w:4.w.D;r(A f!=\'N\')C 1a(\'2a a 2T N: 2P 2Q\');r(d.2U&&!d.2U.1g($1c))C;r(!4.1I){r(O==0){r(f>L-4.w.D){f=L-4.w.D}}H{r(O-f<4.w.D){f=O-4.w.D}}}O-=f;r(O<0)O+=L;r(!4.1I){r(O==4.w.D&&f!=0&&d.2V)d.2V.1g($1c);r(4.2W){r(f==0){$u.E(\'S\',L-4.w.D);C}}H 1S(4,O)}r(f==0)C;r(L<4.w.D+f)J($u,\':1m(\'+((4.w.D+f)-L)+\')\').2X(F).2y($u);B g=48($u,4),1t=3B($u,4,f),1U=g.1o(\':1u(\'+(f-1)+\')\'),1v=g.1o(\':2b\'),1A=1t.1o(\':2b\');r(4.X){1l(1v,4);1l(1A,4)}r(4.X==\'G\'){B p=2H(3B($u,4,f),4)}B h=2c(J($u,\':1m(\'+f+\')\'),4,0),1J=2Y(2d(1t,4,F),4,!4.X);r(4.X){1l(1v,4,4.M[4.y[10]]);1l(1A,4,4.M[4.y[10]])}r(4.X==\'G\'){4.M[4.y[9]]=p[1];4.M[4.y[10]]=p[0];4.M[4.y[11]]=p[1];4.M[4.y[12]]=p[0]}B i={},2f={},2e={},I=d.W;r(d.1n==\'3t\')I=0;H r(I==\'G\')I=4.Y.W/4.Y.w*f;H r(I<=0)I=0;H r(I<10)I=h/I;r(d.2Z)d.2Z.1g($1c,g,1t,1J,I);r(4.X){2f[4.y[8]]=1v.18(\'1j\');2e[4.y[8]]=1U.18(\'1j\')+4.M[4.y[12]];1A.K(4.y[8],1A.18(\'1j\')+4.M[4.y[10]]);1v.1V().1d(2f,{W:I,U:d.U});1U.1V().1d(2e,{W:I,U:d.U})}i[4.y[6]]=-h;r(4[4.y[0]]==\'13\'||4[4.y[3]]==\'13\'){q.1V().1d(1J,{W:I,U:d.U})}1p(d.1n){P\'1K\':P\'1L\':P\'1w\':B j=$u.2X(F).2y(q);15}1p(d.1n){P\'1K\':P\'1L\':J(j,\':1m(\'+f+\')\').1h();P\'1w\':J(j,\':1T(\'+(4.w.D-1)+\')\').1h();15}1p(d.1n){P\'2g\':1B(d,$u,0,I);15;P\'1K\':j.K({2h:0});1B(d,j,1,I);1B(d,$u,1,I,z(){j.1h()});15;P\'1L\':3y(d,$u,j,4,I,Q);15;P\'1w\':3z(d,j,4,I,Q);15}1p(d.1n){P\'2g\':P\'1K\':P\'1L\':P\'1w\':2i=I;I=0;15}B k=f;$u.1d(i,{W:I,U:d.U,1W:z(){B a=(d.30)?z(){d.30.1g($1c,g,1t,1J)}:Q;1p(d.1n){P\'2g\':1B(d,$u,1,2i,a);15;P\'1w\':$u.1d({2h:\'+=0\'},{W:2i,1W:a});15;3A:r(a)a();15}r(L<4.w.D+k){J($u,\':1T(\'+(L-1)+\')\').1h()}B b=(4.X)?4.M[4.y[12]]:0;$u.K(4.y[6],b);B c=J($u,\':1m(\'+k+\')\').2y($u).1o(\':2b\');r(4.X)c.K(4.y[8],c.18(\'1j\'))}});$u.E(\'1X\').E(\'14\',I)});$u.19(\'1Y\',z(e,a,b,c,d){r($u.1z(\':3v\'))C;a=2z(a,b,c,O,L,$u);r(a==0)C;r(A d!=\'1k\')d=Q;r(4.1I){r(a<L/2)$u.E(\'R\',[d,a]);H $u.E(\'S\',[d,L-a])}H{r(O==0||O>a)$u.E(\'R\',[d,a]);H $u.E(\'S\',[d,L-a])}});$u.19(\'4a\',z(e,a,b,c,d){r(A a==\'1k\'&&A a.2A==\'1f\')a=$(a);r(A a==\'1i\')a=$(a);r(A a!=\'1k\'||A a.2A==\'1f\'||a.Z==0)C 1a(\'2a a 2T 1k.\');r(A b==\'1f\'||b==\'4b\'){$u.3C(a)}H{b=2z(b,d,c,O,L,$u);B f=J($u,\':1u(\'+b+\')\');r(4.X){a.1s(z(){B m=1H($(T).K(4.y[8]));r(1Q(m))m=0;$(T).18(\'1j\',m)})}r(f.Z){r(b<O)O+=a.Z;r(O>=L)O-=L;f.4Q(a)}H{$u.3C(a)}}L=J($u).Z;$u.E(\'2j\');2B($u,4);2C(4,L);1S(4,O);$u.E(\'1X\',F)});$u.19(\'4c\',z(e,a,b,c){r(A a==\'1f\'||a==\'4b\'){J($u,\':2b\').1h()}H{a=2z(a,c,b,O,L,$u);B d=J($u,\':1u(\'+a+\')\');r(d.Z){r(a<O)O-=d.Z;d.1h()}}L=J($u).Z;2B($u,4);2C(4,L);1S(4,O);$u.E(\'1X\',F)});$u.19(\'2j\',z(e,a,b){r(A a==\'1f\'||a.Z==0)a=$(\'4R\');H r(A a==\'1i\')a=$(a);r(A a!=\'1k\')C 1a(\'2a a 2T 1k.\');r(A b!=\'1i\'||b.Z==0)b=\'a.4d\';a.4S(b).1s(z(){B h=T.4e||\'\';r(h.Z>0&&J($u).4f($(h))!=-1){$(T).1b(\'2k\').2k(z(e){e.1C();$u.E(\'1Y\',h)})}})});$u.19(\'31\',z(e,a){r(O==0)B b=0;H B b=L-O;r(A a==\'z\')a.1g($1c,b)});$u.19(\'2l\',z(e,a,b){r(A a==\'z\'){a.1g($1c,4)}H r(A b==\'z\'){B c=4g(\'4.\'+a);r(A c==\'1f\')c=\'\';b.1g($1c,c)}H r(A a!=\'1f\'&&A b!=\'1f\'){4g(\'2p.\'+a+\' = b\');n.3k(2p);2B($u,4)}});$u.19(\'1Z\',z(e,a){r(a){$u.E(\'1Y\',[0,0,F,{W:0}])}r(4.X){J($u).1s(z(){$(T).K(4.y[8],$(T).18(\'1j\'))})}$u.E(\'1y\').K($u.18(\'3V\'));n.3u();n.4h();q.4T($u)});$u.19(\'1X\',z(e,b){r(!4.V.1e)C;r(A b==\'16\'&&b){J(4.V.1e).1h();21(B a=0;a<1F.2O(L/4.w.D);a++){B i=J($u,\':1u(\'+2z(a*4.w.D,0,F,O,L,$u)+\')\');4.V.1e.3C(4.V.3q(a+1,i))}J(4.V.1e).1b(\'2k\').1s(z(a){$(T).2k(z(e){e.1C();$u.E(\'1Y\',[a*4.w.D,0,F,4.V])})})}B c=1F.2O(L/4.w.D-1);r(O==0)B d=0;H r(O<L%4.w.D)B d=0;H r(O==4.w.D&&!4.1I)B d=c;H B d=1F.4U((L-O)/4.w.D);r(d<0)d=0;r(d>c)d=c;J(4.V.1e).2D(\'3j\').1o(\':1u(\'+d+\')\').32(\'3j\')})};n.3u=z(){$u.1b(\'1y\').1b(\'14\').1b(\'S\').1b(\'R\').1b(\'2R\').1b(\'2S\').1b(\'1Y\').1b(\'4a\').1b(\'4c\').1b(\'2j\').1b(\'1Z\').1b(\'1X\').1b(\'31\').1b(\'2l\')};n.4i=z(){2C(4,\'3D\');1S(4,O);r(4.G.29&&4.G.14){q.33(z(){$u.E(\'1y\')},z(){$u.E(\'14\')})}r(4.S.17){4.S.17.2k(z(e){e.1C();$u.E(\'S\')});r(4.S.29&&4.G.14){4.S.17.33(z(){$u.E(\'1y\')},z(){$u.E(\'14\')})}}r(4.R.17){4.R.17.2k(z(e){e.1C();$u.E(\'R\')});r(4.R.29&&4.G.14){4.R.17.33(z(){$u.E(\'1y\')},z(){$u.E(\'14\')})}}r($.1q.1x){r(4.S.1x){q.1x(z(e,a){r(a>0){e.1C();34=(A 4.S.1x==\'N\')?4.S.1x:\'\';$u.E(\'S\',34)}})}r(4.R.1x){q.1x(z(e,a){r(a<0){e.1C();34=(A 4.R.1x==\'N\')?4.R.1x:\'\';$u.E(\'R\',34)}})}}r(4.V.1e){$u.E(\'1X\',F);r(4.V.29&&4.G.14){4.V.1e.33(z(){$u.E(\'1y\')},z(){$u.E(\'14\')})}}r(4.R.1M||4.S.1M){$(4j).4k(z(e){B k=e.4l;r(k==4.R.1M){e.1C();$u.E(\'R\')}r(k==4.S.1M){e.1C();$u.E(\'S\')}})}r(4.V.2J){$(4j).4k(z(e){B k=e.4l;r(k>=49&&k<58){k=(k-49)*4.w.D;r(k<=L){e.1C();$u.E(\'1Y\',[k,0,F,4.V])}}})}r(4.G.14){$u.E(\'14\',4.G.3r);r($.1q.2t&&4.G.2t){$u.2t(\'1y\',\'14\')}}};n.4h=z(){2C(4,\'3E\');1S(4,\'2D\');r(4.V.1e){J(4.V.1e).1h()}};n.2l=z(a,b){1a(\'35 "2l" 36 3a 1z 3b, 3c 3d "2l" 3e 3f.\');B c=Q;B d=z(a){c=a};r(!a)a=d;r(!b)b=d;$u.E(\'2l\',[a,b]);C c};n.4m=z(){1a(\'35 "4m" 36 3a 1z 3b, 3c 3d "31" 3e 3f.\');B b=Q;$u.E(\'31\',z(a){b=a});C b};n.1Z=z(){1a(\'35 "1Z" 36 3a 1z 3b, 3c 3d "1Z" 3e 3f.\');$u.E(\'1Z\');C n};n.4n=z(a,b){1a(\'35 "4n" 36 3a 1z 3b, 3c 3d "2j" 3e 3f.\');$u.E(\'2j\',[a,b]);C n};r($u.26().1z(\'.4o\')){B q=$u.26();$u.E(\'1Z\')}B q=$u.4V(\'<4W 4X="4o" />\').26(),4={},2p=o,L=J($u).Z,O=0,2K=27,2L=27,2M=27,28=0,2w=Q,1D=\'R\';n.3k(2p,F);n.3R();n.3W();n.4i();$u.E(\'2j\');2B($u,4,Q);r(4.w.1N!==0&&4.w.1N!==Q){B s=4.w.1N;r(s===F){s=3g.4Y.4e;r(!s.Z)s=0}r(s===\'4p\'){s=1F.3N(1F.4p()*L)}$u.E(\'1Y\',[s,0,F,{W:0}])}C T};$.1q.1r.3l={2W:F,1I:F,1D:\'1E\',w:{1N:0},Y:{U:\'4Z\',29:Q,1x:Q}};$.1q.1r.3Q=z(a,b){C\'<a 51="#"><4q>\'+a+\'</4q></a>\'};z 1B(a,c,x,d,f){B o={W:d,U:a.U};r(A f==\'z\')o.1W=f;c.1d({2h:x},o)}z 3y(a,b,c,o,d,e){B f=2d(J(c),o,F)[0],3h=(e)?-f:f,20={},2m={};20[o.y[0]]=f;20[o.y[6]]=3h;2m[o.y[6]]=0;b.1d({2h:\'+=0\'},d);c.K(20).1d(2m,{W:d,U:a.U,1W:z(){$(T).1h()}})}z 3z(a,c,o,d,b){B e=2d(J(c),o,F)[0],3h=(b)?e:-e,20={},2m={};20[o.y[0]]=e;2m[o.y[6]]=3h;c.K(20).1d(2m,{W:d,U:a.U,1W:z(){$(T).1h()}})}z 2C(o,t){r(t==\'3D\'||t==\'3E\'){B f=t}H r(o.w.2I>=t){1a(\'2a 45 w: 2P 2Q\');B f=\'3E\'}H{B f=\'3D\'}r(o.S.17)o.S.17[f]();r(o.R.17)o.R.17[f]();r(o.V.1e)o.V.1e[f]()}z 1S(o,f){r(o.1I||o.2W)C;B a=(f==\'2D\'||f==\'32\')?f:Q;r(o.R.17){B b=a||(f==o.w.D)?\'32\':\'2D\';o.R.17[b](\'4r\')}r(o.S.17){B b=a||(f==0)?\'32\':\'2D\';o.S.17[b](\'4r\')}}z 3F(k){r(k==\'3I\')C 39;r(k==\'1E\')C 37;r(k==\'3H\')C 38;r(k==\'52\')C 40;C-1}z 2F(a){r(A a==\'1f\')a={};C a}z 2s(a,b,c){r(A b!=\'16\')b=Q;r(A c!=\'16\')c=Q;a=2F(a);r(A a==\'1i\'){B d=3F(a);r(d==-1)a=$(a);H a=d}r(b){r(A a==\'16\')a={2J:a};r(A a.2A!=\'1f\')a={1e:a};r(A a.1e==\'1i\')a.1e=$(a.1e)}H r(c){r(A a==\'16\')a={14:a};r(A a==\'N\')a={1O:a};r(A a.4s!=\'1k\')a.4s={}}H{r(A a.2A!=\'1f\')a={17:a};r(A a==\'N\')a={1M:a};r(A a.17==\'1i\')a.17=$(a.17);r(A a.1M==\'1i\')a.1M=3F(a.1M)}C a}z 2z(a,b,c,d,e,f){r(A a==\'1i\'){r(1Q(a))a=$(a);H a=1H(a)}r(A a==\'1k\'){r(A a.2A==\'1f\')a=$(a);a=J(f).4f(a);r(a==-1)a=0;r(A c!=\'16\')c=Q}H{r(A c!=\'16\')c=F}r(1Q(a))a=0;H a=1H(a);r(1Q(b))b=0;H b=1H(b);r(c){a+=d}a+=b;r(e>0){4t(a>=e){a-=e}4t(a<0){a+=e}}C a}z J(c,f){r(A f!=\'1i\')f=\'\';C $(\'> *\'+f,c)}z 3O(c,o){C J(c,\':1m(\'+o.w.D+\')\')}z 47(c,o,n){C J(c,\':1m(\'+(o.w.1G+n)+\'):1T(\'+(n-1)+\')\')}z 3w(c,o){C J(c,\':1m(\'+o.w.D+\')\')}z 48(c,o){C J(c,\':1m(\'+o.w.1G+\')\')}z 3B(c,o,n){C J(c,\':1m(\'+(o.w.D+n)+\'):1T(\'+(n-1)+\')\')}z 1l(i,o,m){B x=(A m==\'16\')?m:Q;r(A m!=\'N\')m=0;i.1s(z(){B t=1H($(T).K(o.y[8]));r(1Q(t))t=0;$(T).18(\'4u\',t);$(T).K(o.y[8],((x)?$(T).18(\'4u\'):m+$(T).18(\'1j\')))})}z 2d(i,o,a){4v=2c(i,o,0,a);4w=2E(i,o,3,a);C[4v,4w]}z 2E(i,o,a,b){r(A b!=\'16\')b=Q;r(A o[o.y[a]]==\'N\'&&b)C o[o.y[a]];r(A o.w[o.y[a]]==\'N\')C o.w[o.y[a]];C 3m(i,o,a+2)}z 3m(i,o,a){B s=0;i.1s(z(){B m=$(T)[o.y[a]](F);r(s<m)s=m});C s}z 3o(b,o,c){B d=b[o.y[c]](),3G=(o.y[c].53().54(\'22\')>-1)?[\'55\',\'56\']:[\'57\',\'59\'];21(a=0;a<3G.Z;a++){B m=1H(b.K(3G[a]));r(1Q(m))m=0;d-=m}C d}z 2c(i,o,a,b){r(A b!=\'16\')b=Q;r(A o[o.y[a]]==\'N\'&&b)C o[o.y[a]];r(A o.w[o.y[a]]==\'N\')C o.w[o.y[a]]*i.Z;C 4x(i,o,a+2)}z 4x(i,o,a){B s=0;i.1s(z(){s+=$(T)[o.y[a]](F)});C s}z 3n(i,o,a){B s=Q,v=Q;i.1s(z(){c=$(T)[o.y[a]]();r(s===Q)s=c;H r(s!=c)v=F});C v}z 2Y(a,o,p){r(A p!=\'16\')p=F;B b=(o.X&&p)?o.M:[0,0,0,0];B c={};c[o.y[0]]=a[0]+b[1]+b[3];c[o.y[3]]=a[1]+b[0]+b[2];C c}z 2B(a,o,p){B b=a.26(),$i=J(a),$l=$i.1o(\':1u(\'+(o.w.D-1)+\')\');b.K(2Y(2d($i.1o(\':1m(\'+o.w.D+\')\'),o,F),o,p));r(o.X){$l.K(o.y[8],$l.18(\'1j\')+o.M[o.y[10]]);a.K(o.y[7],o.M[o.y[9]]);a.K(o.y[6],o.M[o.y[12]])}a.K(o.y[0],2c($i,o,0)*2);a.K(o.y[3],2E($i,o,3))}z 3P(p){r(A p==\'1f\')C[0,0,0,0];r(A p==\'N\')C[p,p,p,p];H r(A p==\'1i\')p=p.4y(\'5a\').5b(\'\').4y(\' \');r(A p!=\'1k\'){C[0,0,0,0]}21(i 5c p){p[i]=1H(p[i])}1p(p.Z){P 0:C[0,0,0,0];P 1:C[p[0],p[0],p[0],p[0]];P 2:C[p[0],p[1],p[0],p[1]];P 3:C[p[0],p[1],p[2],p[1]];3A:C[p[0],p[1],p[2],p[3]]}}z 2H(a,o){B b=(A o[o.y[3]]==\'N\')?o[o.y[3]]:2E(a,o,3);C[(o[o.y[0]]-2c(a,o,0))/2,(b-2E(a,o,3))/2]}z 46(b,o,c){B d=J(b),2n=0,1N=o.w.D-c-1,x=0;r(1N<0)1N=d.Z-1;21(B a=1N;a>=0;a--){2n+=d.1o(\':1u(\'+a+\')\')[o.y[2]](F);r(2n>o.3p)C x;r(a==0)a=d.Z;x++}}z 2r(b,o,c){B d=J(b),2n=0,x=0;21(B a=c;a<=d.Z-1;a++){2n+=d.1o(\':1u(\'+a+\')\')[o.y[2]](F);r(2n>o.3p)C x;r(a==d.Z-1)a=-1;x++}}z 1a(m){r(A m==\'1i\')m=\'1r: \'+m;r(3g.3i&&3g.3i.1a)3g.3i.1a(m);H 5d{3i.1a(m)}5e(5f){}C Q}$.1q.4d=z(o){C T.1r(o)}})(5g);',
				62,
				327,
				'||||opts|||||||||||||||||||||||if|||cfs||items||dimensions|function|typeof|var|return|visible|trigger|true|auto|else|a_dur|getItems|css|totalItems|padding|number|firstItem|case|false|next|prev|this|easing|pagination|duration|usePadding|scroll|length||||variable|play|break|boolean|button|data|bind|log|unbind|tt0|animate|container|undefined|call|remove|string|cfs_origCssMargin|object|resetMargin|lt|fx|filter|switch|fn|carouFredSel|each|c_new|eq|l_old|uncover|mousewheel|pause|is|l_new|fx_fade|preventDefault|direction|left|Math|oldVisible|parseInt|circular|w_siz|crossfade|cover|key|start|pauseDuration|position|isNaN|perc|enableNavi|gt|l_cur|stop|complete|updatePageStatus|slideTo|destroy|css_o|for|width|extend|marginRight|marginBottom|parent|null|pauseTimePassed|pauseOnHover|Not|last|getTotalSize|getSizes|a_cur|a_old|fade|opacity|f_dur|linkAnchors|click|configuration|ani_o|total|height|opts_orig|variableVisible|getVisibleItemsNext|getNaviObject|nap|marginTop|marginLeft|pausedGlobal|oI|appendTo|getItemIndex|jquery|setSizes|showNavi|removeClass|getLargestSize|getObject|top|getAutoPadding|minimum|keys|autoTimeout|autoInterval|timerInterval|100|ceil|not|scrolling|slidePrev|slideNext|valid|conditions|onEnd|infinite|clone|mapWrapperSizes|onBefore|onAfter|currentPosition|addClass|hover|num|The|public||||method|deprecated|use|the|custom|event|window|cur_p|console|selected|init|defaults|getTrueLargestSize|hasVariableSizes|getTrueInnerSize|maxDimention|anchorBuilder|delay|float|none|unbind_events|animated|getNewItemsPrev|a_new|fx_cover|fx_uncover|default|getNewItemsNext|append|show|hide|getKeyCode|arr|up|right|innerWidth|outerWidth|innerHeight|outerHeight|floor|getCurrentItems|getPadding|pageAnchorBuilder|build|absolute|relative|hidden|cfs_origCss|bind_events|clearInterval|onPausePause|dur2||setTimeout|onPauseEnd|onPauseStart|stopImmediatePropagation|enough|getVisibleItemsPrev|getOldItemsPrev|getOldItemsNext||insertItem|end|removeItem|caroufredsel|hash|index|eval|unbind_buttons|bind_buttons|document|keyup|keyCode|current_position|link_anchors|caroufredsel_wrapper|random|span|disabled|timer|while|cfs_tempCssMargin|s1|s2|getTotalSizeVariable|split|No|element|500|2500|fixed|Carousels|CSS|attribute|should|be|static|or|overflow|clearTimeout|resume|setInterval|prependTo|before|body|find|replaceWith|round|wrap|div|class|location|swing||href|down|toLowerCase|indexOf|paddingLeft|paddingRight|paddingTop||paddingBottom|px|join|in|try|catch|err|jQuery'
						.split('|'), 0, {}))
						
