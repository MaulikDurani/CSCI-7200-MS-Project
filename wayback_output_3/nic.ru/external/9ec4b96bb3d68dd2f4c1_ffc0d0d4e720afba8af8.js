var formController = (function(){

var op, o, tOut;

function showF(obj) {

if (document.getElementsByName('domain_check_form')[0] && document.getElementsByName('pop-up-domain-check')[0]) {
    copyChecked(document.getElementsByName('domain_check_form')[0], document.getElementsByName('pop-up-domain-check')[0]);
}

if(!o||o.id!==obj)
	o = document.getElementById(obj);
yScroll  = (window.scrollY) ? window.scrollY : (document.documentElement.scrollTop ? document.documentElement.scrollTop : document.body.scrollTop);
(yScroll > 0) ? (o.style.top = yScroll + 30 + 'px') : (o.style.top = 50 + 'px');
o.style.display="block";
op = (o.style.opacity)?parseFloat(o.style.opacity.replace(',','.')):(parseInt(o.style.filter)/100);
    if(op < 1) {
        op += 0.1;
        o.style.opacity = op;
        o.style.filter='alpha(opacity=' + op*100 + ')';
        tOut=setTimeout(function() {showF(obj)},20);
    } else {
				tOut = clearTimeout(tOut);
		}
document.getElementById('popup-domain-name').value=document.getElementById('testField').value;

var cNum=( document.getElementById('contract_num') || document.getElementsByName('subject_contract_num')[0] || 0 );
if (cNum) document.getElementById('pop_up_contract_num').value=cNum.value;
}

function hideF(obj) {
//o  = document.getElementById(obj);
op = (o.style.opacity)?parseFloat(o.style.opacity,10):(parseInt(o.style.filter,10)/100);
    if(op > 0.11) {
        op -= 0.1;
        o.style.opacity = op;
        o.style.filter='alpha(opacity=' + op*100 + ')';
        tOut = setTimeout(function() {hideF(obj)},20);
    } else {
        o.style.display = 'none';
				tOut = clearTimeout(tOut);
    }
    return false;
}

function copyChecked(fromElem, toElem) {
    var fromChecks = fromElem.getElementsByTagName('input');
    var toChecks   = toElem.getElementsByTagName('input');
//    if (fromElem.getElementsByTagName('select')[0]) {toElem.getElementsByTagName('select')[0].index = fromElem.getElementsByTagName('select')[0].selectedIndex;}
    for (var i=0; i<fromChecks.length; i++) {
        if (fromChecks[i].type=='checkbox') {
            for (var j=0; j<toChecks.length; j++){
                if (fromChecks[i].value == toChecks[j].value) toChecks[j].checked=fromChecks[i].checked;
            }
        }
    }
    return;
}



return {
    makeFog: function(target, showTrigger, hideTrigger) {
        document.getElementById(target).style.opacity = 0;
        document.getElementById(showTrigger).onclick = function() {showF(target); return false;}
        document.getElementById(hideTrigger).onclick = function() {hideF(target); return false;}
    }
}

}())




/*-------------------------------------------------------------*/
var dragLayer = (function() {

var dragObject,
mOffset,
veil,
self_vds;
function addVeil(vds){
    if(document.getElementById(vds)){
        self_vds=vds;
        veil=document.createElement("div");
        veil.style.width = document.getElementById(self_vds).offsetWidth + "px";
        veil.style.height = document.getElementById(self_vds).offsetHeight+"px";
        veil.style.position = "absolute";
		veil.style.top = "0";
        document.getElementById(self_vds).appendChild(veil);
		}
}

function removeVeil(){
     if(document.getElementById(self_vds)){
        document.getElementById(self_vds).removeChild(veil);
		}
}

	function clientWidth(){ // Ширина окна просмотра
	return document.documentElement.clientWidth == 0 ? document.body.clientWidth : document.documentElement.clientWidth;
}

function clientHeight(){ // Высота окна просмотра
	return document.documentElement.clientHeight == 0 ? document.body.clientHeight : document.documentElement.clientHeight;
}	

function mouseMove(e){
    e = e || window.event;
    if (e.pageX == null && e.clientX != null ) {
    	var html = document.documentElement;
    	var body = document.body;
    	e.pageX = e.clientX + (body.scrollLeft || 0) - (html.clientLeft || 0);
	e.pageY = e.clientY + (body.scrollTop || 0) - (html.clientTop || 0);
    }
    dragObject.style.position == 'absolute' ? '' : dragObject.style.position = 'absolute';
    if((e.pageY - (mOffset.y || 0)) < 0){
	dragObject.style.top ='0px';
	}else if (e.pageY + (dragObject.offsetHeight - (mOffset.y || 0)) > clientHeight() + document.body.scrollTop){
	dragObject.style.top=(clientHeight()+document.body.scrollTop)-dragObject.offsetHeight+'px';	
	}else{
	dragObject.style.top = e.pageY - (mOffset.y || 0) + 'px';
	};
	if((e.pageX - (mOffset.x || 0)) < 0){
	dragObject.style.left ='0px';
	}else if (e.pageX + (dragObject.offsetWidth - (mOffset.x || 0)) > clientWidth()){
	dragObject.style.left=clientWidth()-dragObject.offsetWidth+'px';
	}else{
	dragObject.style.left = e.pageX - (mOffset.x || 0) + 'px';
	};
    dragObject.style.margin = 0;
    return false;
}

function mouseDown(e, dragTargetId, activePart,vds) {
    e = e || window.event;
    if (e.pageX == null && e.clientX != null ) {
    	var html = document.documentElement;
    	var body = document.body;
    	e.pageX = e.clientX + (body.scrollLeft || 0) - (html.clientLeft || 0);
	e.pageY = e.clientY + (body.scrollTop || 0) - (html.clientTop || 0);
    }
    dragObject  = document.getElementById(dragTargetId);
    active 	= document.getElementById(activePart);
    mOffset = getMouseOffset(active, e);
    document.body.onselectstart = function() {return false;};
		document.body.ondragstart = function(){return false;};
		document.body.style.cssText = '-moz-user-select:none;-khtml-user-select:none;user-select:none';
		addHandler(document,'mousemove',mouseMove);
		addHandler(document,'mouseup',mouseUp);
		addVeil(vds);
		
		
    return false;
}

function mouseUp(vds){
	dragObject=null;
	removeHandler(document,'mousemove',mouseMove);
	removeHandler(document,'mouseup',mouseUp);
	removeVeil(vds);
	document.ondragstart=document.body.onselectstart=null;
	document.body.style.cssText = '';
}

function getMouseOffset(target, e) {
    var dPos = getPosition(target);
    return {x:(e.pageX-dPos.x), y:(e.pageY-dPos.y)}
}

return {
    makeDraggable: function(activePart, element,vds) {
        //document.getElementById(activePart).onmousedown = function(e) {mouseDown(e, element, activePart); return false;}
				addHandler(document.getElementById(activePart),'mousedown',function(e){mouseDown(e,element,activePart,vds);return false;});
    }
}
    

}())

function getPosition(e){
    var left = 0;
    var top  = 0;
    if (e.offsetParent) {
	while (e.offsetParent){
    	    left += e.offsetLeft;
    	    top  += e.offsetTop;
    	    e = e.offsetParent;
	}
    }
    left += e.offsetLeft;
    top  += e.offsetTop;
    return {x:left, y:top}
}

