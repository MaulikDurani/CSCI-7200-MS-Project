function NewsRotator(newsblock, visiblenewscount) {
    this.newsBlock = newsblock;
    this.visibleNewsCount = visiblenewscount;
    this.block = document.getElementById(this.newsBlock);
    this.newsCount = this.block.getElementsByTagName('div').length;
    this.newses = this.block.getElementsByTagName('div');
    this.subBlocksCount = Math.round(this.newses.length / this.visibleNewsCount);
    this.mOver = false;
    this.currentBlockIndex = 1;
}

NewsRotator.prototype.showNews = function showNews() {
if (this.newses) {
    for (var i=0,max=this.newses.length; i<max; i++){
        if (i>(this.visibleNewsCount-1)) {
            this.newses[i].style.display = "none";
        }
    }
}
}

NewsRotator.prototype.show = function show(pagenumber) {
    var startNewsIndex = pagenumber * this.visibleNewsCount - this.visibleNewsCount;
    this.currentBlockIndex = pagenumber;
    if (this.newses){
        for (var i=0,max=this.newses.length; i<max; i++){
            this.newses[i].style.display = "none";
        }
    }
    for (var i=startNewsIndex; i<(startNewsIndex+this.visibleNewsCount); i++){
        if (this.newses[i]) this.newses[i].style.display = "block";
    }
    for (var i=1; i<=this.subBlocksCount; i++){
        if (i != pagenumber) {
            document.getElementById('newslink'+i).style.borderTop = "1px solid #e6e6e6";
            document.getElementById('newslink'+i).style.background = "#f8f8f8";
        } else {
            document.getElementById('newslink'+i).style.borderTop = "1px solid #fff";
            document.getElementById('newslink'+i).style.background = "#fff";
        }
    }
}

NewsRotator.prototype.showPages = function showPages() {
    for (var i=this.subBlocksCount; i>0; i--) {
        document.write('<span class=\"newsnavlinks\">');
        document.write('<a href=\"#\" id=\"newslink' + i + '\"');
        if (i == this.subBlocksCount) document.write(' class=\"last\"');
        document.write(' onclick=\"ns.show(' + i + '); return false;\">' + i + '<\/a>');
        document.write('<\/span>');
    }
}
var animator = new Animator();
function nFader(id) {
	this.IE = navigator.userAgent.indexOf('MSIE')==-1 ? false :true;
	this.isIE6 = navigator.userAgent.indexOf('MSIE 6')==-1 ? false : true;
	this.fader = document.getElementById(id);
	this.fdTime=20;
	this.slides=[];
	this.curSlide = 0;
	this.faderInterval;
	this.timer=0;
	var that=this
	function Slide(el) {
		this.el=el;
		var _self=this;

		this.fd=function(){
			var o,op, tOut;
			o=_self.el;
			op = (o.style.opacity)?parseFloat(o.style.opacity,10):(parseInt(o.style.filter,10)/100);
		    if(op > 0.11) {
				op -= 0.1;
				o.style.opacity = op;
				o.style.filter='alpha(opacity=' + op*100 + ')';
				tOut = setTimeout(function() {_self.fd();}, that.fdTime);
			} else {
				o.style.display = 'none';
				tOut = clearTimeout(tOut);
			}
		}
	}
	var stexts=DOMUtils.getElementsByClass("b-fader__slide-text"), max=stexts[0].offsetHeight;

	for (var i=1,l=stexts.length; i<l; i++){
		if (stexts[i].offsetHeight > max) max = stexts[i].offsetHeight;
	}	
	for (var i=0,l=stexts.length; i<l; i++){
		stexts[i].style.height=max + "px";
	}
	stexts[0].parentNode.style.height = max + "px";
	
	var els=this.fader.children;
	for (var i=0, l=els.length; i<l; i++){
		this.slides[i] = new Slide(els[i]);
	}
	for (var i=0, l=this.slides.length; i<l; i++){
		this.slides[i].el.style.zIndex=this.slides.length-i;
		this.slides[i].el.style.opacity=1;
		this.slides[i].el.style.filter='alpha(opacity=100)';
	}
	if (!this.isIE6) {
	addHandler(that.fader.parentNode,'mouseover',function(){that.mOver = true});
	addHandler(that.fader.parentNode,'mouseout',function(){that.mOver = false});	
	var links="";
	for (i=1, l=this.slides.length+1;i<l;i++){
		links+='<a id="slidelink'+i+'" href="#" class="b-fader__link ">&nbsp;</a>&nbsp;';
	}
	document.getElementById("slidelinks1").innerHTML=links;
	DOMUtils.addClass(document.getElementById("slidelink1"), "b-fader__link-sel");
	var slidelinks=document.getElementById("slidelinks1").getElementsByTagName("a");
	for (var i=1,l=slidelinks.length+1; i<l;i++){
		addHandler(slidelinks[i-1],'click',function(x){
			return function(e) {	
				for (var i=1, l=that.slides.length+1;i<l;i++){
					DOMUtils.removeClass(slidelinks[i-1], "b-fader__link-sel");	
				};
				var _self;
				this==window ? _self=event.srcElement : _self=this;
				DOMUtils.addClass(_self,"b-fader__link-sel");
				animator.intervalRate=1; 
				if (that.slides[that.curSlide].el!=that.slides[x-1].el) 
					that.forward(x); 
				return (e.preventDefault) ? e.preventDefault() : e.returnValue = false;		
				};
		}(i));		
	}	
	this.forward = function(toSlide) {

			if(!toSlide) that.slides[that.curSlide].fd();	
				var time=that.fdTime*10;
					if (toSlide) time=0;
			setTimeout(function(){
				var i=that.curSlide, k = that.slides.length;
				while (true){
					(i==that.slides.length-1) ? i=0 : i++;
					that.slides[i].el.style.zIndex = k; 
					k--;
					if (k==1) break;
				}
				that.slides[that.curSlide].el.style.zIndex=1;
				(that.curSlide==that.slides.length-1) ? that.curSlide=0 : that.curSlide++;	
				for (var j=0, l=that.slides.length; j<l; j++){	
					that.slides[j].el.style.display="block";		
					that.slides[j].el.style.opacity=1;
					that.slides[j].el.style.filter='alpha(opacity=100)';
				}	
				if (toSlide){
					if (that.slides[that.curSlide].el!=that.slides[toSlide-1].el){
						that.forward(toSlide);
					}
				}
				else{				
					for (var i=1, l=that.slides.length+1;i<l;i++){
						if (i!=that.curSlide-1)
						DOMUtils.removeClass(slidelinks[i-1], "b-fader__link-sel");	
					}
					DOMUtils.addClass(slidelinks[that.curSlide], "b-fader__link-sel");	}	
			}, time);}
		if (that.timer==0){
			that.faderInterval=setInterval(function() {
				if (!that.mOver) that.forward();	
			}, 7000);
			that.timer=1;
		}		
		if (!that.IE){
	addHandler(window,'focus',function(){
		if (that.timer==0){
			that.faderInterval=setInterval(function() {
				if (!that.mOver) that.forward();	
			}, 7000);
			that.timer=1;
		}
	});	
	addHandler(window,'blur',function(){  clearInterval(that.faderInterval); that.timer=0;});
		}	
	}
}