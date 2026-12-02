!function(e){e.flexslider=function(n,t){var o=e(n);o.vars=e.extend({},e.flexslider.defaults,t);var a=o.vars.namespace,i=window.navigator&&window.navigator.msPointerEnabled&&window.MSGesture,r=("ontouchstart"in window||i||window.DocumentTouch&&document instanceof DocumentTouch)&&o.vars.touch,d="click touchend MSPointerUp",s="",c,l="vertical"===o.vars.direction,f=o.vars.reverse,u=o.vars.itemWidth>0,m="fade"===o.vars.animation,A=""!==o.vars.asNavFor,g={},h=!0;
e.data(n,"flexslider",o),g={init:function(){o.animating=!1,o.currentSlide=parseInt(o.vars.startAt?o.vars.startAt:0,10),isNaN(o.currentSlide)&&(o.currentSlide=0),
o.animatingTo=o.currentSlide,o.atEnd=0===o.currentSlide||o.currentSlide===o.last,o.containerSelector=o.vars.selector.substr(0,o.vars.selector.search(" ")),
o.slides=e(o.vars.selector,o),o.container=e(o.containerSelector,o),o.count=o.slides.length,o.syncExists=e(o.vars.sync).length>0,"slide"===o.vars.animation&&(o.vars.animation="swing"),
o.prop=l?"top":"marginLeft",o.args={},o.manualPause=!1,o.stopped=!1,o.started=!1,o.startTimeout=null,o.transitions=!o.vars.video&&!m&&o.vars.useCSS&&function(){
var e=document.createElement("div"),n=["perspectiveProperty","WebkitPerspective","MozPerspective","OPerspective","msPerspective"];for(var t in n)if(void 0!==e.style[n[t]])return o.pfx=n[t].replace("Perspective","").toLowerCase(),
o.prop="-"+o.pfx+"-transform",!0;return!1}(),""!==o.vars.controlsContainer&&(o.controlsContainer=e(o.vars.controlsContainer).length>0&&e(o.vars.controlsContainer)),
""!==o.vars.controlsNavContainer&&(o.controlsNavContainer=e(o.vars.controlsNavContainer).length>0&&e(o.vars.controlsNavContainer)),""!==o.vars.manualControls&&(o.manualControls=e(o.vars.manualControls).length>0&&e(o.vars.manualControls)),
o.vars.randomize&&(o.slides.sort(function(){return Math.round(Math.random())-.5}),o.container.empty().append(o.slides)),o.doMath(),o.setup("init"),o.vars.controlNav&&g.controlNav.setup(),
o.vars.directionNav&&g.directionNav.setup(),o.vars.keyboard&&(1===e(o.containerSelector).length||o.vars.multipleKeyboard)&&e(document).bind("keyup"+o.vars.eventNamespace+"-"+o.id,function(e){
var n=e.keyCode;if(!o.animating&&(39===n||37===n)){var t=39===n?o.getTarget("next"):37===n?o.getTarget("prev"):!1;o.flexAnimate(t,o.vars.pauseOnAction);
}}),o.vars.mousewheel&&o.bind("mousewheel"+o.vars.eventNamespace,function(e,n,t,a){e.preventDefault();var i=0>n?o.getTarget("next"):o.getTarget("prev");
o.flexAnimate(i,o.vars.pauseOnAction)}),o.vars.pausePlay&&g.pausePlay.setup(),o.vars.slideshow&&o.vars.pauseInvisible&&g.pauseInvisible.init(),o.vars.slideshow&&(o.vars.pauseOnHover&&o.hover(function(){
o.manualPlay||o.manualPause||o.pause()},function(){o.manualPause||o.manualPlay||o.stopped||o.play()}),o.vars.pauseInvisible&&g.pauseInvisible.isHidden()||(o.vars.initDelay>0?o.startTimeout=setTimeout(o.play,o.vars.initDelay):o.play())),
A&&g.asNav.setup(),r&&o.vars.touch&&g.touch(),(!m||m&&o.vars.smoothHeight)&&e(window).bind("resize"+o.vars.eventNamespace+"-"+o.id+" orientationchange"+o.vars.eventNamespace+"-"+o.id+" focus"+o.vars.eventNamespace+"-"+o.id,g.resize),
o.find("img").attr("draggable","false"),setTimeout(function(){o.vars.start(o)},200)},asNav:{setup:function(){o.asNav=!0,o.animatingTo=Math.floor(o.currentSlide/o.move),
o.currentItem=o.currentSlide,o.slides.removeClass(a+"active-slide").eq(o.currentItem).addClass(a+"active-slide"),i?(n._slider=o,o.slides.each(function(){
var n=this;n._gesture=new MSGesture,n._gesture.target=n,n.addEventListener("MSPointerDown",function(e){e.preventDefault(),e.currentTarget._gesture&&e.currentTarget._gesture.addPointer(e.pointerId);
},!1),n.addEventListener("MSGestureTap",function(n){n.preventDefault();var t=e(this),a=t.index();e(o.vars.asNavFor).data("flexslider").animating||t.hasClass("active")||(o.direction=o.currentItem<a?"next":"prev",
o.flexAnimate(a,o.vars.pauseOnAction,!1,!0,!0))})})):o.slides.on(d.split(" ").join(o.vars.eventNamespace+" "),function(n){n.preventDefault();var t=e(this),i=t.index(),r=t.offset().left-e(o).scrollLeft();
0>=r&&t.hasClass(a+"active-slide")?o.flexAnimate(o.getTarget("prev"),!0):e(o.vars.asNavFor).data("flexslider").animating||t.hasClass(a+"active-slide")||(o.direction=o.currentItem<i?"next":"prev",
o.flexAnimate(i,o.vars.pauseOnAction,!1,!0,!0))})}},controlNav:{setup:function(){o.manualControls?g.controlNav.setupManual():g.controlNav.setupPaging();
},setupPaging:function(){var n="thumbnails"===o.vars.controlNav?"control-thumbs":"control-paging",t=1,i,r;if(o.controlNavScaffold=e('<ol class="'+a+"control-nav "+a+n+'"></ol>'),
o.pagingCount>1)for(var c=0;c<o.pagingCount;c++){if(r=o.slides.eq(c),i="thumbnails"===o.vars.controlNav?'<img src="'+r.attr("data-thumb")+'"/>':"<a>"+t+"</a>",
"thumbnails"===o.vars.controlNav&&!0===o.vars.thumbCaptions){var l=r.attr("data-thumbcaption");""!=l&&void 0!=l&&(i+='<span class="'+a+'caption">'+l+"</span>");
}o.controlNavScaffold.append("<li>"+i+"</li>"),t++}o.controlsNavContainer?e(o.controlsNavContainer).append(o.controlNavScaffold):o.append(o.controlNavScaffold),
g.controlNav.set(),g.controlNav.active(),o.controlNavScaffold.delegate("a, img",d,function(n){if(n.preventDefault(),""===s||s===n.type){var t=e(this),i=o.controlNav.index(t);
t.hasClass(a+"active")||(o.direction=i>o.currentSlide?"next":"prev",o.flexAnimate(i,o.vars.pauseOnAction))}""===s&&(s=n.type),g.setToClearWatchedEvent();
})},setupManual:function(){o.controlNav=o.manualControls,g.controlNav.active(),o.controlNav.bind(d,function(n){if(n.preventDefault(),""===s||s===n.type){
var t=e(this),i=o.controlNav.index(t);t.hasClass(a+"active")||(i>o.currentSlide?o.direction="next":o.direction="prev",o.flexAnimate(i,o.vars.pauseOnAction));
}""===s&&(s=n.type),g.setToClearWatchedEvent()})},set:function(){var n="thumbnails"===o.vars.controlNav?"img":"a";o.controlNav=e("."+a+"control-nav li "+n,o.controlsNavContainer?o.controlsNavContainer:o);
},active:function(){o.controlNav.removeClass(a+"active").eq(o.animatingTo).addClass(a+"active")},update:function(n,t){o.pagingCount>1&&"add"===n?o.controlNavScaffold.append(e("<li><a>"+o.count+"</a></li>")):1===o.pagingCount?o.controlNavScaffold.find("li").remove():o.controlNav.eq(t).closest("li").remove(),
g.controlNav.set(),o.pagingCount>1&&o.pagingCount!==o.controlNav.length?o.update(t,n):g.controlNav.active()}},directionNav:{setup:function(){var n=e('<ul class="'+a+'direction-nav"><li><a class="'+a+'prev" href="#">'+o.vars.prevText+'</a></li><li><a class="'+a+'next" href="#">'+o.vars.nextText+"</a></li></ul>");
o.controlsContainer?(e(o.controlsContainer).append(n),o.directionNav=e("."+a+"direction-nav li a",o.controlsContainer)):(o.append(n),o.directionNav=e("."+a+"direction-nav li a",o)),
g.directionNav.update(),o.directionNav.bind(d,function(n){n.preventDefault();var t;(""===s||s===n.type)&&(t=e(this).hasClass(a+"next")?o.getTarget("next"):o.getTarget("prev"),
o.flexAnimate(t,o.vars.pauseOnAction)),""===s&&(s=n.type),g.setToClearWatchedEvent()})},update:function(){var e=a+"disabled";1===o.pagingCount?o.directionNav.addClass(e).attr("tabindex","-1"):o.vars.animationLoop?o.directionNav.removeClass(e).removeAttr("tabindex"):0===o.animatingTo?o.directionNav.removeClass(e).filter("."+a+"prev").addClass(e).attr("tabindex","-1"):o.animatingTo===o.last?o.directionNav.removeClass(e).filter("."+a+"next").addClass(e).attr("tabindex","-1"):o.directionNav.removeClass(e).removeAttr("tabindex");
}},pausePlay:{setup:function(){var n=e('<div class="'+a+'pauseplay"><a></a></div>');o.controlsContainer?(o.controlsContainer.append(n),o.pausePlay=e("."+a+"pauseplay a",o.controlsContainer)):(o.append(n),
o.pausePlay=e("."+a+"pauseplay a",o)),g.pausePlay.update(o.vars.slideshow?a+"pause":a+"play"),o.pausePlay.bind(d,function(n){n.preventDefault(),(""===s||s===n.type)&&(e(this).hasClass(a+"pause")?(o.manualPause=!0,
o.manualPlay=!1,o.pause()):(o.manualPause=!1,o.manualPlay=!0,o.play())),""===s&&(s=n.type),g.setToClearWatchedEvent()})},update:function(e){"play"===e?o.pausePlay.removeClass(a+"pause").addClass(a+"play").html(o.vars.playText):o.pausePlay.removeClass(a+"play").addClass(a+"pause").html(o.vars.pauseText);
}},touch:function(){function e(e){o.animating?e.preventDefault():(window.navigator.msPointerEnabled||1===e.touches.length)&&(o.pause(),h=l?o.h:o.w,p=Number(new Date),
S=e.touches[0].pageX,y=e.touches[0].pageY,g=u&&f&&o.animatingTo===o.last?0:u&&f?o.limit-(o.itemW+o.vars.itemMargin)*o.move*o.animatingTo:u&&o.currentSlide===o.last?o.limit:u?(o.itemW+o.vars.itemMargin)*o.move*o.currentSlide:f?(o.last-o.currentSlide+o.cloneOffset)*h:(o.currentSlide+o.cloneOffset)*h,
c=l?y:S,A=l?S:y,n.addEventListener("touchmove",t,!1),n.addEventListener("touchend",a,!1))}function t(e){S=e.touches[0].pageX,y=e.touches[0].pageY,w=l?c-y:c-S,
v=l?Math.abs(w)<Math.abs(S-A):Math.abs(w)<Math.abs(y-A);var a=500;!v||Number(new Date)-p>a?(e.preventDefault(),!m&&o.transitions&&(o.vars.animationLoop||(w/=0===o.currentSlide&&0>w||o.currentSlide===o.last&&w>0?Math.abs(w)/h+2:1),
o.setProps(g+w,"setTouch"))):(n.removeEventListener("touchmove",t,!1),o.animating=!1)}function a(e){if(n.removeEventListener("touchmove",t,!1),o.animatingTo===o.currentSlide&&!v&&null!==w){
var i=f?-w:w,r=i>0?o.getTarget("next"):o.getTarget("prev");o.canAdvance(r)&&(Number(new Date)-p<550&&Math.abs(i)>50||Math.abs(i)>h/2)?o.flexAnimate(r,o.vars.pauseOnAction):m||o.flexAnimate(o.currentSlide,o.vars.pauseOnAction,!0);
}n.removeEventListener("touchend",a,!1),c=null,A=null,w=null,g=null}function r(e){e.stopPropagation(),o.animating?e.preventDefault():(o.pause(),n._gesture.addPointer(e.pointerId),
E=0,h=l?o.h:o.w,p=Number(new Date),g=u&&f&&o.animatingTo===o.last?0:u&&f?o.limit-(o.itemW+o.vars.itemMargin)*o.move*o.animatingTo:u&&o.currentSlide===o.last?o.limit:u?(o.itemW+o.vars.itemMargin)*o.move*o.currentSlide:f?(o.last-o.currentSlide+o.cloneOffset)*h:(o.currentSlide+o.cloneOffset)*h);
}function d(e){e.stopPropagation();var t=e.target._slider;if(t){var o=-e.translationX,a=-e.translationY;return E+=l?a:o,w=E,v=l?Math.abs(E)<Math.abs(-o):Math.abs(E)<Math.abs(-a),
e.detail===e.MSGESTURE_FLAG_INERTIA?void setImmediate(function(){n._gesture.stop()}):void((!v||Number(new Date)-p>500)&&(e.preventDefault(),!m&&t.transitions&&(t.vars.animationLoop||(w=E/(0===t.currentSlide&&0>E||t.currentSlide===t.last&&E>0?Math.abs(E)/h+2:1)),
t.setProps(g+w,"setTouch"))))}}function s(e){e.stopPropagation();var n=e.target._slider;if(n){if(n.animatingTo===n.currentSlide&&!v&&null!==w){var t=f?-w:w,o=t>0?n.getTarget("next"):n.getTarget("prev");
n.canAdvance(o)&&(Number(new Date)-p<550&&Math.abs(t)>50||Math.abs(t)>h/2)?n.flexAnimate(o,n.vars.pauseOnAction):m||n.flexAnimate(n.currentSlide,n.vars.pauseOnAction,!0);
}c=null,A=null,w=null,g=null,E=0}}var c,A,g,h,w,p,v=!1,S=0,y=0,E=0;i?(n.style.msTouchAction="none",n._gesture=new MSGesture,n._gesture.target=n,n.addEventListener("MSPointerDown",r,!1),
n._slider=o,n.addEventListener("MSGestureChange",d,!1),n.addEventListener("MSGestureEnd",s,!1)):n.addEventListener("touchstart",e,!1)},resize:function(){
!o.animating&&o.is(":visible")&&(u||o.doMath(),m?g.smoothHeight():u?(o.slides.width(o.computedW),o.update(o.pagingCount),o.setProps()):l?(o.viewport.height(o.h),
o.setProps(o.h,"setTotal")):(o.vars.smoothHeight&&g.smoothHeight(),o.newSlides.width(o.computedW),o.setProps(o.computedW,"setTotal")))},smoothHeight:function(e){
if(!l||m){var n=m?o:o.viewport;e?n.animate({height:o.slides.eq(o.animatingTo).height()},e):n.height(o.slides.eq(o.animatingTo).height())}},sync:function(n){
var t=e(o.vars.sync).data("flexslider"),a=o.animatingTo;switch(n){case"animate":t.flexAnimate(a,o.vars.pauseOnAction,!1,!0);break;case"play":t.playing||t.asNav||t.play();
break;case"pause":t.pause()}},uniqueID:function(n){return n.filter("[id]").add(n.find("[id]")).each(function(){var n=e(this);n.attr("id",n.attr("id")+"_clone");
}),n},pauseInvisible:{visProp:null,init:function(){var e=["webkit","moz","ms","o"];if("hidden"in document)return"hidden";for(var n=0;n<e.length;n++)e[n]+"Hidden"in document&&(g.pauseInvisible.visProp=e[n]+"Hidden");
if(g.pauseInvisible.visProp){var t=g.pauseInvisible.visProp.replace(/[H|h]idden/,"")+"visibilitychange";document.addEventListener(t,function(){g.pauseInvisible.isHidden()?o.startTimeout?clearTimeout(o.startTimeout):o.pause():o.started?o.play():o.vars.initDelay>0?setTimeout(o.play,o.vars.initDelay):o.play();
})}},isHidden:function(){return document[g.pauseInvisible.visProp]||!1}},setToClearWatchedEvent:function(){clearTimeout(c),c=setTimeout(function(){s="";
},3e3)}},o.flexAnimate=function(n,t,i,d,s){if(o.vars.animationLoop||n===o.currentSlide||(o.direction=n>o.currentSlide?"next":"prev"),A&&1===o.pagingCount&&(o.direction=o.currentItem<n?"next":"prev"),
!o.animating&&(o.canAdvance(n,s)||i)&&o.is(":visible")){if(A&&d){var c=e(o.vars.asNavFor).data("flexslider");if(o.atEnd=0===n||n===o.count-1,c.flexAnimate(n,!0,!1,!0,s),
o.direction=o.currentItem<n?"next":"prev",c.direction=o.direction,Math.ceil((n+1)/o.visible)-1===o.currentSlide||0===n)return o.currentItem=n,o.slides.removeClass(a+"active-slide").eq(n).addClass(a+"active-slide"),
!1;o.currentItem=n,o.slides.removeClass(a+"active-slide").eq(n).addClass(a+"active-slide"),n=Math.floor(n/o.visible)}if(o.animating=!0,o.animatingTo=n,
t&&o.pause(),o.vars.before(o),o.syncExists&&!s&&g.sync("animate"),o.vars.controlNav&&g.controlNav.active(),u||o.slides.removeClass(a+"active-slide").eq(n).addClass(a+"active-slide"),
o.atEnd=0===n||n===o.last,o.vars.directionNav&&g.directionNav.update(),n===o.last&&(o.vars.end(o),o.vars.animationLoop||o.pause()),m)r?(o.slides.eq(o.currentSlide).css({
opacity:0,zIndex:1}),o.slides.eq(n).css({opacity:1,zIndex:2}),o.wrapup(h)):(o.slides.eq(o.currentSlide).css({zIndex:1}).animate({opacity:0},o.vars.animationSpeed,o.vars.easing),
o.slides.eq(n).css({zIndex:2}).animate({opacity:1},o.vars.animationSpeed,o.vars.easing,o.wrapup));else{var h=l?o.slides.filter(":first").height():o.computedW,w,p,v;
u?(w=o.vars.itemMargin,v=(o.itemW+w)*o.move*o.animatingTo,p=v>o.limit&&1!==o.visible?o.limit:v):p=0===o.currentSlide&&n===o.count-1&&o.vars.animationLoop&&"next"!==o.direction?f?(o.count+o.cloneOffset)*h:0:o.currentSlide===o.last&&0===n&&o.vars.animationLoop&&"prev"!==o.direction?f?0:(o.count+1)*h:f?(o.count-1-n+o.cloneOffset)*h:(n+o.cloneOffset)*h,
o.setProps(p,"",o.vars.animationSpeed),o.transitions?(o.vars.animationLoop&&o.atEnd||(o.animating=!1,o.currentSlide=o.animatingTo),o.container.unbind("webkitTransitionEnd"+o.vars.eventNamespace+" transitionend"+o.vars.eventNamespace),
o.container.bind("webkitTransitionEnd"+o.vars.eventNamespace+" transitionend"+o.vars.eventNamespace,function(){o.wrapup(h)})):o.container.animate(o.args,o.vars.animationSpeed,o.vars.easing,function(){
o.wrapup(h)})}o.vars.smoothHeight&&g.smoothHeight(o.vars.animationSpeed)}},o.wrapup=function(e){m||u||(0===o.currentSlide&&o.animatingTo===o.last&&o.vars.animationLoop?o.setProps(e,"jumpEnd"):o.currentSlide===o.last&&0===o.animatingTo&&o.vars.animationLoop&&o.setProps(e,"jumpStart")),
o.animating=!1,o.currentSlide=o.animatingTo,o.vars.after(o)},o.animateSlides=function(){!o.animating&&h&&o.flexAnimate(o.getTarget("next"))},o.pause=function(){
clearInterval(o.animatedSlides),o.animatedSlides=null,o.playing=!1,o.vars.pausePlay&&g.pausePlay.update("play"),o.syncExists&&g.sync("pause")},o.play=function(){
o.playing&&clearInterval(o.animatedSlides),o.animatedSlides=o.animatedSlides||setInterval(o.animateSlides,o.vars.slideshowSpeed),o.started=o.playing=!0,
o.vars.pausePlay&&g.pausePlay.update("pause"),o.syncExists&&g.sync("play")},o.stop=function(){o.pause(),o.stopped=!0},o.canAdvance=function(e,n){var t=A?o.pagingCount-1:o.last;
return n?!0:A&&o.currentItem===o.count-1&&0===e&&"prev"===o.direction?!0:A&&0===o.currentItem&&e===o.pagingCount-1&&"next"!==o.direction?!1:e!==o.currentSlide||A?o.vars.animationLoop?!0:o.atEnd&&0===o.currentSlide&&e===t&&"next"!==o.direction?!1:o.atEnd&&o.currentSlide===t&&0===e&&"next"===o.direction?!1:!0:!1;
},o.getTarget=function(e){return o.direction=e,"next"===e?o.currentSlide===o.last?0:o.currentSlide+1:0===o.currentSlide?o.last:o.currentSlide-1},o.setProps=function(e,n,t){
var a=function(){var t=e?e:(o.itemW+o.vars.itemMargin)*o.move*o.animatingTo,a=function(){if(u)return"setTouch"===n?e:f&&o.animatingTo===o.last?0:f?o.limit-(o.itemW+o.vars.itemMargin)*o.move*o.animatingTo:o.animatingTo===o.last?o.limit:t;
switch(n){case"setTotal":return f?(o.count-1-o.currentSlide+o.cloneOffset)*e:(o.currentSlide+o.cloneOffset)*e;case"setTouch":return f?e:e;case"jumpEnd":
return f?e:o.count*e;case"jumpStart":return f?o.count*e:e;default:return e}}();return-1*a+"px"}();o.transitions&&(a=l?"translate3d(0,"+a+",0)":"translate3d("+a+",0,0)",
t=void 0!==t?t/1e3+"s":"0s",o.container.css("-"+o.pfx+"-transition-duration",t),o.container.css("transition-duration",t)),o.args[o.prop]=a,(o.transitions||void 0===t)&&o.container.css(o.args),
o.container.css("transform",a)},o.setup=function(n){if(m)o.slides.css({width:"100%","float":"left",marginRight:"-100%",position:"relative"}),"init"===n&&(r?o.slides.css({
opacity:0,display:"block",webkitTransition:"opacity "+o.vars.animationSpeed/1e3+"s ease",zIndex:1}).eq(o.currentSlide).css({opacity:1,zIndex:2}):o.slides.css({
opacity:0,display:"block",zIndex:1}).eq(o.currentSlide).css({zIndex:2}).animate({opacity:1},o.vars.animationSpeed,o.vars.easing)),o.vars.smoothHeight&&g.smoothHeight();else{
var t,i;"init"===n&&(o.viewport=e('<div class="'+a+'viewport"></div>').css({overflow:"hidden",position:"relative"}).appendTo(o).append(o.container),o.cloneCount=0,
o.cloneOffset=0,f&&(i=e.makeArray(o.slides).reverse(),o.slides=e(i),o.container.empty().append(o.slides))),o.vars.animationLoop&&!u&&(o.cloneCount=2,o.cloneOffset=1,
"init"!==n&&o.container.find(".clone").remove(),o.container.append(g.uniqueID(o.slides.first().clone().addClass("clone")).attr("aria-hidden","true")).prepend(g.uniqueID(o.slides.last().clone().addClass("clone")).attr("aria-hidden","true"))),
o.newSlides=e(o.vars.selector,o),t=f?o.count-1-o.currentSlide+o.cloneOffset:o.currentSlide+o.cloneOffset,l&&!u?(o.container.height(200*(o.count+o.cloneCount)+"%").css("position","absolute").width("100%"),
setTimeout(function(){o.newSlides.css({display:"block"}),o.doMath(),o.viewport.height(o.h),o.setProps(t*o.h,"init")},"init"===n?100:0)):(o.container.width(200*(o.count+o.cloneCount)+"%"),
o.setProps(t*o.computedW,"init"),setTimeout(function(){o.doMath(),o.newSlides.css({width:o.computedW,"float":"left",display:"block"}),o.vars.smoothHeight&&g.smoothHeight();
},"init"===n?100:0))}u||o.slides.removeClass(a+"active-slide").eq(o.currentSlide).addClass(a+"active-slide"),o.vars.init(o)},o.doMath=function(){var e=o.slides.first(),n=o.vars.itemMargin,t=o.vars.minItems,a=o.vars.maxItems;
o.w=void 0===o.viewport?o.width():o.viewport.width(),o.h=e.height(),o.boxPadding=e.outerWidth()-e.width(),u?(o.itemT=o.vars.itemWidth+n,o.minW=t?t*o.itemT:o.w,
o.maxW=a?a*o.itemT-n:o.w,o.itemW=o.minW>o.w?(o.w-n*(t-1))/t:o.maxW<o.w?(o.w-n*(a-1))/a:o.vars.itemWidth>o.w?o.w:o.vars.itemWidth,o.visible=Math.floor(o.w/o.itemW),
o.move=o.vars.move>0&&o.vars.move<o.visible?o.vars.move:o.visible,o.pagingCount=Math.ceil((o.count-o.visible)/o.move+1),o.last=o.pagingCount-1,o.limit=1===o.pagingCount?0:o.vars.itemWidth>o.w?o.itemW*(o.count-1)+n*(o.count-1):(o.itemW+n)*o.count-o.w-n):(o.itemW=o.w,
o.pagingCount=o.count,o.last=o.count-1),o.computedW=o.itemW-o.boxPadding},o.update=function(e,n){o.doMath(),u||(e<o.currentSlide?o.currentSlide+=1:e<=o.currentSlide&&0!==e&&(o.currentSlide-=1),
o.animatingTo=o.currentSlide),o.vars.controlNav&&!o.manualControls&&("add"===n&&!u||o.pagingCount>o.controlNav.length?g.controlNav.update("add"):("remove"===n&&!u||o.pagingCount<o.controlNav.length)&&(u&&o.currentSlide>o.last&&(o.currentSlide-=1,
o.animatingTo-=1),g.controlNav.update("remove",o.last))),o.vars.directionNav&&g.directionNav.update()},o.addSlide=function(n,t){var a=e(n);o.count+=1,o.last=o.count-1,
l&&f?void 0!==t?o.slides.eq(o.count-t).after(a):o.container.prepend(a):void 0!==t?o.slides.eq(t).before(a):o.container.append(a),o.update(t,"add"),o.slides=e(o.vars.selector+":not(.clone)",o),
o.setup(),o.vars.added(o)},o.removeSlide=function(n){var t=isNaN(n)?o.slides.index(e(n)):n;o.count-=1,o.last=o.count-1,isNaN(n)?e(n,o.slides).remove():l&&f?o.slides.eq(o.last).remove():o.slides.eq(n).remove(),
o.doMath(),o.update(t,"remove"),o.slides=e(o.vars.selector+":not(.clone)",o),o.setup(),o.vars.removed(o)};var w=0;o.destroy=function(){var n="."+o.vars.namespace;
e(document).unbind(o.vars.eventNamespace+"-"+o.id),e(window).unbind(o.vars.eventNamespace+"-"+o.id),o.slides.unbind(o.vars.eventNamespace),o.container.unbind(o.vars.eventNamespace),
clearTimeout(w),w=setTimeout(function(){o.vars.controlNav&&o.controlNav.closest(n+"control-nav").remove(),o.vars.directionNav&&o.directionNav.closest(n+"direction-nav").remove(),
o.vars.pausePlay&&o.pausePlay.closest(n+"pauseplay").remove(),o.find(".clone").remove(),o.unbind(o.vars.eventNamespace),"slide"==o.vars.animation&&o.container.unwrap(),
o.container.removeAttr("style"),o.slides.removeAttr("style"),o.slides.filter(n+"active-slide").removeClass(o.vars.namespace+"active-slide"),o.stop(),o.removeData("flexslider");
},10)},g.init()},e(window).blur(function(e){focused=!1}).focus(function(e){focused=!0}),e.flexslider.defaults={namespace:"flex-",eventNamespace:".flexslider",
selector:".slides > li",animation:"fade",easing:"swing",direction:"horizontal",reverse:!1,animationLoop:!0,smoothHeight:!1,startAt:0,slideshow:!0,slideshowSpeed:7e3,
animationSpeed:600,initDelay:0,randomize:!1,thumbCaptions:!1,pauseOnAction:!0,pauseOnHover:!1,pauseInvisible:!0,useCSS:!0,touch:!0,video:!1,controlNav:!0,
directionNav:!0,prevText:"Previous",nextText:"Next",keyboard:!0,multipleKeyboard:!1,mousewheel:!1,pausePlay:!1,pauseText:"Pause",playText:"Play",controlsContainer:"",
controlsNavContainer:"",manualControls:"",sync:"",asNavFor:"",itemWidth:0,itemMargin:0,minItems:1,maxItems:0,move:0,allowOneSlide:!0,start:function(){},
before:function(){},after:function(){},end:function(){},added:function(){},removed:function(){},init:function(){}},e.fn.flexslider=function(n){if(void 0===n&&(n={}),
"object"==typeof n)return this.each(function(){var t=e(this),o=n.selector?n.selector:".slides > li",a=t.find(o);1===a.length&&n.allowOneSlide===!0||0===a.length?(a.fadeIn(400),
n.start&&n.start(t)):void 0===t.data("flexslider")&&new e.flexslider(this,n)});var t=e(this).data("flexslider");if(t)switch(n){case"play":t.play();break;
case"pause":t.pause();break;case"stop":t.stop();break;case"next":t.flexAnimate(t.getTarget("next"),!0);break;case"prev":case"previous":t.flexAnimate(t.getTarget("prev"),!0);
break;case"destroy":t.destroy();break;default:"number"==typeof n&&t.flexAnimate(n,!0)}}}(jQuery),$(function(){$(".b-carousel:not(.b-carousel_init_false)").each(function(){
var e=$(this),n=e.hasClass("b-carousel_slider_on")?!0:!1,t=function(){var n=!$(".b-carousel__slide_pagination_hidden.b-carousel__active-slide",e).length;
$("b-carousel__control-nav").toggle(n)},o=function(){return t(),$.noop()},a=function(n){var t=$('.i-carousel__goto_slider[data-slider="'+n.animatingTo+'"]',e);
t.length&&t.click()},i=function(){t()};e.hasClass("b-carousel_toggle-slide_click")&&(o=function(e){$(".b-carousel__slide",e).on("click",function(n){n.preventDefault(),
e.flexAnimate(e.getTarget("next"))})}),e.flexslider({animation:"slide",slideshow:n,namespace:"b-carousel__",eventNamespace:".b-carousel",selector:".b-carousel__slides-wrapper > .b-carousel__slide",
controlsNavContainer:$(".b-carousel__navigation",e),start:o,before:a,after:i})}),$(".i-carousel__goto_slider").on("click",function(){return $("#"+$(this).data("carousel")).flexslider(parseInt($(this).data("slider"))),
!1})}),$(function(){function e(){return window.innerWidth<o?1:window.innerWidth<a?2:window.innerWidth<i?3:4}function n(){var n=$(".b-advantages").flexslider({
animation:"slide",namespace:"b-advantages__",eventNamespace:".b-advantages",selector:".b-advantages__list > .b-advantages__item",animationLoop:!1,slideshow:!1,
controlNav:!1,itemWidth:r,minItems:e(),maxItems:e()}).data("flexslider");return n}var t=200,o=520,a=700,i=900,r=284,d=_.throttle(function(){var t,o;Site.App.isAdaptivePage?(t=$(".b-advantages").data("flexslider")||n(),
o=e(),t.vars.minItems=o,t.vars.maxItems=o):$(".b-advantages").flexslider("destroy")},t,{leading:!1});$(window).on("resize orientationchange",d).resize();
}),function(){$(function(){var e;return e=$(".b-domain-form"),e.submit(function(){var n,t;return validate_regform_domains_count("domain_name",20)?(n=$(".b-table-tlds__checkbox.idn_tld .b-checkbox__native:not(:disabled)",e),
t=$(".b-domain-form__wrapper-tlds .b-checkbox__native",e),$(".b-table-tlds",e).length&&n.add(t).removeAttr("checked").attr("disabled","disabled"),!0):!1;
}),$(".b-domain-form__sticky",e).length&&$(".b-domain-form__sticky",e).iSticky({force:1,stuckClass:"b-domain-form__sticky_is_stuck"}),$(".b-domain-form__more-tlds",e).click(function(){
var n;return n=$(".b-domain-form__tlds"),n.length?($("body, html").animate({scrollTop:n.offset().top},500),!1):!$("#domain_name").val()||$(".b-main__tld-checkbox:checked").length?(e.unbind("submit").attr("action","/domain/new/").submit(),
!1):void 0}),$(".b-domain-form__whois-submit",e).click(function(n){return $('[name="domains"]',e.attr("action","/whois/")).attr("name","dname"),stopEvent(n),
e.off("submit").submit()})})}.call(this),$(function(){function e(){return window.innerWidth<o?1:window.innerWidth<a?2:3}function n(){var n=$(".b-domain-form-offer").flexslider({
animation:"slide",namespace:"b-domain-form-offer__",eventNamespace:".b-domain-form-offer",selector:".b-domain-form-offer__list > .b-domain-form-offer__item",
animationLoop:!1,controlNav:!1,itemWidth:i,minItems:e(),maxItems:e()}).data("flexslider");return n}var t=200,o=640,a=960,i=284,r=_.throttle(function(){
var t,o;return $(".b-domain-form-offer").length?void(Site.App.isAdaptivePage?(t=$(".b-domain-form-offer").data("flexslider")||n(),o=e(),t.vars.minItems=o,
t.vars.maxItems=o):$(".b-domain-form-offer").flexslider("destroy")):!1},t,{leading:!1});$(window).on("resize orientationchange",r).resize()});