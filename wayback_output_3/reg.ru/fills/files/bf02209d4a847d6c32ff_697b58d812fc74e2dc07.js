function stopEvent(a){return a&&(a.preventDefault?(a.preventDefault(),a.stopPropagation()):(a.returnValue=!1,a.cancelBubble=!0)),!1}function buildKeyboardInputs(){
var a=this;this.VKI_version="1.4",this.VKI_target=this.VKI_visible="",this.VKI_shift=this.VKI_capslock=this.VKI_alternate=this.VKI_dead=!1,this.VKI_deadkeysOn=!1,
this.VKI_kt="US",this.VKI_range=!1,this.VKI_keyCenter=3,this.VKI_layout=new Object,this.VKI_layoutDDK=new Object,this.VKI_layout.Russian=[[["ё","Ё"],["1","!"],["2",'"'],["3","№"],["4",";"],["5","%"],["6",":"],["7","?"],["8","*"],["9","("],["0",")"],["-","_"],["=","+"],["Bksp","Bksp"]],[["Tab","Tab"],["й","Й"],["ц","Ц"],["у","У"],["к","К"],["е","Е"],["н","Н"],["г","Г"],["ш","Ш"],["щ","Щ"],["з","З"],["х","Х"],["ъ","Ъ"],["Enter","Enter"]],[["Caps","Caps"],["ф","Ф"],["ы","Ы"],["в","В"],["а","А"],["п","П"],["р","Р"],["о","О"],["л","Л"],["д","Д"],["ж","Ж"],["э","Э"],["\\","/"]],[["Shift","Shift"],["/","|"],["я","Я"],["ч","Ч"],["с","С"],["м","М"],["и","И"],["т","Т"],["ь","Ь"],["б","Б"],["ю","Ю"],[".",","],["Shift","Shift"]],[[" "," "]]],
this.VKI_layout.US=[[["`","~"],["1","!"],["2","@"],["3","#"],["4","$"],["5","%"],["6","^"],["7","&"],["8","*"],["9","("],["0",")"],["-","_"],["=","+"],["Bksp","Bksp"]],[["Tab","Tab"],["q","Q"],["w","W"],["e","E"],["r","R"],["t","T"],["y","Y"],["u","U"],["i","I"],["o","O"],["p","P"],["[","{"],["]","}"],["\\","|"]],[["Caps","Caps"],["a","A"],["s","S"],["d","D"],["f","F"],["g","G"],["h","H"],["j","J"],["k","K"],["l","L"],[";",":"],["'",'"'],["Enter","Enter"]],[["Shift","Shift"],["z","Z"],["x","X"],["c","C"],["v","V"],["b","B"],["n","N"],["m","M"],[",","<"],[".",">"],["/","?"],["Shift","Shift"]],[[" "," "]]],
this.VKI_deadkey=new Object,this.VKI_deadkey['"']=this.VKI_deadkey["¨"]=[["a","ä"],["e","ë"],["i","ï"],["o","ö"],["u","ü"],["y","ÿ"],["ι","ϊ"],["υ","ϋ"],["A","Ä"],["E","Ë"],["I","Ï"],["O","Ö"],["U","Ü"],["Y","Ÿ"],["Ι","Ϊ"],["Υ","Ϋ"]],
this.VKI_deadkey["~"]=[["a","ã"],["o","õ"],["n","ñ"],["A","Ã"],["O","Õ"],["N","Ñ"]],this.VKI_deadkey["^"]=[["a","â"],["e","ê"],["i","î"],["o","ô"],["u","û"],["w","ŵ"],["y","ŷ"],["A","Â"],["E","Ê"],["I","Î"],["O","Ô"],["U","Û"],["W","Ŵ"],["Y","Ŷ"]],
this.VKI_deadkey["`"]=[["a","à"],["e","è"],["i","ì"],["o","ò"],["u","ù"],["A","À"],["E","È"],["I","Ì"],["O","Ò"],["U","Ù"]],this.VKI_deadkey["'"]=this.VKI_deadkey["´"]=this.VKI_deadkey["΄"]=[["a","á"],["e","é"],["i","í"],["o","ó"],["u","ú"],["α","ά"],["ε","έ"],["η","ή"],["ι","ί"],["ο","ό"],["υ","ύ"],["ω","ώ"],["A","Á"],["E","É"],["I","Í"],["O","Ó"],["U","Ú"],["Α","Ά"],["Ε","Έ"],["Η","Ή"],["Ι","Ί"],["Ο","Ό"],["Υ","Ύ"],["Ω","Ώ"]],
this.VKI_deadkey["΅"]=[["ι","ΐ"],["υ","ΰ"]],this.VKI_deadkey["°"]=this.VKI_deadkey["º"]=[["a","å"],["A","Å"]];for(var b=[document.getElementsByTagName("input"),document.getElementsByTagName("textarea")],c=0,d=0;c<b.length;c++)if(b[c])for(var e=0;e<b[c].length;e++)if(("TEXTAREA"==b[c][e].nodeName||"text"==b[c][e].type||"password"==b[c][e].type)&&b[c][e].className.indexOf("keyboardInput")>-1){
var f="";if(b[c][e].id)f=b[c][e].id;else do f="keyboardInputInitiator"+d++;while(document.getElementById(f));var g=document.createElement("img");g.src=static_prefix+"/i/keyboard.png",
g.alt="Keyboard interface",g.width=20,g.height=9,g.className="keyboardInputInitiator",g.title="Display graphical keyboard interface",g.onclick=function(b){
return function(){a.VKI_show(b)}}(f),b[c][e].id=f,b[c][e].parentNode.insertBefore(g,b[c][e].nextSibling),b[c][e].onclick=b[c][e].onkeypress=b[c][e].onselect=function(){
a.VKI_target.createTextRange&&(a.VKI_range=document.selection.createRange())}}this.VKI_keyboard=document.createElement("table"),this.VKI_keyboard.id="keyboardInputMaster",
this.VKI_keyboard.cellSpacing=this.VKI_keyboard.cellPadding=this.VKI_keyboard.border="0";var h=0;for(ktype in this.VKI_layout)"object"==typeof this.VKI_layout[ktype]&&h++;
var i=document.createElement("thead"),j=document.createElement("tr"),k=document.createElement("th");if(h>1){var l=document.createElement("select");for(ktype in this.VKI_layout)if("object"==typeof this.VKI_layout[ktype]){
var m=document.createElement("option");m.value=ktype,m.appendChild(document.createTextNode(ktype)),l.appendChild(m)}l.value=this.VKI_kt,l.onchange=function(){
a.VKI_kt=this.value,a.VKI_buildKeys(),a.VKI_position()},k.appendChild(l)}var n=document.createElement("label"),o=document.createElement("input");o.type="checkbox",
o.checked=this.VKI_deadkeysOn,o.title="Toggle dead key input",o.onclick=function(){return a.VKI_deadkeysOn=this.checked,this.nextSibling.nodeValue=" Dead keys: "+(this.checked?"On":"Off"),
a.VKI_modify(""),!0},n.appendChild(o),n.appendChild(document.createTextNode(" Dead keys: "+(o.checked?"On":"Off"))),k.appendChild(n),j.appendChild(k);var p=document.createElement("td"),q=document.createElement("span");
q.id="keyboardInputClear",q.appendChild(document.createTextNode("Clear")),q.title="Clear this input",q.onmousedown=function(){this.className="pressed"},
q.onmouseup=function(){this.className=""},q.onclick=function(){return a.VKI_target.value="",a.VKI_target.focus(),!1},p.appendChild(q);var r=document.createElement("span");
r.id="keyboardInputClose",r.appendChild(document.createTextNode("X")),r.title="Close this window",r.onmousedown=function(){this.className="pressed"},r.onmouseup=function(){
this.className=""},r.onclick=function(b){a.VKI_close()},p.appendChild(r),j.appendChild(p),i.appendChild(j),this.VKI_keyboard.appendChild(i);var s=document.createElement("tbody"),j=document.createElement("tr"),p=document.createElement("td");
p.colSpan="2";var t=document.createElement("div");t.id="keyboardInputLayout",p.appendChild(t);var t=document.createElement("div"),u=document.createElement("var");
u.appendChild(document.createTextNode("v"+this.VKI_version)),t.appendChild(u),p.appendChild(t),j.appendChild(p),s.appendChild(j),this.VKI_keyboard.appendChild(s),
this.VKI_buildKeys=function(){this.VKI_shift=this.VKI_capslock=this.VKI_alternate=this.VKI_dead=!1,this.VKI_deadkeysOn=this.VKI_layoutDDK[this.VKI_kt]?!1:this.VKI_keyboard.getElementsByTagName("label")[0].getElementsByTagName("input")[0].checked;
for(var b=this.VKI_keyboard.tBodies[0].getElementsByTagName("div")[0];b.firstChild;)b.removeChild(b.firstChild);for(var c=0,d=!1;c<this.VKI_layout[this.VKI_kt].length;c++){
var e=document.createElement("table");e.cellSpacing=e.cellPadding=e.border="0",this.VKI_layout[this.VKI_kt][c].length<=this.VKI_keyCenter&&(e.className="keyboardInputCenter");
for(var f=document.createElement("tbody"),g=document.createElement("tr"),h=0;h<this.VKI_layout[this.VKI_kt][c].length;h++){if(!this.VKI_layoutDDK[this.VKI_kt]&&!d)for(var i=0;i<this.VKI_layout[this.VKI_kt][c][h].length;i++)this.VKI_deadkey[this.VKI_layout[this.VKI_kt][c][h][i]]&&(d=!0);
var j=document.createElement("td");j.appendChild(document.createTextNode(this.VKI_layout[this.VKI_kt][c][h][0]));var k=!1;if(this.VKI_deadkeysOn)for(key in this.VKI_deadkey)key===this.VKI_layout[this.VKI_kt][c][h][0]&&(k=!0);
switch(j.className=k?"alive":"",this.VKI_layout[this.VKI_kt][c].length>this.VKI_keyCenter&&h==this.VKI_layout[this.VKI_kt][c].length-1&&(j.className+=" last"),
" "==this.VKI_layout[this.VKI_kt][c][h][0]&&(j.style.paddingLeft=j.style.paddingRight="50px"),j.onmouseover=function(a){"dead"!=this.className&&" "!=this.firstChild.nodeValue&&(this.className+=" hover");
},j.onmouseout=function(a){"dead"!=this.className&&(this.className=this.className.replace(/ ?(hover|pressed)/g,""))},j.onmousedown=function(a){"dead"!=this.className&&" "!=this.firstChild.nodeValue&&(this.className+=" pressed");
},j.onmouseup=function(a){"dead"!=this.className&&(this.className=this.className.replace(/ ?pressed/g,""))},j.ondblclick=function(){return!1},this.VKI_layout[this.VKI_kt][c][h][1]){
case"Caps":case"Shift":case"Alt":case"AltGr":j.onclick=function(b){return function(){return a.VKI_modify(b),!1}}(this.VKI_layout[this.VKI_kt][c][h][1]);
break;case"Tab":j.onclick=function(){return a.VKI_insert("	"),!1};break;case"Bksp":j.onclick=function(){if(a.VKI_target.focus(),a.VKI_target.setSelectionRange){
var b=a.VKI_target.selectionStart,c=a.VKI_target.selectionEnd;c>b&&b++,a.VKI_target.value=a.VKI_target.value.substr(0,b-1)+a.VKI_target.value.substr(c),
a.VKI_target.setSelectionRange(b-1,b-1)}else if(a.VKI_target.createTextRange){try{a.VKI_range.select()}catch(d){}a.VKI_range=document.selection.createRange(),
a.VKI_range.text.length||a.VKI_range.moveStart("character",-1),a.VKI_range.text=""}else a.VKI_target.value=a.VKI_target.value.substr(0,a.VKI_target.value.length-1);
return a.VKI_shift&&a.VKI_modify("Shift"),a.VKI_alternate&&a.VKI_modify("AltGr"),!0};break;case"Enter":j.onclick=function(){return"TEXTAREA"==a.VKI_target.nodeName?a.VKI_insert("\n"):a.VKI_close(),
!0};break;default:j.onclick=function(){if(a.VKI_deadkeysOn&&a.VKI_dead)if(a.VKI_dead!=this.firstChild.nodeValue){for(key in a.VKI_deadkey)if(key==a.VKI_dead){
if(" "!=this.firstChild.nodeValue){for(var b=0,c=!1;b<a.VKI_deadkey[key].length;b++)if(a.VKI_deadkey[key][b][0]==this.firstChild.nodeValue){a.VKI_insert(a.VKI_deadkey[key][b][1]),
c=!0;break}}else a.VKI_insert(a.VKI_dead),c=!0;break}}else c=!0;if(a.VKI_dead=!1,!c&&" "!=this.firstChild.nodeValue)if(a.VKI_deadkeysOn){for(key in a.VKI_deadkey)if(key==this.firstChild.nodeValue){
a.VKI_dead=key,this.className="dead",a.VKI_shift&&a.VKI_modify("Shift"),a.VKI_alternate&&a.VKI_modify("AltGr");break}a.VKI_dead||a.VKI_insert(this.firstChild.nodeValue);
}else a.VKI_insert(this.firstChild.nodeValue);return a.VKI_modify(""),!1};for(var i=this.VKI_layout[this.VKI_kt][c][h].length;4>i;i++)this.VKI_layout[this.VKI_kt][c][h][i]=" ";
}g.appendChild(j),f.appendChild(g),e.appendChild(f)}b.appendChild(e)}this.VKI_keyboard.getElementsByTagName("label")[0].style.display=d?"inline":"none";
},this.VKI_buildKeys(),window.sidebar||window.opera?(this.VKI_keyboard.onmousedown=function(){return!1},this.VKI_keyboard.onclick=function(){return!0}):this.VKI_keyboard.onselectstart=function(){
return!1},this.VKI_keyboard.style.display="none",document.body.appendChild(this.VKI_keyboard),this.VKI_modify=function(a){switch(a){case"Alt":case"AltGr":
this.VKI_alternate=!this.VKI_alternate;break;case"Caps":this.VKI_capslock=!this.VKI_capslock;break;case"Shift":this.VKI_shift=!this.VKI_shift}var b=0;!this.VKI_shift!=!this.VKI_capslock&&(b+=1);
for(var c=this.VKI_keyboard.getElementsByTagName("table"),d=0;d<c.length;d++)for(var e=c[d].getElementsByTagName("td"),f=0;f<e.length;f++){var g=alive=target=!1;
switch(this.VKI_layout[this.VKI_kt][d][f][1]){case"Alt":case"AltGr":this.VKI_alternate&&(g=!0);break;case"Shift":this.VKI_shift&&(g=!0);break;case"Caps":
this.VKI_capslock&&(g=!0);break;case"Tab":case"Enter":case"Bksp":break;default:if(a&&(e[f].firstChild.nodeValue=this.VKI_layout[this.VKI_kt][d][f][b+(this.VKI_alternate&&4==this.VKI_layout[this.VKI_kt][d][f].length?2:0)]),
this.VKI_deadkeysOn){var h=e[f].firstChild.nodeValue;if(this.VKI_dead){h==this.VKI_dead&&(g=!0);for(var i=0;i<this.VKI_deadkey[this.VKI_dead].length;i++)if(h==this.VKI_deadkey[this.VKI_dead][i][0]){
target=!0;break}}for(key in this.VKI_deadkey)if(key===h){alive=!0;break}}}e[f].className=g?"dead":target?"target":alive?"alive":"",f==e.length-1&&e.length>this.VKI_keyCenter&&(e[f].className+=" last");
}this.VKI_target.focus()},this.VKI_insert=function(a){if(this.VKI_target.focus(),this.VKI_target.setSelectionRange){var b=this.VKI_target.selectionStart,c=this.VKI_target.selectionEnd;
this.VKI_target.value=this.VKI_target.value.substr(0,b)+a+this.VKI_target.value.substr(c),"\n"==a&&window.opera&&b++,this.VKI_target.setSelectionRange(b+a.length,b+a.length);
}else if(this.VKI_target.createTextRange){try{this.VKI_range.select()}catch(d){}this.VKI_range=document.selection.createRange(),this.VKI_range.text=a,this.VKI_range.collapse(!0),
this.VKI_range.select()}else this.VKI_target.value+=a;this.VKI_shift&&this.VKI_modify("Shift"),this.VKI_alternate&&this.VKI_modify("AltGr"),this.VKI_target.focus();
},this.VKI_show=function(a){if(this.VKI_target=document.getElementById(a))if(this.VKI_visible!=a){this.VKI_range="",this.VKI_keyboard.style.display="none";
var b=this.VKI_target;this.VKI_target.keyboardPosition="absolute";do if("fixed"==VKI_getStyle(b,"position")){this.VKI_target.keyboardPosition="fixed";break;
}while(b=b.offsetParent);this.VKI_keyboard.style.top=this.VKI_keyboard.style.right=this.VKI_keyboard.style.bottom=this.VKI_keyboard.style.left="auto",this.VKI_keyboard.style.position=this.VKI_target.keyboardPosition;
try{this.VKI_keyboard.style.display="table"}catch(c){this.VKI_keyboard.style.display="block"}this.VKI_visible=this.VKI_target.id,this.VKI_position(),this.VKI_target.focus();
}else this.VKI_close()},this.VKI_position=function(){if(""!=a.VKI_visible){var b=VKI_findPos(a.VKI_target);a.VKI_keyboard.style.top=b[1]-("fixed"==a.VKI_target.keyboardPosition?document.body.scrollTop:0)+a.VKI_target.offsetHeight+3+"px",
a.VKI_keyboard.style.left=Math.min(VKI_innerDimensions()[0]-a.VKI_keyboard.offsetWidth-15,b[0])+"px"}},window.addEventListener?window.addEventListener("resize",this.VKI_position,!1):window.attachEvent&&window.attachEvent("onresize",this.VKI_position),
this.VKI_close=function(){this.VKI_keyboard.style.display="none",this.VKI_visible="",this.VKI_target.focus(),this.VKI_target=""}}function VKI_findPos(a){
var b=curtop=0;do b+=a.offsetLeft,curtop+=a.offsetTop;while(a=a.offsetParent);return[b,curtop]}function VKI_innerDimensions(){return self.innerHeight?[self.innerWidth,self.innerHeight]:document.documentElement&&document.documentElement.clientHeight?[document.documentElement.clientWidth,document.documentElement.clientHeight]:document.body?[document.body.clientWidth,document.body.clientHeight]:[0,0];
}function VKI_getStyle(a,b){if(a.currentStyle)var c=a.currentStyle[b];else if(window.getComputedStyle)var c=window.getComputedStyle(a,null)[b];return c;
}function message_box(a,b){$.message_box||($.message_box={visibled_count:0}),this.buttons=[];var c=this,d={button_class:"b-button b-button_color_primary b-button_size_normal"
};this.on_keypress_handler=$.noop;var e=function(a){$.extend(this,a);var b=$("<b>").text(this.text||"Button");this.width&&b.css("width",this.width),this.$button=$("<button>").append(b).appendTo('<td style="padding: 0 3px 0 3px">'),
this.container=this.$button.parent(),this.classes&&this.$button.addClass(this.classes),this.click&&this.$button.bind("click",{window:c},this.click),this.id&&this.$button.attr("id",this.id),
c.buttons.push(this)},f=function(a){$.extend(this,a);var b=this.width?this.width:"100%";this.container=$("<td>").css("width",b)};this.options=$.extend(d,b),
$.message_box.overlay||($.message_box.overlay=$('<div id="message_box_overlay" class="message_box_block_bg" style="display: none;">').appendTo(document.body));
var g=$('<div class="message_box_to_hide" style="display: none;">').jqoteapp("#message_block_template",{title:this.options.title||"",content:a}).appendTo(document.body),h=$('<table border="0" cellspacing="0" cellpadding="0" width="100%"></table>'),i=$("<tr></tr>").appendTo(h);
$(".message_box-btn",g).append(h),this.options.buttons?$.each(this.options.buttons,function(a){var b;"expander"===this.type?b=new f(this):(b=new e(this),
b&&b.$button.focus()),b&&i.append(b.container)}):(i.append(new f(this).container),i.append(new e({text:"OK",width:"50px",classes:this.options.button_class,
default_button:1,click:function(){c.hide()}}).container)),this.show=function(){$.message_box.visibled_count++,$.message_box.overlay.show(),g.show(),i.find("button:first").focus();
},this.hide=function(){$("body").unbind("keypress"),g.remove(),$.message_box.visibled_count--,$.message_box.visibled_count<=0&&($.message_box.visibled_count=0,
$.message_box.overlay.hide())}}function alert_animate(a,b,c,d){null==document.getElementById(a)&&c&&b.after('<span class="red new_red" id="'+a+'">'+c+"</span>"),
b.addClass("error").animate({borderBottomColor:"#E4E4E4",borderLeftColor:"#E4E4E4",borderRightColor:"#E4E4E4",borderTopColor:"#E4E4E4"},d)}function extPopUp(Url,Width,Height){
day=new Date,id=day.getTime(),eval("page"+id+" = window.open(Url, '"+id+"', 'toolbar=1,scrollbars=1,location=1,statusbar=1,menubar=1,resizable=1,width=Width,height=Height');");
}function extPopUpIE(Url){day=new Date,id=day.getTime(),eval("page"+id+" = window.open(Url, '"+id+"', 'toolbar=1,scrollbars=1,location=1,statusbar=1,menubar=1,resizable=1');");
}function changeall_selections(a,b,c){for(var d=0,e=b.length,f=0;f<a.elements.length;f++){var g=a.elements[f],h=g.name.substring(0,e);if(h==b&&!g.disabled)if(d++,
c>=d||!a.select_all.checked)g.checked=a.select_all.checked;else if(d==c+1)return void alert("Выделено только "+c+" позиций! Массовая операция невозможна для более чем "+c+" элементов.");
}}function gotoifconf(a,b){confirm(a)&&(location.href=b)}function gotoifconf_glamor(a,b){window.glamor_confirm?glamor_confirm(a,{ok:function(){location.href=b;
}}):gotoifconf(a,b)}function validate_regform(a){var b=$("#"+a).val();return b.length<1?(alert("Пожалуйста, введите имя домена."),!1):!0}function do_joke(a){
var b=/\.rub\b/i,c=$("#b-rub__popup");return b.test(a)?(c.hooc("show"),!1):!0}function validate_regform_domains_count(a,b,c){var d=!1,e=!0,f=$("#"+a).val(),g="";
return 0==f.replace(/[ ,;]/g,"").length?g=ru?"Пожалуйста, введите хотя бы одно имя домена для проверки.":"Please enter at least one domain name to check.":f.split(/[\s;,]+/).length>b&&(g="С помощью этой формы можно проверить не более "+b+" доменов одновременно.",
g+=c?"<br />Рекомендуем Вам разбить список на несколько блоков и проверять их последовательно.":'<br />Чтобы одновременно проверить больше доменов, используйте сервис &laquo;<a href="/domain/new/bulk" class="b-link">Регистрация доменов списком</a>&raquo;.'),
""!=g?(alert(g),!1):do_joke(f)}function capitalize_first_letter(a){return a?a.charAt(0).toUpperCase()+a.slice(1):""}function bind_default_value_for_input(a,b){
$(document).ready(function(){b||(b=$(a).val()),$(a).focus(function(){$(this).click()}),$(a).click(function(){$(this).val()==b&&$(this).val("")}),$(a).blur(function(){
""==$(this).val()&&$(this).val(b)})})}function check_email(a){return/^[0-9a-z_+\-\.]+\@([0-9a-zа-яё\-_]+\.)+[a-zа-яё]{2,}$/i.test(a)}function check_dname(a){
return/^(([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,8})$/i.test(a)}function check_not_idn_dname(a){return/xn\-\-/i.test(a)?0:/^(([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,8})$/i.test(a);
}function check_dnames(a){return/^((\*\.){0,1}([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,8})$/i.test(a)}function check_not_idn_dnames(a){
return/xn\-\-/i.test(a)?0:/^((\*\.){0,1}([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,8)}$/i.test(a)}function format_sum_to_triad(a){return(a+"").replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g,"$1 ");
}function format_sum_to_number(a){return parseFloat(a.replace(/(-?)(?:[^\d,\.]+|([\d,\.]+))/g,"$1$2").replace(",",".")).toFixed(2)}function url_param(a){
var b=new RegExp("[\\?&]"+a+"=([^&#]*)").exec(window.location.href);return b?b[1]:0}function truncate_domain_middle(a,b){"undefined"==typeof b&&(b=8);var c=new RegExp("(^\\S{%i})\\S{2,}([^\\.\\s]{%i})(\\.\\S+)".replace(/%i/g,b)),d=a.match(c);
if(null===d)return a;var e=d[1],f=d[2]+d[3],g=f.length-b-1;return g>0&&(f=d[2].substr(g)+d[3]),e+"&hellip;"+f}function toggle_checkbox_messages(a){$(document).ready(function(){
var b=$(a).find("#multi_checkbox").attr("checked")?"checked":!1;$(a).find("#multi_checkbox").attr("checked",b),$(a+" input:enabled[type=checkbox]:not(#multi_checkbox)").each(function(){
$(this).attr("checked",b)})})}function set_force_refresh_page(){return $('#new_messages_refresh_form input[name="force_refresh"]').attr("value",1),!0}function submit_message(a,b,c,d,e,f,g,h){
return $(document).ready(function(){var i=0,j=!1;if(j&&console.log("messages_div_id: "+a),h)$.ajax({url:"/user/process_message?id="+h+"&status="+b+"&process_result="+c,
async:!1,dataType:"json",success:function(a){if("ok"==a.result);else{if("redirect"!=a.result)return alert("Ошибка при обращении к  БД"),!1;window.location=a.redirect;
}}}),i=1;else{var k=$("#terms_accepted_"+e);if(!k.attr("checked")&&"accepted"==c&&!f)return alert("Вы должны согласиться с условиями Договора-Оферты!"),
!1;var l=$(a+" input[type=checkbox]:not(#multi_checkbox)").length;j&&console.log("ALL CHECKBOX NUM:"+l);var m=$(a+" input[type=checkbox]:checked:not(#multi_checkbox)");
j&&console.log("all cheked_num: "+m.length);var n=$(a+" input:enabled[type=checkbox]:checked:not(#multi_checkbox)");if(j&&console.log("enabled cheked_num: "+n.length),
!n.length&&"delayed"!=b)return alert("Вы должны выбрать как минимум 1 домен!"),!1;var o=[];if("delayed"!=b)n.attr("disabled","disabled").each(function(){
var a=$(this).attr("name");a&&o.push(a)});else{var p=$(a+" input[type=checkbox]:enabled:not(#multi_checkbox)");p.each(function(){var a=$(this).attr("name");
a&&o.push(a)}),i=1}o.length>0&&$.ajax({url:"/user/process_messages?ids="+o.join(" ")+"&status="+b+"&process_result="+c,async:!1,dataType:"json",success:function(a){
if("ok"==a.result);else{if("redirect"!=a.result)return alert("Ошибка при обращении к  БД"),!1;window.location=a.redirect}}});var q=$(a+" input[type=checkbox]:disabled:not(#multi_checkbox)");
j&&alert("disabled: "+q.length)}(i||m.length==q.length&&q.length==l)&&($(d+e).remove(),show_layer_number=e-1,show_layer_number<1?g?$(g).show():1==$('#new_messages_refresh_form input[name="force_refresh"]').attr("value")&&document.refresh_page.submit():($(d+show_layer_number).show(),
message_box_block_bg_stretch()))}),!0}function jq_toggle_checkbox(a,b){$(document).ready(function(){$(a).find(b).attr("checked")?$(a).find(b).removeAttr("checked"):$(a).find(b).attr("checked","checked");
var c=$(a).find(b).attr("checked")?"checked":!1;$(a+" input:enabled[type=checkbox]:not(#multi_checkbox)").each(function(){$(this).attr("checked",c)})});
}function message_box_block_bg_stretch(){var a=$(".message_box_block_bg:visible");if(!a.length)return void $(window).unbind("resize",message_box_block_bg_stretch);
a.css({width:$("body").width(),height:$("body").height()});var b=window.innerHeight-250;isNaN(b)&&(b=document.documentElement.clientHeight-250);var c=$(".message_box-item",a)[0],d=$(".message_box-item-container",a);
c&&c.scrollHeight<b&&(b=c.scrollHeight),d.css("max-height",b)}!function(a){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=a();else if("function"==typeof define&&define.amd)define([],a);else{
var b;b="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this,b.Raven=a()}}(function(){var a,b,c;return function d(a,b,c){
function e(g,h){if(!b[g]){if(!a[g]){var i="function"==typeof require&&require;if(!h&&i)return i(g,!0);if(f)return f(g,!0);var j=new Error("Cannot find module '"+g+"'");
throw j.code="MODULE_NOT_FOUND",j}var k=b[g]={exports:{}};a[g][0].call(k.exports,function(b){var c=a[g][1][b];return e(c?c:b)},k,k.exports,d,a,b,c)}return b[g].exports;
}for(var f="function"==typeof require&&require,g=0;g<c.length;g++)e(c[g]);return e}({1:[function(a,b,c){"use strict";function d(a){this.name="RavenConfigError",
this.message=a}d.prototype=new Error,d.prototype.constructor=d,b.exports=d},{}],2:[function(a,b,c){"use strict";var d=function(a,b,c){var d=a[b],e=a;if(b in a){
var f="warn"===b?"warning":b;a[b]=function(){var a=[].slice.call(arguments),b=""+a.join(" "),g={level:f,logger:"console",extra:{arguments:a}};c&&c(b,g),
d&&Function.prototype.apply.call(d,e,a)}}};b.exports={wrapMethod:d}},{}],3:[function(a,b,c){"use strict";function d(){return+new Date}function e(){this._hasJSON=!("object"!=typeof JSON||!JSON.stringify),
this._hasDocument="undefined"!=typeof document,this._lastCapturedException=null,this._lastEventId=null,this._globalServer=null,this._globalKey=null,this._globalProject=null,
this._globalContext={},this._globalOptions={logger:"javascript",ignoreErrors:[],ignoreUrls:[],whitelistUrls:[],includePaths:[],crossOrigin:"anonymous",
collectWindowErrors:!0,maxMessageLength:0,stackTraceLimit:50},this._ignoreOnError=0,this._isRavenInstalled=!1,this._originalErrorStackTraceLimit=Error.stackTraceLimit,
this._originalConsole=window.console||{},this._originalConsoleMethods={},this._plugins=[],this._startTime=d(),this._wrappedBuiltIns=[],this._breadcrumbs=[],
this._breadcrumbLimit=20,this._lastCapturedEvent=null,this._keypressTimeout,this._location=window.location,this._lastHref=this._location&&this._location.href;
for(var a in this._originalConsole)this._originalConsoleMethods[a]=this._originalConsole[a]}var f=a(6),g=a(1),h=a(5),i=h.isFunction,j=h.isUndefined,k=h.isError,l=h.isEmptyObject,m=h.hasKey,n=h.joinRegExp,o=h.each,p=h.objectMerge,q=h.truncate,r=h.urlencode,s=h.uuid4,t=h.htmlTreeAsString,u=h.parseUrl,v=h.isString,w=a(2).wrapMethod,x="source protocol user pass host port path".split(" "),y=/^(?:(\w+):)?\/\/(?:(\w+)(:\w+)?@)?([\w\.-]+)(?::(\d+))?(\/.*)/;
e.prototype={VERSION:"3.0.4",debug:!1,TraceKit:f,config:function(a,b){var c=this;if(this._globalServer)return this._logDebug("error","Error: Raven has already been configured"),
this;if(!a)return this;b&&o(b,function(a,b){"tags"===a||"extra"===a?c._globalContext[a]=b:c._globalOptions[a]=b});var d=this._parseDSN(a),e=d.path.lastIndexOf("/"),g=d.path.substr(1,e);
return this._dsn=a,this._globalOptions.ignoreErrors.push(/^Script error\.?$/),this._globalOptions.ignoreErrors.push(/^Javascript error: Script error\.? on line 0$/),
this._globalOptions.ignoreErrors=n(this._globalOptions.ignoreErrors),this._globalOptions.ignoreUrls=this._globalOptions.ignoreUrls.length?n(this._globalOptions.ignoreUrls):!1,
this._globalOptions.whitelistUrls=this._globalOptions.whitelistUrls.length?n(this._globalOptions.whitelistUrls):!1,this._globalOptions.includePaths=n(this._globalOptions.includePaths),
this._globalKey=d.user,this._globalSecret=d.pass&&d.pass.substr(1),this._globalProject=d.path.substr(e+1),this._globalServer=this._getGlobalServer(d),this._globalEndpoint=this._globalServer+"/"+g+"api/"+this._globalProject+"/store/",
f.collectWindowErrors=!!this._globalOptions.collectWindowErrors,this},install:function(){var a=this;return this.isSetup()&&!this._isRavenInstalled&&(f.report.subscribe(function(){
a._handleOnErrorStackInfo.apply(a,arguments)}),this._wrapBuiltIns(),this._drainPlugins(),this._isRavenInstalled=!0),Error.stackTraceLimit=this._globalOptions.stackTraceLimit,
this},context:function(a,b,c){return i(a)&&(c=b||[],b=a,a=void 0),this.wrap(a,b).apply(this,c)},wrap:function(a,b,c){function d(){var d=[],f=arguments.length,g=!a||a&&a.deep!==!1;
for(c&&i(c)&&c.apply(this,arguments);f--;)d[f]=g?e.wrap(a,arguments[f]):arguments[f];try{return b.apply(this,d)}catch(h){throw e._ignoreNextOnError(),e.captureException(h,a),
h}}var e=this;if(j(b)&&!i(a))return a;if(i(a)&&(b=a,a=void 0),!i(b))return b;try{if(b.__raven__)return b}catch(f){return b}if(b.__raven_wrapper__)return b.__raven_wrapper__;
for(var g in b)m(b,g)&&(d[g]=b[g]);return d.prototype=b.prototype,b.__raven_wrapper__=d,d.__raven__=!0,d.__inner__=b,d},uninstall:function(){return f.report.uninstall(),
this._restoreBuiltIns(),Error.stackTraceLimit=this._originalErrorStackTraceLimit,this._isRavenInstalled=!1,this},captureException:function(a,b){if(!k(a))return this.captureMessage(a,b);
this._lastCapturedException=a;try{var c=f.computeStackTrace(a);this._handleStackInfo(c,b)}catch(d){if(a!==d)throw d}return this},captureMessage:function(a,b){
return this._globalOptions.ignoreErrors.test&&this._globalOptions.ignoreErrors.test(a)?void 0:(this._send(p({message:a+""},b)),this)},captureBreadcrumb:function(a){
var b=p({timestamp:d()/1e3},a);this._breadcrumbs.push(b),this._breadcrumbs.length>this._breadcrumbLimit&&this._breadcrumbs.shift()},addPlugin:function(a){
var b=Array.prototype.slice.call(arguments,1);return this._plugins.push([a,b]),this._isRavenInstalled&&this._drainPlugins(),this},setUserContext:function(a){
return this._globalContext.user=a,this},setExtraContext:function(a){return this._mergeContext("extra",a),this},setTagsContext:function(a){return this._mergeContext("tags",a),
this},clearContext:function(){return this._globalContext={},this},getContext:function(){return JSON.parse(JSON.stringify(this._globalContext))},setRelease:function(a){
return this._globalOptions.release=a,this},setDataCallback:function(a){return this._globalOptions.dataCallback=a,this},setShouldSendCallback:function(a){
return this._globalOptions.shouldSendCallback=a,this},setTransport:function(a){return this._globalOptions.transport=a,this},lastException:function(){return this._lastCapturedException;
},lastEventId:function(){return this._lastEventId},isSetup:function(){return this._hasJSON?this._globalServer?!0:(this.ravenNotConfiguredError||(this.ravenNotConfiguredError=!0,
this._logDebug("error","Error: Raven has not been configured.")),!1):!1},afterLoad:function(){var a=window.RavenConfig;a&&this.config(a.dsn,a.config).install();
},showReportDialog:function(a){if(window.document){a=a||{};var b=a.eventId||this.lastEventId();if(!b)throw new g("Missing eventId");var c=a.dsn||this._dsn;
if(!c)throw new g("Missing DSN");var d=encodeURIComponent,e="";e+="?eventId="+d(b),e+="&dsn="+d(c);var f=a.user||this._globalContext.user;f&&(f.name&&(e+="&name="+d(f.name)),
f.email&&(e+="&email="+d(f.email)));var h=this._getGlobalServer(this._parseDSN(c)),i=document.createElement("script");i.async=!0,i.src=h+"/api/embed/error-page/"+e,
(document.head||document.body).appendChild(i)}},_ignoreNextOnError:function(){var a=this;this._ignoreOnError+=1,setTimeout(function(){a._ignoreOnError-=1;
})},_triggerEvent:function(a,b){var c,d;if(this._hasDocument){b=b||{},a="raven"+a.substr(0,1).toUpperCase()+a.substr(1),document.createEvent?(c=document.createEvent("HTMLEvents"),
c.initEvent(a,!0,!0)):(c=document.createEventObject(),c.eventType=a);for(d in b)m(b,d)&&(c[d]=b[d]);if(document.createEvent)document.dispatchEvent(c);else try{
document.fireEvent("on"+c.eventType.toLowerCase(),c)}catch(e){}}},_breadcrumbEventHandler:function(a){var b=this;return function(c){if(b._keypressTimeout=null,
b._lastCapturedEvent!==c){b._lastCapturedEvent=c;var d=c.target,e;try{e=t(d)}catch(f){e="<unknown>"}b.captureBreadcrumb({category:"ui."+a,message:e})}};
},_keypressEventHandler:function(){var a=this,b=1e3;return function(c){var d=c.target,e=d&&d.tagName;if(e&&("INPUT"===e||"TEXTAREA"===e)){var f=a._keypressTimeout;
f||a._breadcrumbEventHandler("input")(c),clearTimeout(f),a._keypressTimeout=setTimeout(function(){a._keypressTimeout=null},b)}}},_captureUrlChange:function(a,b){
var c=u(this._location.href),d=u(b),e=u(a);this._lastHref=b,c.protocol===d.protocol&&c.host===d.host&&(b=d.relative),c.protocol===e.protocol&&c.host===e.host&&(a=e.relative),
this.captureBreadcrumb({category:"navigation",data:{to:b,from:a}})},_wrapBuiltIns:function(){function a(a,b,c,d){var f=a[b];a[b]=c(f),d||e._wrappedBuiltIns.push([a,b,f]);
}function b(a){return function(b,c){for(var d=new Array(arguments.length),f=0;f<d.length;++f)d[f]=arguments[f];var g=d[0];return i(g)&&(d[0]=e.wrap(g)),
a.apply?a.apply(this,d):a(d[0],d[1])}}function c(b){var c=window[b]&&window[b].prototype;c&&c.hasOwnProperty&&c.hasOwnProperty("addEventListener")&&(a(c,"addEventListener",function(a){
return function(c,d,f,g){try{d&&d.handleEvent&&(d.handleEvent=e.wrap(d.handleEvent))}catch(h){}var i;return("EventTarget"===b||"Node"===b)&&("click"===c?i=e._breadcrumbEventHandler(c):"keypress"===c&&(i=e._keypressEventHandler())),
a.call(this,c,e.wrap(d,void 0,i),f,g)}}),a(c,"removeEventListener",function(a){return function(b,c,d,e){return c=c&&(c.__raven_wrapper__?c.__raven_wrapper__:c),
a.call(this,b,c,d,e)}}))}function d(b,c){b in c&&i(c[b])&&a(c,b,function(a){return e.wrap(a)},!0)}var e=this;a(window,"setTimeout",b),a(window,"setInterval",b),
window.requestAnimationFrame&&a(window,"requestAnimationFrame",function(a){return function(b){return a(e.wrap(b))}}),this._hasDocument&&(document.addEventListener?(document.addEventListener("click",e._breadcrumbEventHandler("click")),
document.addEventListener("keypress",e._keypressEventHandler())):(document.attachEvent("onclick",e._breadcrumbEventHandler("click")),document.attachEvent("onkeypress",e._keypressEventHandler())));
for(var f=["EventTarget","Window","Node","ApplicationCache","AudioTrackList","ChannelMergerNode","CryptoOperation","EventSource","FileReader","HTMLUnknownElement","IDBDatabase","IDBRequest","IDBTransaction","KeyOperation","MediaController","MessagePort","ModalWindow","Notification","SVGElementInstance","Screen","TextTrack","TextTrackCue","TextTrackList","WebSocket","WebSocketWorker","Worker","XMLHttpRequest","XMLHttpRequestEventTarget","XMLHttpRequestUpload"],g=0;g<f.length;g++)c(f[g]);
if("XMLHttpRequest"in window){var h=XMLHttpRequest.prototype;a(h,"open",function(a){return function(b,c){return v(c)&&-1===c.indexOf(e._globalKey)&&(this.__raven_xhr={
method:b,url:c,status_code:null}),a.apply(this,arguments)}}),a(h,"send",function(b){return function(c){function f(){if(g.__raven_xhr&&(1===g.readyState||4===g.readyState)){
try{g.__raven_xhr.status_code=g.status}catch(a){}e.captureBreadcrumb({type:"http",category:"xhr",data:g.__raven_xhr})}}for(var g=this,h=["onload","onerror","onprogress"],j=0;j<h.length;j++)d(h[j],g);
return"onreadystatechange"in g&&i(g.onreadystatechange)?a(g,"onreadystatechange",function(a){return e.wrap(a,void 0,f)},!0):g.onreadystatechange=f,b.apply(this,arguments);
}})}if("history"in window&&history.pushState){var j=window.onpopstate;window.onpopstate=function(){var a=e._location.href;return e._captureUrlChange(e._lastHref,a),
j?j.apply(this,arguments):void 0},a(history,"pushState",function(a){return function(){var b=arguments.length>2?arguments[2]:void 0;return b&&e._captureUrlChange(e._lastHref,b+""),
a.apply(this,arguments)}})}var k=function(a,b){e.captureBreadcrumb({message:a,level:b.level,category:"console"})};"console"in window&&console.log&&o(["debug","info","warn","error","log"],function(a,b){
w(console,b,k)});var l=window.jQuery||window.$;l&&l.fn&&l.fn.ready&&a(l.fn,"ready",function(a){return function(b){return a.call(this,e.wrap(b))}})},_restoreBuiltIns:function(){
for(var a;this._wrappedBuiltIns.length;){a=this._wrappedBuiltIns.shift();var b=a[0],c=a[1],d=a[2];b[c]=d}},_drainPlugins:function(){var a=this;o(this._plugins,function(b,c){
var d=c[0],e=c[1];d.apply(a,[a].concat(e))})},_parseDSN:function(a){var b=y.exec(a),c={},d=7;try{for(;d--;)c[x[d]]=b[d]||""}catch(e){throw new g("Invalid DSN: "+a);
}if(c.pass&&!this._globalOptions.allowSecretKey)throw new g("Do not specify your secret key in the DSN. See: http://bit.ly/raven-secret-key");return c},
_getGlobalServer:function(a){var b="//"+a.host+(a.port?":"+a.port:"");return a.protocol&&(b=a.protocol+":"+b),b},_handleOnErrorStackInfo:function(){this._ignoreOnError||this._handleStackInfo.apply(this,arguments);
},_handleStackInfo:function(a,b){var c=this,d=[];a.stack&&a.stack.length&&o(a.stack,function(a,b){var e=c._normalizeFrame(b);e&&d.push(e)}),this._triggerEvent("handle",{
stackInfo:a,options:b}),this._processException(a.name,a.message,a.url,a.lineno,d.slice(0,this._globalOptions.stackTraceLimit),b)},_normalizeFrame:function(a){
if(a.url){var b={filename:a.url,lineno:a.line,colno:a.column,"function":a.func||"?"};return b.in_app=!(this._globalOptions.includePaths.test&&!this._globalOptions.includePaths.test(b.filename)||/(Raven|TraceKit)\./.test(b["function"])||/raven\.(min\.)?js$/.test(b.filename)),
b}},_processException:function(a,b,c,d,e,f){var g,h;if((!this._globalOptions.ignoreErrors.test||!this._globalOptions.ignoreErrors.test(b))&&(b+="",b=q(b,this._globalOptions.maxMessageLength),
h=(a?a+": ":"")+b,h=q(h,this._globalOptions.maxMessageLength),e&&e.length?(c=e[0].filename||c,e.reverse(),g={frames:e}):c&&(g={frames:[{filename:c,lineno:d,
in_app:!0}]}),(!this._globalOptions.ignoreUrls.test||!this._globalOptions.ignoreUrls.test(c))&&(!this._globalOptions.whitelistUrls.test||this._globalOptions.whitelistUrls.test(c)))){
var i=p({exception:{values:[{type:a,value:b,stacktrace:g}]},culprit:c,message:h},f);this._send(i)}},_trimPacket:function(a){var b=this._globalOptions.maxMessageLength;
if(a.message=q(a.message,b),a.exception){var c=a.exception.values[0];c.value=q(c.value,b)}return a},_getHttpData:function(){if(this._hasDocument&&document.location&&document.location.href){
var a={headers:{"User-Agent":navigator.userAgent}};return a.url=document.location.href,document.referrer&&(a.headers.Referer=document.referrer),a}},_send:function(a){
var b=this,c=this._globalOptions,e={project:this._globalProject,logger:c.logger,platform:"javascript"},f=this._getHttpData();if(f&&(e.request=f),a=p(e,a),
a.tags=p(p({},this._globalContext.tags),a.tags),a.extra=p(p({},this._globalContext.extra),a.extra),a.extra["session:duration"]=d()-this._startTime,this._breadcrumbs&&this._breadcrumbs.length>0&&(a.breadcrumbs={
values:[].slice.call(this._breadcrumbs,0)}),l(a.tags)&&delete a.tags,this._globalContext.user&&(a.user=this._globalContext.user),c.release&&(a.release=c.release),
c.serverName&&(a.server_name=c.serverName),i(c.dataCallback)&&(a=c.dataCallback(a)||a),a&&!l(a)&&(!i(c.shouldSendCallback)||c.shouldSendCallback(a))&&(this._lastEventId=a.event_id||(a.event_id=s()),
a=this._trimPacket(a),this._logDebug("debug","Raven about to send:",a),this.isSetup())){var g={sentry_version:"7",sentry_client:"raven-js/"+this.VERSION,
sentry_key:this._globalKey};this._globalSecret&&(g.sentry_secret=this._globalSecret),this.captureBreadcrumb({category:"sentry",message:a.message,event_id:a.event_id
});var h=this._globalEndpoint;(c.transport||this._makeRequest).call(this,{url:h,auth:g,data:a,options:c,onSuccess:function j(){b._triggerEvent("success",{
data:a,src:h})},onError:function k(){b._triggerEvent("failure",{data:a,src:h})}})}},_makeRequest:function(a){function b(){200===c.status?a.onSuccess&&a.onSuccess():a.onError&&a.onError();
}var c=new XMLHttpRequest,d="withCredentials"in c||"undefined"!=typeof XDomainRequest;if(d){var e=a.url;"withCredentials"in c?c.onreadystatechange=function(){
4===c.readyState&&b()}:(c=new XDomainRequest,e=e.replace(/^https?:/,""),c.onload=b),c.open("POST",e+"?"+r(a.auth)),c.send(JSON.stringify(a.data))}},_newImage:function(){
return document.createElement("img")},_logDebug:function(a){this._originalConsoleMethods[a]&&this.debug&&Function.prototype.apply.call(this._originalConsoleMethods[a],this._originalConsole,[].slice.call(arguments,1));
},_mergeContext:function(a,b){j(b)?delete this._globalContext[a]:this._globalContext[a]=p(this._globalContext[a]||{},b)}},e.prototype.setUser=e.prototype.setUserContext,
e.prototype.setReleaseContext=e.prototype.setRelease,b.exports=e},{1:1,2:2,5:5,6:6}],4:[function(a,b,c){"use strict";var d=a(3),e=window.Raven,f=new d;f.noConflict=function(){
return window.Raven=e,f},f.afterLoad(),b.exports=f},{3:3}],5:[function(a,b,c){"use strict";function d(a){return void 0===a}function e(a){return"function"==typeof a;
}function f(a){return"[object String]"===t.toString.call(a)}function g(a){return"object"==typeof a&&null!==a}function h(a){for(var b in a)return!1;return!0;
}function i(a){var b=t.toString.call(a);return g(a)&&"[object Error]"===b||"[object Exception]"===b||a instanceof Error}function j(a,b){var c,e;if(d(a.length))for(c in a)m(a,c)&&b.call(null,c,a[c]);else if(e=a.length)for(c=0;e>c;c++)b.call(null,c,a[c]);
}function k(a,b){return b?(j(b,function(b,c){a[b]=c}),a):a}function l(a,b){return!b||a.length<=b?a:a.substr(0,b)+"…"}function m(a,b){return t.hasOwnProperty.call(a,b);
}function n(a){for(var b=[],c=0,d=a.length,e;d>c;c++)e=a[c],f(e)?b.push(e.replace(/([.*+?^=!:${}()|\[\]\/\\])/g,"\\$1")):e&&e.source&&b.push(e.source);return new RegExp(b.join("|"),"i");
}function o(a){var b=[];return j(a,function(a,c){b.push(encodeURIComponent(a)+"="+encodeURIComponent(c))}),b.join("&")}function p(a){var b=a.match(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
if(!b)return{};var c=b[6]||"",d=b[8]||"";return{protocol:b[2],host:b[4],path:b[5],relative:b[5]+c+d}}function q(){var a=window.crypto||window.msCrypto;if(!d(a)&&a.getRandomValues){
var b=new Uint16Array(8);a.getRandomValues(b),b[3]=4095&b[3]|16384,b[4]=16383&b[4]|32768;var c=function(a){for(var b=a.toString(16);b.length<4;)b="0"+b;
return b};return c(b[0])+c(b[1])+c(b[2])+c(b[3])+c(b[4])+c(b[5])+c(b[6])+c(b[7])}return"xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g,function(a){var b=16*Math.random()|0,c="x"===a?b:3&b|8;
return c.toString(16)})}function r(a){for(var b=5,c=80,d=[],e=0,f=0,g=" > ",h=g.length,i;a&&e++<b&&(i=s(a),!("html"===i||e>1&&f+d.length*h+i.length>=c));)d.push(i),
f+=i.length,a=a.parentNode;return d.reverse().join(g)}function s(a){var b=[],c,d,e,g,h;if(!a||!a.tagName)return"";if(b.push(a.tagName.toLowerCase()),a.id&&b.push("#"+a.id),
c=a.className,c&&f(c))for(d=c.split(" "),h=0;h<d.length;h++)b.push("."+d[h]);var i=["type","name","title","alt"];for(h=0;h<i.length;h++)e=i[h],g=a.getAttribute(e),
g&&b.push("["+e+'="'+g+'"]');return b.join("")}var t=Object.prototype;b.exports={isUndefined:d,isFunction:e,isString:f,isObject:g,isEmptyObject:h,isError:i,
each:j,objectMerge:k,truncate:l,hasKey:m,joinRegExp:n,urlencode:o,uuid4:q,htmlTreeAsString:r,htmlElementAsString:s,parseUrl:p}},{}],6:[function(a,b,c){
"use strict";function d(){return"undefined"==typeof document?"":document.location.href}var e=a(5),f=e.hasKey,g=e.isString,h=e.isUndefined,i={collectWindowErrors:!0,
debug:!1},j=[].slice,k="?",l=/^(?:Uncaught (?:exception: )?)?((?:Eval|Internal|Range|Reference|Syntax|Type|URI)Error): ?(.*)$/;i.report=function m(){function a(a){
m(),q.push(a)}function b(a){for(var b=q.length-1;b>=0;--b)q[b]===a&&q.splice(b,1)}function c(){n(),q=[]}function e(a,b){var c=null;if(!b||i.collectWindowErrors){
for(var d in q)if(f(q,d))try{q[d].apply(null,[a].concat(j.call(arguments,2)))}catch(e){c=e}if(c)throw c}}function h(a,b,c,f,h){var j=null;if(t)i.computeStackTrace.augmentStackTraceWithInitialElement(t,b,c,a),
o();else if(h)j=i.computeStackTrace(h),e(j,!0);else{var m={url:b,line:c,column:f},n=void 0,p=a,q;if(g(a)){var q=a.match(l);q&&(n=q[1],p=q[2])}m.func=k,
j={name:n,message:p,url:d(),stack:[m]},e(j,!0)}return u?u.apply(this,arguments):!1}function m(){v||(u=window.onerror,window.onerror=h,v=!0)}function n(){
v&&(window.onerror=u,v=!1,u=void 0)}function o(){var a=t,b=r;r=null,t=null,s=null,e.apply(null,[a,!1].concat(b))}function p(a,b){var c=j.call(arguments,1);
if(t){if(s===a)return;o()}var d=i.computeStackTrace(a);if(t=d,s=a,r=c,window.setTimeout(function(){s===a&&o()},d.incomplete?2e3:0),b!==!1)throw a}var q=[],r=null,s=null,t=null,u,v;
return p.subscribe=a,p.unsubscribe=b,p.uninstall=c,p}(),i.computeStackTrace=function n(){function a(a){return a.replace(/[\-\[\]{}()*+?.,\\\^$|#]/g,"\\$&");
}function b(b){return a(b).replace("<","(?:<|&lt;)").replace(">","(?:>|&gt;)").replace("&","(?:&|&amp;)").replace('"','(?:"|&quot;)').replace(/\s+/g,"\\s+");
}function c(a){if(!h(a.stack)&&a.stack){for(var b=/^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|<anonymous>).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,c=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|\[native).*?)(?::(\d+))?(?::(\d+))?\s*$/i,e=/^\s*at (?:((?:\[object object\])?.+) )?\(?((?:ms-appx|https?|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i,f=a.stack.split("\n"),g=[],i,j,l=/^(.*) is undefined$/.exec(a.message),m=0,n=f.length;n>m;++m){
if(i=b.exec(f[m])){var o=i[2]&&-1!==i[2].indexOf("native");j={url:o?null:i[2],func:i[1]||k,args:o?[i[2]]:[],line:i[3]?+i[3]:null,column:i[4]?+i[4]:null
}}else if(i=e.exec(f[m]))j={url:i[2],func:i[1]||k,args:[],line:+i[3],column:i[4]?+i[4]:null};else{if(!(i=c.exec(f[m])))continue;j={url:i[3],func:i[1]||k,
args:i[2]?i[2].split(","):[],line:i[4]?+i[4]:null,column:i[5]?+i[5]:null}}!j.func&&j.line&&(j.func=k),g.push(j)}return g.length?(g[0].column||h(a.columnNumber)||(g[0].column=a.columnNumber+1),
{name:a.name,message:a.message,url:d(),stack:g}):null}}function e(a){var b=a.stacktrace;if(!h(a.stacktrace)&&a.stacktrace){for(var c=/ line (\d+).*script (?:in )?(\S+)(?:: in function (\S+))?$/i,e=/ line (\d+), column (\d+)\s*(?:in (?:<anonymous function: ([^>]+)>|([^\)]+))\((.*)\))? in (.*):\s*$/i,f=b.split("\n"),g=[],i,j=0;j<f.length;j+=2){
var l=null;(i=c.exec(f[j]))?l={url:i[2],line:+i[1],column:null,func:i[3],args:[]}:(i=e.exec(f[j]))&&(l={url:i[6],line:+i[1],column:+i[2],func:i[3]||i[4],
args:i[5]?i[5].split(","):[]}),l&&(!l.func&&l.line&&(l.func=k),g.push(l))}return g.length?{name:a.name,message:a.message,url:d(),stack:g}:null}}function f(a){
var b=a.message.split("\n");if(b.length<4)return null;for(var c=/^\s*Line (\d+) of linked script ((?:file|https?|blob)\S+)(?:: in function (\S+))?\s*$/i,e=/^\s*Line (\d+) of inline#(\d+) script in ((?:file|https?|blob)\S+)(?:: in function (\S+))?\s*$/i,f=/^\s*Line (\d+) of function script\s*$/i,g=[],h=document.getElementsByTagName("script"),i,j=2;j<b.length;j+=2){
var l=null;if(i=c.exec(b[j]))l={url:i[2],func:i[3],args:[],line:+i[1],column:null};else if(i=e.exec(b[j])){l={url:i[3],func:i[4],args:[],line:+i[1],column:null
};var m=+i[1]}else if(i=f.exec(b[j])){var n=window.location.href.replace(/#.*$/,"");l={url:n,func:"",args:[],line:i[1],column:null}}l&&(l.func||(l.func=k),
g.push(l))}return g.length?{name:a.name,message:b[0],url:d(),stack:g}:null}function g(a,b,c,d){var e={url:b,line:c};if(e.url&&e.line){if(a.incomplete=!1,
e.func||(e.func=k),a.stack.length>0&&a.stack[0].url===e.url){if(a.stack[0].line===e.line)return!1;if(!a.stack[0].line&&a.stack[0].func===e.func)return a.stack[0].line=e.line,
!1}return a.stack.unshift(e),a.partial=!0,!0}return a.incomplete=!0,!1}function j(a,b){for(var c=/function\s+([_$a-zA-Z\xA0-\uFFFF][_$a-zA-Z0-9\xA0-\uFFFF]*)?\s*\(/i,e=[],f={},h=!1,m,n,o,p=j.caller;p&&!h;p=p.caller)if(p!==l&&p!==i.report){
if(n={url:null,func:k,line:null,column:null},p.name?n.func=p.name:(m=c.exec(p.toString()))&&(n.func=m[1]),"undefined"==typeof n.func)try{n.func=m.input.substring(0,m.input.indexOf("{"));
}catch(q){}f[""+p]?h=!0:f[""+p]=!0,e.push(n)}b&&e.splice(0,b);var r={name:a.name,message:a.message,url:d(),stack:e};return g(r,a.sourceURL||a.fileName,a.line||a.lineNumber,a.message||a.description),
r}function l(a,b){var g=null;b=null==b?0:+b;try{if(g=e(a))return g}catch(h){if(i.debug)throw h}try{if(g=c(a))return g}catch(h){if(i.debug)throw h}try{if(g=f(a))return g;
}catch(h){if(i.debug)throw h}try{if(g=j(a,b+1))return g}catch(h){if(i.debug)throw h}return{name:a.name,message:a.message,url:d()}}return l.augmentStackTraceWithInitialElement=g,
l.computeStackTraceFromStackProp=c,l}(),b.exports=i},{5:5}]},{},[4])(4)}),function(){!function(window){"use strict";var a;if(REGRU.is_production)return Raven.config("https://f7b3bad68adb453f88816efee117e3a2@sentry.reg.ru/3",{
whitelistUrls:[/^https:\/\/(www|hosting)\.reg\.(ru|com|ua)/],logger:"frontend",fetchContext:!0,ignoreErrors:["Attempting to use a disconnected port object","Uncaught Error: Attempting to use a disconnected port object","TypeError: chromeAPI.timers is undefined","chromeAPI.timers is undefined",/__gCrWeb\..*/,"top.GLOBALS","originalCreateNotification","canvas.contentDocument","MyApp_RemoveAllHighlights","http://tt.epicplay.com","Can't find variable: ZiteReader","jigsaw is not defined","ComboSearch is not defined","http://loading.retry.widdit.com/","atomicFindClose","fb_xd_fragment","bmi_SafeAddOnload","EBCallBackMessageReceived","conduitPage"],
ignoreUrls:[/webchat\.reg\.ru/,/mc\.yandex\.ru/,/(miscellaneous|extension)_bindings/,/chrome:/,/file:/,/resource:/,/messaging/,/ping\/index\.php/,/ga\.js/,/google-analytics\.com/,/googleadservices\.com/,/livereload\.js/,/watch\.js/,/metrika\/watch/,/watch/,/graph\.facebook\.com/i,/connect\.facebook\.net\/en_US\/all\.js/i,/eatdifferent\.com\.woopra-ns\.com/i,/static\.woopra\.com\/js\/woopra\.js/i,/extensions\//i,/^chrome:\/\//i,/127\.0\.0\.1:4001\/isrunning/i,/webappstoolbarba\.texthelp\.com\//i,/metrics\.itunes\.apple\.com\.edgesuite\.net\//i]
}).setUser({id:REGRU.user||"guest",group:REGRU.visitor_group}).setExtraContext({scripts:window.sentryDebug,server:"function"==typeof document.querySelector&&null!=(a=document.querySelector("meta[name=REGRU_FRONTEND]"))?a.getAttribute("content"):void 0
}).install()}(window)}.call(this),function(){window.Site=window.Site||{},Site.namespace=function(a,b){for(var c=a.split("."),d=c.length-1,e=window,f=0;d>=f;f++)e[c[f]]||f!=d?e[c[f]]||(e[c[f]]={}):e[c[f]]=b||{},
e=e[c[f]]}}(),function(){"use strict";var a=["log","debug","info","warn","error","assert","clear","dir","dirxml","trace","group","groupCollapsed","groupEnd","time","timeEnd","timeStamp","profile","profileEnd","count","exception","table"];
"undefined"==typeof window.console&&(window.console={});for(var b=0;b<a.length;b++)"undefined"==typeof window.console[a[b]]&&(window.console[a[b]]=function(){});
}(),function(){var a=this,b=a._,c={},d=Array.prototype,e=Object.prototype,f=Function.prototype,g=d.push,h=d.slice,i=d.concat,j=e.toString,k=e.hasOwnProperty,l=d.forEach,m=d.map,n=d.reduce,o=d.reduceRight,p=d.filter,q=d.every,r=d.some,s=d.indexOf,t=d.lastIndexOf,u=Array.isArray,v=Object.keys,w=f.bind,x=function(a){
return a instanceof x?a:this instanceof x?void(this._wrapped=a):new x(a)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=x),
exports._=x):a._=x,x.VERSION="1.6.0";var y=x.each=x.forEach=function(a,b,d){if(null==a)return a;if(l&&a.forEach===l)a.forEach(b,d);else if(a.length===+a.length){
for(var e=0,f=a.length;f>e;e++)if(b.call(d,a[e],e,a)===c)return}else for(var g=x.keys(a),e=0,f=g.length;f>e;e++)if(b.call(d,a[g[e]],g[e],a)===c)return;return a;
};x.map=x.collect=function(a,b,c){var d=[];return null==a?d:m&&a.map===m?a.map(b,c):(y(a,function(a,e,f){d.push(b.call(c,a,e,f))}),d)};var z="Reduce of empty array with no initial value";
x.reduce=x.foldl=x.inject=function(a,b,c,d){var e=arguments.length>2;if(null==a&&(a=[]),n&&a.reduce===n)return d&&(b=x.bind(b,d)),e?a.reduce(b,c):a.reduce(b);
if(y(a,function(a,f,g){e?c=b.call(d,c,a,f,g):(c=a,e=!0)}),!e)throw new TypeError(z);return c},x.reduceRight=x.foldr=function(a,b,c,d){var e=arguments.length>2;
if(null==a&&(a=[]),o&&a.reduceRight===o)return d&&(b=x.bind(b,d)),e?a.reduceRight(b,c):a.reduceRight(b);var f=a.length;if(f!==+f){var g=x.keys(a);f=g.length;
}if(y(a,function(h,i,j){i=g?g[--f]:--f,e?c=b.call(d,c,a[i],i,j):(c=a[i],e=!0)}),!e)throw new TypeError(z);return c},x.find=x.detect=function(a,b,c){var d;
return A(a,function(a,e,f){return b.call(c,a,e,f)?(d=a,!0):void 0}),d},x.filter=x.select=function(a,b,c){var d=[];return null==a?d:p&&a.filter===p?a.filter(b,c):(y(a,function(a,e,f){
b.call(c,a,e,f)&&d.push(a)}),d)},x.reject=function(a,b,c){return x.filter(a,function(a,d,e){return!b.call(c,a,d,e)},c)},x.every=x.all=function(a,b,d){b||(b=x.identity);
var e=!0;return null==a?e:q&&a.every===q?a.every(b,d):(y(a,function(a,f,g){return(e=e&&b.call(d,a,f,g))?void 0:c}),!!e)};var A=x.some=x.any=function(a,b,d){
b||(b=x.identity);var e=!1;return null==a?e:r&&a.some===r?a.some(b,d):(y(a,function(a,f,g){return e||(e=b.call(d,a,f,g))?c:void 0}),!!e)};x.contains=x.include=function(a,b){
return null==a?!1:s&&a.indexOf===s?-1!=a.indexOf(b):A(a,function(a){return a===b})},x.invoke=function(a,b){var c=h.call(arguments,2),d=x.isFunction(b);return x.map(a,function(a){
return(d?b:a[b]).apply(a,c)})},x.pluck=function(a,b){return x.map(a,x.property(b))},x.where=function(a,b){return x.filter(a,x.matches(b))},x.findWhere=function(a,b){
return x.find(a,x.matches(b))},x.max=function(a,b,c){if(!b&&x.isArray(a)&&a[0]===+a[0]&&a.length<65535)return Math.max.apply(Math,a);var d=-(1/0),e=-(1/0);
return y(a,function(a,f,g){var h=b?b.call(c,a,f,g):a;h>e&&(d=a,e=h)}),d},x.min=function(a,b,c){if(!b&&x.isArray(a)&&a[0]===+a[0]&&a.length<65535)return Math.min.apply(Math,a);
var d=1/0,e=1/0;return y(a,function(a,f,g){var h=b?b.call(c,a,f,g):a;e>h&&(d=a,e=h)}),d},x.shuffle=function(a){var b,c=0,d=[];return y(a,function(a){b=x.random(c++),
d[c-1]=d[b],d[b]=a}),d},x.sample=function(a,b,c){return null==b||c?(a.length!==+a.length&&(a=x.values(a)),a[x.random(a.length-1)]):x.shuffle(a).slice(0,Math.max(0,b));
};var B=function(a){return null==a?x.identity:x.isFunction(a)?a:x.property(a)};x.sortBy=function(a,b,c){return b=B(b),x.pluck(x.map(a,function(a,d,e){return{
value:a,index:d,criteria:b.call(c,a,d,e)}}).sort(function(a,b){var c=a.criteria,d=b.criteria;if(c!==d){if(c>d||void 0===c)return 1;if(d>c||void 0===d)return-1;
}return a.index-b.index}),"value")};var C=function(a){return function(b,c,d){var e={};return c=B(c),y(b,function(f,g){var h=c.call(d,f,g,b);a(e,h,f)}),
e}};x.groupBy=C(function(a,b,c){x.has(a,b)?a[b].push(c):a[b]=[c]}),x.indexBy=C(function(a,b,c){a[b]=c}),x.countBy=C(function(a,b){x.has(a,b)?a[b]++:a[b]=1;
}),x.sortedIndex=function(a,b,c,d){c=B(c);for(var e=c.call(d,b),f=0,g=a.length;g>f;){var h=f+g>>>1;c.call(d,a[h])<e?f=h+1:g=h}return f},x.toArray=function(a){
return a?x.isArray(a)?h.call(a):a.length===+a.length?x.map(a,x.identity):x.values(a):[]},x.size=function(a){return null==a?0:a.length===+a.length?a.length:x.keys(a).length;
},x.first=x.head=x.take=function(a,b,c){return null!=a?null==b||c?a[0]:0>b?[]:h.call(a,0,b):void 0},x.initial=function(a,b,c){return h.call(a,0,a.length-(null==b||c?1:b));
},x.last=function(a,b,c){return null!=a?null==b||c?a[a.length-1]:h.call(a,Math.max(a.length-b,0)):void 0},x.rest=x.tail=x.drop=function(a,b,c){return h.call(a,null==b||c?1:b);
},x.compact=function(a){return x.filter(a,x.identity)};var D=function(a,b,c){return b&&x.every(a,x.isArray)?i.apply(c,a):(y(a,function(a){x.isArray(a)||x.isArguments(a)?b?g.apply(c,a):D(a,b,c):c.push(a);
}),c)};x.flatten=function(a,b){return D(a,b,[])},x.without=function(a){return x.difference(a,h.call(arguments,1))},x.partition=function(a,b){var c=[],d=[];
return y(a,function(a){(b(a)?c:d).push(a)}),[c,d]},x.uniq=x.unique=function(a,b,c,d){x.isFunction(b)&&(d=c,c=b,b=!1);var e=c?x.map(a,c,d):a,f=[],g=[];return y(e,function(c,d){
(b?d&&g[g.length-1]===c:x.contains(g,c))||(g.push(c),f.push(a[d]))}),f},x.union=function(){return x.uniq(x.flatten(arguments,!0))},x.intersection=function(a){
var b=h.call(arguments,1);return x.filter(x.uniq(a),function(a){return x.every(b,function(b){return x.contains(b,a)})})},x.difference=function(a){var b=i.apply(d,h.call(arguments,1));
return x.filter(a,function(a){return!x.contains(b,a)})},x.zip=function(){for(var a=x.max(x.pluck(arguments,"length").concat(0)),b=new Array(a),c=0;a>c;c++)b[c]=x.pluck(arguments,""+c);
return b},x.object=function(a,b){if(null==a)return{};for(var c={},d=0,e=a.length;e>d;d++)b?c[a[d]]=b[d]:c[a[d][0]]=a[d][1];return c},x.indexOf=function(a,b,c){
if(null==a)return-1;var d=0,e=a.length;if(c){if("number"!=typeof c)return d=x.sortedIndex(a,b),a[d]===b?d:-1;d=0>c?Math.max(0,e+c):c}if(s&&a.indexOf===s)return a.indexOf(b,c);
for(;e>d;d++)if(a[d]===b)return d;return-1},x.lastIndexOf=function(a,b,c){if(null==a)return-1;var d=null!=c;if(t&&a.lastIndexOf===t)return d?a.lastIndexOf(b,c):a.lastIndexOf(b);
for(var e=d?c:a.length;e--;)if(a[e]===b)return e;return-1},x.range=function(a,b,c){arguments.length<=1&&(b=a||0,a=0),c=arguments[2]||1;for(var d=Math.max(Math.ceil((b-a)/c),0),e=0,f=new Array(d);d>e;)f[e++]=a,
a+=c;return f};var E=function(){};x.bind=function(a,b){var c,d;if(w&&a.bind===w)return w.apply(a,h.call(arguments,1));if(!x.isFunction(a))throw new TypeError;
return c=h.call(arguments,2),d=function(){if(!(this instanceof d))return a.apply(b,c.concat(h.call(arguments)));E.prototype=a.prototype;var e=new E;E.prototype=null;
var f=a.apply(e,c.concat(h.call(arguments)));return Object(f)===f?f:e}},x.partial=function(a){var b=h.call(arguments,1);return function(){for(var c=0,d=b.slice(),e=0,f=d.length;f>e;e++)d[e]===x&&(d[e]=arguments[c++]);
for(;c<arguments.length;)d.push(arguments[c++]);return a.apply(this,d)}},x.bindAll=function(a){var b=h.call(arguments,1);if(0===b.length)throw new Error("bindAll must be passed function names");
return y(b,function(b){a[b]=x.bind(a[b],a)}),a},x.memoize=function(a,b){var c={};return b||(b=x.identity),function(){var d=b.apply(this,arguments);return x.has(c,d)?c[d]:c[d]=a.apply(this,arguments);
}},x.delay=function(a,b){var c=h.call(arguments,2);return setTimeout(function(){return a.apply(null,c)},b)},x.defer=function(a){return x.delay.apply(x,[a,1].concat(h.call(arguments,1)));
},x.throttle=function(a,b,c){var d,e,f,g=null,h=0;c||(c={});var i=function(){h=c.leading===!1?0:x.now(),g=null,f=a.apply(d,e),d=e=null};return function(){
var j=x.now();h||c.leading!==!1||(h=j);var k=b-(j-h);return d=this,e=arguments,0>=k?(clearTimeout(g),g=null,h=j,f=a.apply(d,e),d=e=null):g||c.trailing===!1||(g=setTimeout(i,k)),
f}},x.debounce=function(a,b,c){var d,e,f,g,h,i=function(){var j=x.now()-g;b>j?d=setTimeout(i,b-j):(d=null,c||(h=a.apply(f,e),f=e=null))};return function(){
f=this,e=arguments,g=x.now();var j=c&&!d;return d||(d=setTimeout(i,b)),j&&(h=a.apply(f,e),f=e=null),h}},x.once=function(a){var b=!1,c;return function(){
return b?c:(b=!0,c=a.apply(this,arguments),a=null,c)}},x.wrap=function(a,b){return x.partial(b,a)},x.compose=function(){var a=arguments;return function(){
for(var b=arguments,c=a.length-1;c>=0;c--)b=[a[c].apply(this,b)];return b[0]}},x.after=function(a,b){return function(){return--a<1?b.apply(this,arguments):void 0;
}},x.keys=function(a){if(!x.isObject(a))return[];if(v)return v(a);var b=[];for(var c in a)x.has(a,c)&&b.push(c);return b},x.values=function(a){for(var b=x.keys(a),c=b.length,d=new Array(c),e=0;c>e;e++)d[e]=a[b[e]];
return d},x.pairs=function(a){for(var b=x.keys(a),c=b.length,d=new Array(c),e=0;c>e;e++)d[e]=[b[e],a[b[e]]];return d},x.invert=function(a){for(var b={},c=x.keys(a),d=0,e=c.length;e>d;d++)b[a[c[d]]]=c[d];
return b},x.functions=x.methods=function(a){var b=[];for(var c in a)x.isFunction(a[c])&&b.push(c);return b.sort()},x.extend=function(a){return y(h.call(arguments,1),function(b){
if(b)for(var c in b)a[c]=b[c]}),a},x.pick=function(a){var b={},c=i.apply(d,h.call(arguments,1));return y(c,function(c){c in a&&(b[c]=a[c])}),b},x.omit=function(a){
var b={},c=i.apply(d,h.call(arguments,1));for(var e in a)x.contains(c,e)||(b[e]=a[e]);return b},x.defaults=function(a){return y(h.call(arguments,1),function(b){
if(b)for(var c in b)void 0===a[c]&&(a[c]=b[c])}),a},x.clone=function(a){return x.isObject(a)?x.isArray(a)?a.slice():x.extend({},a):a},x.tap=function(a,b){
return b(a),a};var F=function(a,b,c,d){if(a===b)return 0!==a||1/a==1/b;if(null==a||null==b)return a===b;a instanceof x&&(a=a._wrapped),b instanceof x&&(b=b._wrapped);
var e=j.call(a);if(e!=j.call(b))return!1;switch(e){case"[object String]":return a==String(b);case"[object Number]":return a!=+a?b!=+b:0==a?1/a==1/b:a==+b;
case"[object Date]":case"[object Boolean]":return+a==+b;case"[object RegExp]":return a.source==b.source&&a.global==b.global&&a.multiline==b.multiline&&a.ignoreCase==b.ignoreCase;
}if("object"!=typeof a||"object"!=typeof b)return!1;for(var f=c.length;f--;)if(c[f]==a)return d[f]==b;var g=a.constructor,h=b.constructor;if(g!==h&&!(x.isFunction(g)&&g instanceof g&&x.isFunction(h)&&h instanceof h)&&"constructor"in a&&"constructor"in b)return!1;
c.push(a),d.push(b);var i=0,k=!0;if("[object Array]"==e){if(i=a.length,k=i==b.length)for(;i--&&(k=F(a[i],b[i],c,d)););}else{for(var l in a)if(x.has(a,l)&&(i++,
!(k=x.has(b,l)&&F(a[l],b[l],c,d))))break;if(k){for(l in b)if(x.has(b,l)&&!i--)break;k=!i}}return c.pop(),d.pop(),k};x.isEqual=function(a,b){return F(a,b,[],[]);
},x.isEmpty=function(a){if(null==a)return!0;if(x.isArray(a)||x.isString(a))return 0===a.length;for(var b in a)if(x.has(a,b))return!1;return!0},x.isElement=function(a){
return!(!a||1!==a.nodeType)},x.isArray=u||function(a){return"[object Array]"==j.call(a)},x.isObject=function(a){return a===Object(a)},y(["Arguments","Function","String","Number","Date","RegExp"],function(a){
x["is"+a]=function(b){return j.call(b)=="[object "+a+"]"}}),x.isArguments(arguments)||(x.isArguments=function(a){return!(!a||!x.has(a,"callee"))}),"function"!=typeof/./&&(x.isFunction=function(a){
return"function"==typeof a}),x.isFinite=function(a){return isFinite(a)&&!isNaN(parseFloat(a))},x.isNaN=function(a){return x.isNumber(a)&&a!=+a},x.isBoolean=function(a){
return a===!0||a===!1||"[object Boolean]"==j.call(a)},x.isNull=function(a){return null===a},x.isUndefined=function(a){return void 0===a},x.has=function(a,b){
return k.call(a,b)},x.noConflict=function(){return a._=b,this},x.identity=function(a){return a},x.constant=function(a){return function(){return a}},x.property=function(a){
return function(b){return b[a]}},x.matches=function(a){return function(b){if(b===a)return!0;for(var c in a)if(a[c]!==b[c])return!1;return!0}},x.times=function(a,b,c){
for(var d=Array(Math.max(0,a)),e=0;a>e;e++)d[e]=b.call(c,e);return d},x.random=function(a,b){return null==b&&(b=a,a=0),a+Math.floor(Math.random()*(b-a+1));
},x.now=Date.now||function(){return(new Date).getTime()};var G={escape:{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;"}};G.unescape=x.invert(G.escape);
var H={escape:new RegExp("["+x.keys(G.escape).join("")+"]","g"),unescape:new RegExp("("+x.keys(G.unescape).join("|")+")","g")};x.each(["escape","unescape"],function(a){
x[a]=function(b){return null==b?"":(""+b).replace(H[a],function(b){return G[a][b]})}}),x.result=function(a,b){if(null!=a){var c=a[b];return x.isFunction(c)?c.call(a):c;
}},x.mixin=function(a){y(x.functions(a),function(b){var c=x[b]=a[b];x.prototype[b]=function(){var a=[this._wrapped];return g.apply(a,arguments),M.call(this,c.apply(x,a));
}})};var I=0;x.uniqueId=function(a){var b=++I+"";return a?a+b:b},x.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g
};var J=/(.)^/,K={"'":"'","\\":"\\","\r":"r","\n":"n","	":"t","\u2028":"u2028","\u2029":"u2029"},L=/\\|'|\r|\n|\t|\u2028|\u2029/g;x.template=function(a,b,c){
var d;c=x.defaults({},c,x.templateSettings);var e=new RegExp([(c.escape||J).source,(c.interpolate||J).source,(c.evaluate||J).source].join("|")+"|$","g"),f=0,g="__p+='";
a.replace(e,function(b,c,d,e,h){return g+=a.slice(f,h).replace(L,function(a){return"\\"+K[a]}),c&&(g+="'+\n((__t=("+c+"))==null?'':_.escape(__t))+\n'"),
d&&(g+="'+\n((__t=("+d+"))==null?'':__t)+\n'"),e&&(g+="';\n"+e+"\n__p+='"),f=h+b.length,b}),g+="';\n",c.variable||(g="with(obj||{}){\n"+g+"}\n"),g="var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n"+g+"return __p;\n";
try{d=new Function(c.variable||"obj","_",g)}catch(h){throw h.source=g,h}if(b)return d(b,x);var i=function(a){return d.call(this,a,x)};return i.source="function("+(c.variable||"obj")+"){\n"+g+"}",
i},x.chain=function(a){return x(a).chain()};var M=function(a){return this._chain?x(a).chain():a};x.mixin(x),y(["pop","push","reverse","shift","sort","splice","unshift"],function(a){
var b=d[a];x.prototype[a]=function(){var c=this._wrapped;return b.apply(c,arguments),"shift"!=a&&"splice"!=a||0!==c.length||delete c[0],M.call(this,c)};
}),y(["concat","join","slice"],function(a){var b=d[a];x.prototype[a]=function(){return M.call(this,b.apply(this._wrapped,arguments))}}),x.extend(x.prototype,{
chain:function(){return this._chain=!0,this},value:function(){return this._wrapped}}),"function"==typeof define&&define.amd&&define("underscore",[],function(){
return x})}.call(this),function a(b,c,d){function e(g,h){if(!c[g]){if(!b[g]){var i="function"==typeof require&&require;if(!h&&i)return i(g,!0);if(f)return f(g,!0);
var j=new Error("Cannot find module '"+g+"'");throw j.code="MODULE_NOT_FOUND",j}var k=c[g]={exports:{}};b[g][0].call(k.exports,function(a){var c=b[g][1][a];
return e(c?c:a)},k,k.exports,a,b,c,d)}return c[g].exports}for(var f="function"==typeof require&&require,g=0;g<d.length;g++)e(d[g]);return e}({1:[function(a,b,c){
(function(){!function(window){"use strict";var c,d,e,f,g,h,i,j,k,l;return c=a("babelfish"),i=a("strftime"),b.exports=c,f=window.lang,window.l10n=e=c("ru"),
window.t=j=function(a,b,c){return null==c&&(c=f),e.t.call(e,c,a,b)},window.t_or_undef=l=function(a,b,c){var d;return null==c&&(c=f),d=e.t.call(e,c,a,b),
d.match(/No translation for/)&&(d=void 0),d},window.t_or_default=k=function(a,b,c){var d;return null==c&&(c=f),d=l(a,b,c),d||(d=e.t.call(e,c,a.replace(/\.[^.]+$/,"._default_"),b)),
d},e.datetime=function(a,b,c){var d;return a&&b?("number"==typeof a&&(a=new Date(1e3*a)),d=/^([^\.%]+)\.([^\.%]+)$/.exec(b),d&&(b=j("formatting."+d[1]+".formats."+d[2],c)),
b=b.replace(/(%[aAbBpP])/g,function(c){switch(c){case"%a":return j("formatting.date.abbr_day_names",{format:b})[a.getDay()];case"%A":return j("formatting.date.day_names",{
format:b})[a.getDay()];case"%b":return j("formatting.date.abbr_month_names",{format:b})[a.getMonth()+1];case"%B":return j("formatting.date.month_names",{
format:b})[a.getMonth()+1];case"%p":return j(a.getHours()<12?"formatting.time.am":"formatting.time.pm",{format:b}).toUpperCase();case"%P":return j(a.getHours()<12?"formatting.time.am":"formatting.time.pm",{
format:b}).toLowerCase()}}),i.strftime(b,a)):null},g=window.parseInt,h=Math.round,d=function(a){var b;return b=a.getFullYear(),b%400&&b%100&&b%4?!1:!0},
e.distance_of_time_in_words=function(a,b,c){var e,f,i,k,l,m,n,o,p,q,r,s,t,u,v;switch("number"==typeof a&&(a=new Date(1e3*a)),"number"==typeof b&&(b=new Date(1e3*b)),
c=$.extend({scope:"formatting.datetime.distance_in_words"},c||{}),a>b&&(q=[b,a],a=q[0],b=q[1]),e=h((b.valueOf()-a.valueOf())/6e4),f=h((b.valueOf()-a.valueOf())/1e3),
!1){case!(2>e):switch(c.include_seconds||(0===e?j(c.scope+".less_than_x_minutes",{count:1}):j(c.scope+".x_minutes",{count:e})),!1){case!(5>f):return j(c.scope+".less_than_x_seconds",{
count:5});case!(10>f):return j($options.scope+".less_than_x_seconds",{count:10});case!(20>f):return j(c.scope+".less_than_x_seconds",{count:20});case!(40>f):
return j(c.scope+".half_a_minute");case!(60>f):return j(c.scope+".less_than_x_minutes",{count:1});default:return j(c.scope+".x_minutes",{count:1})}break;
case!(45>e):return j(c.scope+".x_minutes",{count:e});case!(90>e):return j(c.scope+".about_x_hours",{count:1});case!(1440>e):return j(c.scope+".about_x_hours",{
count:h($distance_in_minutes/60)});case!(2520>e):return j(c.scope+".x_days",{count:1});case!(43200>e):return j(c.scope+".x_days",{count:h(e/1440)});case!(86400>e):
return j(c.scope+".about_x_months",{count:h(e/43200)});case!(525600>e):return j(c.scope+".x_months",{count:h(e/43200)});default:for(r=[a.getFullYear(),b.getFullYear()],
k=r[0],u=r[1],a.getMonth()>=3&&k++,b.getMonth()<3&&u--,m=0,s=[k,u],l=0,n=s.length;n>l;l++)v=s[l],d(new Date(v,1,1))&&m++;switch(o=1440*m,p=e-o,t=p%525600,
i=g(p/525600,10),!1){case!(131400>t):return j(c.scope+".about_x_years",{count:i});case!(394200>t):return j(c.scope+".over_x_years",{count:i});default:return j(c.scope+".almost_x_years",{
count:i+1})}}},null}(window)}).call(this)},{babelfish:2,strftime:6}],2:[function(a,b,c){b.exports=a("./lib/babelfish")},{"./lib/babelfish":3}],3:[function(a,b,c){
"use strict";function d(a){return Object.prototype.toString.call(a)}function e(a){return"[object String]"===d(a)}function f(a){return!isNaN(a)&&isFinite(a);
}function g(a){return a===!0||a===!1}function h(a){return"[object Function]"===d(a)}function i(a){return"[object Object]"===d(a)}function j(a,b,c){if(null!==a)if(u&&a.forEach===u)a.forEach(b,c);else if(a.length===+a.length)for(var d=0,e=a.length;e>d;d+=1)b.call(c,a[d],d,a);else for(var f in a)Object.prototype.hasOwnProperty.call(a,f)&&b.call(c,a[f],f,a);
}function k(a){var b=1,c=arguments,d=c.length,e=String(a).replace(v,function(a){if("%%"===a)return"%";if(b>=d)return a;switch(a){case"%s":return String(c[b++]);
case"%d":return Number(c[b++]);case"%j":return JSON.stringify(c[b++]);default:return a}});return e}function l(a){var b={};return j(a||{},function(a,c){
return a&&"object"==typeof a?void j(l(a),function(a,d){b[c+"."+d]=a}):void(b[c]=a)}),b}function m(a,b){return a+x+b}function n(a,b,c){var d=m(b,c),e=a._storage;
if(e.hasOwnProperty(d))return d;if(b===a._defaultLocale)return null;var f=a._fallbacks_cache;if(f.hasOwnProperty(d))return f[d];for(var g=a._fallbacks[b]||[a._defaultLocale],h,i=0,j=g.length;j>i;i++)if(h=m(g[i],c),
e.hasOwnProperty(h))return f[d]=h,f[d];return f[d]=null,null}function o(a,b,c){var d=s.indexOf(a,b);return-1===d?k('[pluralizer for "%s" locale not found]',a):"undefined"==typeof c[d]?k('[plural form %d ("%s") not found in translation]',d,s.forms(a)[d]):c[d];
}function p(a){return this instanceof p?(this._defaultLocale=a?String(a):w,this._fallbacks={},this._fallbacks_cache={},this._storage={},void(this._plurals_cache={})):new p(a);
}function q(a,b,c){var d,e,f,g,h,i;return y.test(b)?(d=r.parse(b),1===d.length&&"literal"===d[0].type?d[0].text:(a._plurals_cache[c]||(a._plurals_cache[c]=new p(c)),
i=a._plurals_cache[c],e=[],e.push(['var str = "", strict, strict_exec, forms, forms_exec, plrl, cache, loc, loc_plzr, anchor;']),e.push("params = flatten(params);"),
j(d,function(a){if("literal"===a.type)return void e.push(k("str += %j;",a.text));if("variable"===a.type)return f=a.anchor,void e.push(k('str += ("undefined" === typeof (params[%j])) ? "[missed variable: %s]" : params[%j];',f,f,f));
if("plural"!==a.type)throw new Error("Unknown node type");f=a.anchor,g={},j(a.strict,function(b,d){var e=r.parse(b);return 1===e.length&&"literal"===e[0].type?(g[d]=!1,
void(a.strict[d]=e[0].text)):(g[d]=!0,void(i.hasPhrase(c,b,!0)||i.addPhrase(c,b,b)))}),h={},j(a.forms,function(b,d){var e=r.parse(b),f;return 1===e.length&&"literal"===e[0].type?(f=e[0].text,
a.forms[d]=f,void(h[f]=!1)):(h[b]=!0,void(i.hasPhrase(c,b,!0)||i.addPhrase(c,b,b)))}),e.push(k("loc = %j;",c)),e.push(k("loc_plzr = %j;",c.split(/[-_]/)[0])),
e.push(k("anchor = params[%j];",f)),e.push(k("cache = this._plurals_cache[loc];")),e.push(k("strict = %j;",a.strict)),e.push(k("strict_exec = %j;",g)),
e.push(k("forms = %j;",a.forms)),e.push(k("forms_exec = %j;",h)),e.push("if (+(anchor) != anchor) {"),e.push(k('  str += "[invalid plurals amount: %s(" + anchor + ")]";',f)),
e.push("} else {"),e.push("  if (strict[anchor] !== undefined) {"),e.push("    plrl = strict[anchor];"),e.push("    str += strict_exec[anchor] ? cache.t(loc, plrl, params) : plrl;"),
e.push("  } else {"),e.push("    plrl = pluralizer(loc_plzr, +anchor, forms);"),e.push("    str += forms_exec[plrl] ? cache.t(loc, plrl, params) : plrl;"),
e.push("  }"),e.push("}")}),e.push("return str;"),new Function("params","flatten","pluralizer",e.join("\n")))):b}var r=a("./parser"),s=a("plurals-cldr"),t=Array.isArray||function z(a){
return"[object Array]"===d(a)},u=Array.prototype.forEach,v=/%[sdj%]/g,w="en",x="#@$";p.prototype.addPhrase=function A(a,b,c,d){var h=this,k;if(g(d))k=d?1/0:0;else if(f(d)){
if(k=Math.floor(d),0>k)throw new TypeError("Invalid flatten level (should be >= 0).")}else k=1/0;if(i(c)&&k>0)return void j(c,function(c,d){h.addPhrase(a,b+"."+d,c,k-1);
});if(e(c))this._storage[m(a,b)]={translation:c,locale:a,raw:!1};else{if(!(t(c)||f(c)||g(c)||0===k&&i(c)))throw new TypeError("Invalid translation - [String|Object|Array|Number|Boolean] expected.");
this._storage[m(a,b)]={translation:c,locale:a,raw:!0}}h._fallbacks_cache={}},p.prototype.setFallback=function B(a,b){var c=this._defaultLocale;if(c===a)throw new Error("Default locale can't have fallbacks");
var d=t(b)?b.slice():[b];d[d.length-1]!==c&&d.push(c),this._fallbacks[a]=d,this._fallbacks_cache={}};var y=/#\{|\(\(|\\\\/;p.prototype.translate=function C(a,b,c){
var d=n(this,a,b),g;return d?(g=this._storage[d],g.raw?g.translation:(g.hasOwnProperty("compiled")||(g.compiled=q(this,g.translation,g.locale)),h(g.compiled)?((f(c)||e(c))&&(c={
count:c,value:c}),g.compiled.call(this,c,l,o)):g.compiled)):a+": No translation for ["+b+"]"},p.prototype.hasPhrase=function D(a,b,c){return c?this._storage.hasOwnProperty(m(a,b)):n(this,a,b)?!0:!1;
},p.prototype.getLocale=function E(a,b,c){if(c)return this._storage.hasOwnProperty(m(a,b))?a:null;var d=n(this,a,b);return d?d.split(x,2)[0]:null},p.prototype.t=p.prototype.translate,
p.prototype.stringify=function F(a){var b=this,c={};j(this._storage,function(a,b){c[b.split(x)[1]]=!0});var d={};j(c,function(c,e){var f=n(b,a,e);if(f){
var g=b._storage[f].locale;d[g]||(d[g]={}),d[g][e]=b._storage[f].translation}});var e={fallback:{},locales:d},f=(b._fallbacks[a]||[]).slice(0,-1);return f.length&&(e.fallback[a]=f),
JSON.stringify(e)},p.prototype.load=function G(a){var b=this;e(a)&&(a=JSON.parse(a)),j(a.locales,function(a,c){j(a,function(a,d){b.addPhrase(c,d,a,0)});
}),j(a.fallback,function(a,c){b.setFallback(c,a)})},b.exports=p},{"./parser":4,"plurals-cldr":5}],4:[function(a,b,c){b.exports=function(){function a(a,b){
function c(){this.constructor=a}c.prototype=b.prototype,a.prototype=new c}function b(a,b,c,d,e,f){this.message=a,this.expected=b,this.found=c,this.offset=d,
this.line=e,this.column=f,this.name="SyntaxError"}function c(a){function c(){return a.substring(wa,va)}function d(){return wa}function e(){return i(wa).line;
}function f(){return i(wa).column}function g(a){throw k(null,[{type:"other",description:a}],wa)}function h(a){throw k(a,null,wa)}function i(b){function c(b,c,d){
var e,f;for(e=c;d>e;e++)f=a.charAt(e),"\n"===f?(b.seenCR||b.line++,b.column=1,b.seenCR=!1):"\r"===f||"\u2028"===f||"\u2029"===f?(b.line++,b.column=1,b.seenCR=!0):(b.column++,
b.seenCR=!1)}return xa!==b&&(xa>b&&(xa=0,ya={line:1,column:1,seenCR:!1}),c(ya,xa,b),xa=b),ya}function j(a){za>va||(va>za&&(za=va,Aa=[]),Aa.push(a))}function k(c,d,e){
function f(a){var b=1;for(a.sort(function(a,b){return a.description<b.description?-1:a.description>b.description?1:0});b<a.length;)a[b-1]===a[b]?a.splice(b,1):b++;
}function g(a,b){function c(a){function b(a){return a.charCodeAt(0).toString(16).toUpperCase()}return a.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\x08/g,"\\b").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\f/g,"\\f").replace(/\r/g,"\\r").replace(/[\x00-\x07\x0B\x0E\x0F]/g,function(a){
return"\\x0"+b(a)}).replace(/[\x10-\x1F\x80-\xFF]/g,function(a){return"\\x"+b(a)}).replace(/[\u0180-\u0FFF]/g,function(a){return"\\u0"+b(a)}).replace(/[\u1080-\uFFFF]/g,function(a){
return"\\u"+b(a)})}var d=new Array(a.length),e,f,g;for(g=0;g<a.length;g++)d[g]=a[g].description;return e=a.length>1?d.slice(0,-1).join(", ")+" or "+d[a.length-1]:d[0],
f=b?'"'+c(b)+'"':"end of input","Expected "+e+" but "+f+" found."}var h=i(e),j=e<a.length?a.charAt(e):null;return null!==d&&f(d),new b(null!==c?c:g(d,j),d,j,e,h.line,h.column);
}function l(){var a,b;for(a=[],b=u(),b===z&&(b=m(),b===z&&(b=r()));b!==z;)a.push(b),b=u(),b===z&&(b=m(),b===z&&(b=r()));return a}function m(){var b,c,d,e,f;
return b=va,a.substr(va,2)===E?(c=E,va+=2):(c=z,0===Ba&&j(F)),c!==z?(d=n(),d!==z?(a.substr(va,2)===G?(e=G,va+=2):(e=z,0===Ba&&j(H)),e!==z?(f=q(),f===z&&(f=I),
f!==z?(wa=b,c=J(d,f),b=c):(va=b,b=D)):(va=b,b=D)):(va=b,b=D)):(va=b,b=D),b}function n(){var b,c,d,e;return b=va,c=o(),c!==z?(124===a.charCodeAt(va)?(d=K,
va++):(d=z,0===Ba&&j(L)),d!==z?(e=n(),e!==z?(wa=b,c=M(c,e),b=c):(va=b,b=D)):(va=b,b=D)):(va=b,b=D),b===z&&(b=va,c=o(),c!==z&&(wa=b,c=N(c)),b=c),b}function o(){
var b,c,d,e,f,g;if(b=va,61===a.charCodeAt(va)?(c=O,va++):(c=z,0===Ba&&j(P)),c!==z){if(d=[],Q.test(a.charAt(va))?(e=a.charAt(va),va++):(e=z,0===Ba&&j(R)),
e!==z)for(;e!==z;)d.push(e),Q.test(a.charAt(va))?(e=a.charAt(va),va++):(e=z,0===Ba&&j(R));else d=D;if(d!==z)if(32===a.charCodeAt(va)?(e=S,va++):(e=z,0===Ba&&j(T)),
e===z&&(e=I),e!==z){if(f=[],g=p(),g!==z)for(;g!==z;)f.push(g),g=p();else f=D;f!==z?(wa=b,c=U(d,f),b=c):(va=b,b=D)}else va=b,b=D;else va=b,b=D}else va=b,
b=D;if(b===z){if(b=va,c=[],d=p(),d!==z)for(;d!==z;)c.push(d),d=p();else c=D;c!==z&&(wa=b,c=V()),b=c}return b}function p(){var b,c,d;return b=va,92===a.charCodeAt(va)?(c=W,
va++):(c=z,0===Ba&&j(X)),c!==z?(Y.test(a.charAt(va))?(d=a.charAt(va),va++):(d=z,0===Ba&&j(Z)),d!==z?(wa=b,c=$(d),b=c):(va=b,b=D)):(va=b,b=D),b===z&&(b=va,
c=va,Ba++,124===a.charCodeAt(va)?(d=K,va++):(d=z,0===Ba&&j(L)),d===z&&(a.substr(va,2)===G?(d=G,va+=2):(d=z,0===Ba&&j(H))),Ba--,d===z?c=_:(va=c,c=D),c!==z?(a.length>va?(d=a.charAt(va),
va++):(d=z,0===Ba&&j(aa)),d!==z?(wa=b,c=ba(),b=c):(va=b,b=D)):(va=b,b=D)),b}function q(){var b,c,d;return b=va,58===a.charCodeAt(va)?(c=ca,va++):(c=z,0===Ba&&j(da)),
c!==z?(d=s(),d!==z?(wa=b,c=ea(d),b=c):(va=b,b=D)):(va=b,b=D),b}function r(){var b,c,d,e;return b=va,a.substr(va,2)===fa?(c=fa,va+=2):(c=z,0===Ba&&j(ga)),
c!==z?(d=s(),d!==z?(125===a.charCodeAt(va)?(e=ha,va++):(e=z,0===Ba&&j(ia)),e!==z?(wa=b,c=ja(d),b=c):(va=b,b=D)):(va=b,b=D)):(va=b,b=D),b}function s(){var b,c,d,e,f;
if(b=va,c=t(),c!==z)if(46===a.charCodeAt(va)?(d=ka,va++):(d=z,0===Ba&&j(la)),d!==z){if(e=[],f=s(),f!==z)for(;f!==z;)e.push(f),f=s();else e=D;e!==z?(wa=b,
c=ma(),b=c):(va=b,b=D)}else va=b,b=D;else va=b,b=D;return b===z&&(b=t()),b}function t(){var b,c,d,e;if(b=va,na.test(a.charAt(va))?(c=a.charAt(va),va++):(c=z,
0===Ba&&j(oa)),c!==z){for(d=[],pa.test(a.charAt(va))?(e=a.charAt(va),va++):(e=z,0===Ba&&j(qa));e!==z;)d.push(e),pa.test(a.charAt(va))?(e=a.charAt(va),va++):(e=z,
0===Ba&&j(qa));d!==z?(wa=b,c=ba(),b=c):(va=b,b=D)}else va=b,b=D;return b}function u(){var a,b,c,d,e;if(a=va,b=[],c=va,d=va,Ba++,e=m(),e===z&&(e=r()),Ba--,
e===z?d=_:(va=d,d=D),d!==z?(e=v(),e!==z?(wa=c,d=ra(e),c=d):(va=c,c=D)):(va=c,c=D),c!==z)for(;c!==z;)b.push(c),c=va,d=va,Ba++,e=m(),e===z&&(e=r()),Ba--,
e===z?d=_:(va=d,d=D),d!==z?(e=v(),e!==z?(wa=c,d=ra(e),c=d):(va=c,c=D)):(va=c,c=D);else b=D;return b!==z&&(wa=a,b=sa(b)),a=b}function v(){var b,c,d;return b=va,
92===a.charCodeAt(va)?(c=W,va++):(c=z,0===Ba&&j(X)),c!==z?(ta.test(a.charAt(va))?(d=a.charAt(va),va++):(d=z,0===Ba&&j(ua)),d!==z?(wa=b,c=$(d),b=c):(va=b,
b=D)):(va=b,b=D),b===z&&(a.length>va?(b=a.charAt(va),va++):(b=z,0===Ba&&j(aa))),b}function w(a){for(var b=[],c=0;c<a.length;c++)void 0===a[c].strict&&b.push(a[c].text);
return b}function x(a){for(var b={},c=0;c<a.length;c++)void 0!==a[c].strict&&(b[a[c].strict]=a[c].text);return b}var y=arguments.length>1?arguments[1]:{},z={},A={
start:l},B=l,C=[],D=z,E="((",F={type:"literal",value:"((",description:'"(("'},G="))",H={type:"literal",value:"))",description:'"))"'},I=null,J=function(a,b){
return{type:"plural",forms:w(a),strict:x(a),anchor:b||"count"}},K="|",L={type:"literal",value:"|",description:'"|"'},M=function(a,b){return[a].concat(b);
},N=function(a){return[a]},O="=",P={type:"literal",value:"=",description:'"="'},Q=/^[0-9]/,R={type:"class",value:"[0-9]",description:"[0-9]"},S=" ",T={
type:"literal",value:" ",description:'" "'},U=function(a,b){return{strict:a.join(""),text:b.join("")}},V=function(){return{text:c()}},W="\\",X={type:"literal",
value:"\\",description:'"\\\\"'},Y=/^[\\|)(]/,Z={type:"class",value:"[\\\\|)(]",description:"[\\\\|)(]"},$=function(a){return a},_=void 0,aa={type:"any",
description:"any character"},ba=function(){return c()},ca=":",da={type:"literal",value:":",description:'":"'},ea=function(a){return a},fa="#{",ga={type:"literal",
value:"#{",description:'"#{"'},ha="}",ia={type:"literal",value:"}",description:'"}"'},ja=function(a){return{type:"variable",anchor:a}},ka=".",la={type:"literal",
value:".",description:'"."'},ma=function(){return c()},na=/^[a-zA-Z_$]/,oa={type:"class",value:"[a-zA-Z_$]",description:"[a-zA-Z_$]"},pa=/^[a-zA-Z0-9_$]/,qa={
type:"class",value:"[a-zA-Z0-9_$]",description:"[a-zA-Z0-9_$]"},ra=function(a){return a},sa=function(a){return{type:"literal",text:a.join("")}},ta=/^[\\#()|]/,ua={
type:"class",value:"[\\\\#()|]",description:"[\\\\#()|]"},va=0,wa=0,xa=0,ya={line:1,column:1,seenCR:!1},za=0,Aa=[],Ba=0,Ca;if("startRule"in y){if(!(y.startRule in A))throw new Error("Can't start parsing from rule \""+y.startRule+'".');
B=A[y.startRule]}if(Ca=B(),Ca!==z&&va===a.length)return Ca;throw Ca!==z&&va<a.length&&j({type:"end",description:"end of input"}),k(null,Aa,za)}return a(b,Error),
{SyntaxError:b,parse:c}}()},{}],5:[function(a,b,c){"use strict";function d(a){var b;return o[a]?a:(b=a.toLowerCase().replace("_","-"),o[b]?b:(b=b.split("-")[0],
o[b]?b:null))}function e(a){var b=d(a);return o[b]?o[b].c:null}function f(a,b){var c=d(a);if(!c)return-1;if(!o[c].cFn)return 0;var e=String(b),f=e.indexOf(".")<0?"":e.split(".")[1],g=f.length,h=+b,i=+e.split(".")[0],j=0===f.length?0:+f.replace(/0+$/,"");
return o[c].cFn(h,i,g,+f,j)}function g(a,b){var c=d(a);return c?o[c].c[f(c,b)]:null}function h(a){var b=d(a);return o[b]?o[b].o:null}function i(a,b){var c=d(a);
if(!c)return-1;if(!o[c].oFn)return 0;var e=String(b),f=e.indexOf(".")<0?"":e.split(".")[1],g=f.length,h=+b,i=+e.split(".")[0],j=0===f.length?0:+f.replace(/0+$/,"");
return o[c].oFn(h,i,g,+f,j)}function j(a,b){var c=d(a);return o[c]?o[c].o[i(c,b)]:null}function k(a){return p[a]}function l(a,b){var c;for(b.c=b.c?b.c.map(k):["other"],
b.o=b.o?b.o.map(k):["other"],c=0;c<a.length;c++)o[a[c]]=b}function m(a,b,c){return c>=a&&b>=c&&c%1===0}function n(a,b){return a.indexOf(b)>=0}var o={};b.exports=g,
b.exports.indexOf=f,b.exports.forms=e,b.exports.ordinal=j,b.exports.ordinal.indexOf=i,b.exports.ordinal.forms=h;var p=["zero","one","two","few","many","other"];
l(["af","asa","bem","bez","bg","brx","cgg","chr","ckb","dv","ee","el","eo","es","eu","fo","fur","gsw","ha","haw","jgo","jmc","kaj","kcg","kkj","kl","ks","ksb","ku","ky","lb","lg","mas","mgo","ml","mn","nah","nb","nd","nn","nnh","no","nr","ny","nyn","om","or","os","pap","ps","rm","rof","rwk","saq","seh","sn","so","ss","ssy","st","syr","ta","te","teo","tig","tk","tn","tr","ts","ug","uz","ve","vo","vun","wae","xh","xog"],{
c:[1,5],cFn:function(a){return 1===a?0:1}}),l(["ak","bh","guw","ln","mg","nso","pa","ti","wa"],{c:[1,5],cFn:function(a){return m(0,1,a)?0:1}}),l(["am","fa","kn","zu"],{
c:[1,5],cFn:function(a,b){return 0===b||1===a?0:1}}),l(["ar"],{c:[0,1,2,3,4,5],cFn:function(a){var b=a%100;return 0===a?0:1===a?1:2===a?2:m(3,10,b)?3:m(11,99,b)?4:5;
}}),l(["ast","de","et","fi","fy","gl","ji","nl","sw","ur","yi"],{c:[1,5],cFn:function(a,b,c){return 1===b&&0===c?0:1}}),l(["az"],{c:[1,5],cFn:function(a){
return 1===a?0:1},o:[1,3,4,5],oFn:function(a,b){var c=b%10,d=b%100,e=b%1e3;return n([1,2,5,7,8],c)||n([20,50,70,80],d)?0:n([3,4],c)||n([100,200,300,400,500,600,700,800,900],e)?1:0===b||6===c||n([40,60,90],d)?2:3;
}}),l(["be"],{c:[1,3,4,5],cFn:function(a){var b=a%10,c=a%100;return 1===b&&11!==c?0:m(2,4,b)&&!m(12,14,c)?1:0===b||m(5,9,b)||m(11,14,c)?2:3}}),l(["bm","bo","dz","id","ig","ii","in","ja","jbo","jv","jw","kde","kea","km","ko","lkt","my","nqo","root","sah","ses","sg","th","to","wo","yo","zh"],{}),
l(["bn"],{c:[1,5],cFn:function(a,b){return 0===b||1===a?0:1},o:[1,2,3,4,5],oFn:function(a){return n([1,5,7,8,9,10],a)?0:n([2,3],a)?1:4===a?2:6===a?3:4}
}),l(["br"],{c:[1,2,3,4,5],cFn:function(a){var b=a%10,c=a%100,d=a%1e6;return 1!==b||n([11,71,91],c)?2!==b||n([12,72,92],c)?!m(3,4,b)&&9!==b||m(10,19,c)||m(70,79,c)||m(90,99,c)?0!==a&&0===d?3:4:2:1:0;
}}),l(["bs","hr","sh","sr"],{c:[1,3,5],cFn:function(a,b,c,d){var e=b%10,f=b%100,g=d%10,h=d%100;return 0===c&&1===e&&11!==f||1===g&&11!==h?0:0===c&&m(2,4,e)&&!m(12,14,f)||m(2,4,g)&&!m(12,14,h)?1:2;
}}),l(["ca"],{c:[1,5],cFn:function(a,b,c){return 1===b&&0===c?0:1},o:[1,2,3,5],oFn:function(a){return n([1,3],a)?0:2===a?1:4===a?2:3}}),l(["cs","sk"],{
c:[1,3,4,5],cFn:function(a,b,c){return 1===b&&0===c?0:m(2,4,b)&&0===c?1:0!==c?2:3}}),l(["cy"],{c:[0,1,2,3,4,5],cFn:function(a){return 0===a?0:1===a?1:2===a?2:3===a?3:6===a?4:5;
},o:[0,1,2,3,4,5],oFn:function(a){return n([0,7,8,9],a)?0:1===a?1:2===a?2:n([3,4],a)?3:n([5,6],a)?4:5}}),l(["da"],{c:[1,5],cFn:function(a,b,c,d,e){return 1===a||0!==e&&n([0,1],b)?0:1;
}}),l(["dsb","hsb"],{c:[1,2,3,5],cFn:function(a,b,c,d){var e=b%100,f=d%100;return 0===c&&1===e||1===f?0:0===c&&2===e||2===f?1:0===c&&m(3,4,e)||m(3,4,f)?2:3;
}}),l(["en"],{c:[1,5],cFn:function(a,b,c){return 1===b&&0===c?0:1},o:[1,2,3,5],oFn:function(a){var b=a%10,c=a%100;return 1===b&&11!==c?0:2===b&&12!==c?1:3===b&&13!==c?2:3;
}}),l(["ff","kab"],{c:[1,5],cFn:function(a,b){return n([0,1],b)?0:1}}),l(["fil","tl"],{c:[1,5],cFn:function(a,b,c,d){var e=b%10,f=d%10;return 0===c&&n([1,2,3],b)||0===c&&!n([4,6,9],e)||0!==c&&!n([4,6,9],f)?0:1;
},o:[1,5],oFn:function(a){return 1===a?0:1}}),l(["fr","hy"],{c:[1,5],cFn:function(a,b){return n([0,1],b)?0:1},o:[1,5],oFn:function(a){return 1===a?0:1}
}),l(["ga"],{c:[1,2,3,4,5],cFn:function(a){return 1===a?0:2===a?1:m(3,6,a)?2:m(7,10,a)?3:4}}),l(["gd"],{c:[1,2,3,5],cFn:function(a){return n([1,11],a)?0:n([2,12],a)?1:m(3,10,a)||m(13,19,a)?2:3;
}}),l(["gu","hi"],{c:[1,5],cFn:function(a,b){return 0===b||1===a?0:1},o:[1,2,3,4,5],oFn:function(a){return 1===a?0:n([2,3],a)?1:4===a?2:6===a?3:4}}),l(["gv"],{
c:[1,2,3,4,5],cFn:function(a,b,c){var d=b%10,e=b%100;return 0===c&&1===d?0:0===c&&2===d?1:0===c&&n([0,20,40,60,80],e)?2:0!==c?3:4}}),l(["he","iw"],{c:[1,2,4,5],
cFn:function(a,b,c){var d=a%10;return 1===b&&0===c?0:2===b&&0===c?1:0!==c||m(0,10,a)||0!==d?3:2}}),l(["hu"],{c:[1,5],cFn:function(a){return 1===a?0:1},
o:[1,5],oFn:function(a){return n([1,5],a)?0:1}}),l(["is"],{c:[1,5],cFn:function(a,b,c,d,e){var f=b%10,g=b%100;return 0===e&&1===f&&11!==g||0!==e?0:1}}),
l(["it"],{c:[1,5],cFn:function(a,b,c){return 1===b&&0===c?0:1},o:[4,5],oFn:function(a){return n([11,8,80,800],a)?0:1}}),l(["iu","kw","naq","se","sma","smi","smj","smn","sms"],{
c:[1,2,5],cFn:function(a){return 1===a?0:2===a?1:2}}),l(["ka"],{c:[1,5],cFn:function(a){return 1===a?0:1},o:[1,4,5],oFn:function(a,b){var c=b%100;return 1===b?0:0===b||m(2,20,c)||40===c||60===c||80===c?1:2;
}}),l(["kk"],{c:[1,5],cFn:function(a){return 1===a?0:1},o:[4,5],oFn:function(a){var b=a%10;return 6===b||9===b||0===b&&0!==a?0:1}}),l(["ksh"],{c:[0,1,5],
cFn:function(a){return 0===a?0:1===a?1:2}}),l(["lag"],{c:[0,1,5],cFn:function(a,b){return 0===a?0:n([0,1],b)&&0!==a?1:2}}),l(["lo","ms","vi"],{o:[1,5],
oFn:function(a){return 1===a?0:1}}),l(["lt"],{c:[1,3,4,5],cFn:function(a,b,c,d){var e=a%10,f=a%100;return 1!==e||m(11,19,f)?m(2,9,e)&&!m(11,19,f)?1:0!==d?2:3:0;
}}),l(["lv","prg"],{c:[0,1,5],cFn:function(a,b,c,d){var e=a%10,f=a%100,g=d%100,h=d%10;return 0===e||m(11,19,f)||2===c&&m(11,19,g)?0:1===e&&11!==f||2===c&&1===h&&11!==g||2!==c&&1===h?1:2;
}}),l(["mk"],{c:[1,5],cFn:function(a,b,c,d){var e=b%10,f=d%10;return 0===c&&1===e||1===f?0:1},o:[1,2,4,5],oFn:function(a,b){var c=b%10,d=b%100;return 1===c&&11!==d?0:2===c&&12!==d?1:n([7,8],c)&&!n([17,18],d)?2:3;
}}),l(["mo","ro"],{c:[1,3,5],cFn:function(a,b,c){var d=a%100;return 1===b&&0===c?0:0!==c||0===a||1!==a&&m(1,19,d)?1:2},o:[1,5],oFn:function(a){return 1===a?0:1;
}}),l(["mr"],{c:[1,5],cFn:function(a,b){return 0===b||1===a?0:1},o:[1,2,3,5],oFn:function(a){return 1===a?0:n([2,3],a)?1:4===a?2:3}}),l(["mt"],{c:[1,3,4,5],
cFn:function(a){var b=a%100;return 1===a?0:0===a||m(2,10,b)?1:m(11,19,b)?2:3}}),l(["ne"],{c:[1,5],cFn:function(a){return 1===a?0:1},o:[1,5],oFn:function(a){
return m(1,4,a)?0:1}}),l(["pl"],{c:[1,3,4,5],cFn:function(a,b,c){var d=b%10,e=b%100;return 1===b&&0===c?0:0===c&&m(2,4,d)&&!m(12,14,e)?1:0===c&&1!==b&&m(0,1,d)||0===c&&m(5,9,d)||0===c&&m(12,14,e)?2:3;
}}),l(["pt"],{c:[1,5],cFn:function(a){return m(0,2,a)&&2!==a?0:1}}),l(["pt-pt"],{c:[1,5],cFn:function(a,b,c){return 1===a&&0===c?0:1}}),l(["ru"],{c:[1,3,4,5],
cFn:function(a,b,c){var d=b%10,e=b%100;return 0===c&&1===d&&11!==e?0:0===c&&m(2,4,d)&&!m(12,14,e)?1:0===c&&0===d||0===c&&m(5,9,d)||0===c&&m(11,14,e)?2:3;
}}),l(["shi"],{c:[1,3,5],cFn:function(a,b){return 0===b||1===a?0:m(2,10,a)?1:2}}),l(["si"],{c:[1,5],cFn:function(a,b,c,d){return n([0,1],a)||0===b&&1===d?0:1;
}}),l(["sl"],{c:[1,2,3,5],cFn:function(a,b,c){var d=b%100;return 0===c&&1===d?0:0===c&&2===d?1:0===c&&m(3,4,d)||0!==c?2:3}}),l(["sq"],{c:[1,5],cFn:function(a){
return 1===a?0:1},o:[1,4,5],oFn:function(a){var b=a%10,c=a%100;return 1===a?0:4===b&&14!==c?1:2}}),l(["sv"],{c:[1,5],cFn:function(a,b,c){return 1===b&&0===c?0:1;
},o:[1,5],oFn:function(a){var b=a%10,c=a%100;return n([1,2],b)&&!n([11,12],c)?0:1}}),l(["tzm"],{c:[1,5],cFn:function(a){return m(0,1,a)||m(11,99,a)?0:1;
}}),l(["uk"],{c:[1,3,4,5],cFn:function(a,b,c){var d=b%10,e=b%100;return 0===c&&1===d&&11!==e?0:0===c&&m(2,4,d)&&!m(12,14,e)?1:0===c&&0===d||0===c&&m(5,9,d)||0===c&&m(11,14,e)?2:3;
},o:[3,5],oFn:function(a){var b=a%10,c=a%100;return 3===b&&13!==c?0:1}})},{}],6:[function(a,b,c){!function(){function a(a,b){u[a]||("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[WARNING] "+a+" is deprecated and will be removed in version 1.0. Instead, use `"+b+"`."),
u[a]=!0)}function c(a){a.localize=q.localize.bind(q),a.timezone=q.timezone.bind(q),a.utc=q.utc.bind(q)}function d(b,c,d){c&&c.days&&(d=c,c=void 0),d&&a("`"+t+"(format, [date], [locale])`","var s = "+t+".localize(locale); s(format, [date])");
var e=d?q.localize(d):q;return e(b,c)}function e(b,c,d){d?a("`"+t+".strftime(format, [date], [locale])`","var s = "+t+".localize(locale); s(format, [date])"):a("`"+t+".strftime(format, [date])`",t+"(format, [date])");
var e=d?q.localize(d):q;return e(b,c)}function f(b,c,d,e){"number"!=typeof d&&"string"!=typeof d||null!=e||(e=d,d=void 0),d?a("`"+t+".strftimeTZ(format, date, locale, tz)`","var s = "+t+".localize(locale).timezone(tz); s(format, [date])` or `var s = "+t+".localize(locale); s.timezone(tz)(format, [date])"):a("`"+t+".strftimeTZ(format, date, tz)`","var s = "+t+".timezone(tz); s(format, [date])` or `"+t+".timezone(tz)(format, [date])");
var f=(d?q.localize(d):q).timezone(e);return f(b,c)}function g(b,c,d){d?a("`"+t+".strftimeUTC(format, date, locale)`","var s = "+t+".localize(locale).utc(); s(format, [date])"):a("`"+t+".strftimeUTC(format, [date])`","var s = "+t+".utc(); s(format, [date])");
var e=d?v.localize(d):v;return e(b,c)}function h(b){return a("`"+t+".localizedStrftime(locale)`",t+".localize(locale)"),q.localize(b)}function i(a,b,c){
function d(a,b){var c;if(b)c=b.getTime(),h&&(b=new Date(b.getTime()+o(b)+g));else{var d=Date.now();d>q?(q=d,r=new Date(q),c=q,h&&(r=new Date(q+o(r)+g))):c=q,
b=r}return e(a,b,f,c)}function e(a,b,c,d){for(var f="",i=null,o=!1,p=a.length,q=!1,r=0;p>r;r++){var s=a.charCodeAt(r);if(o!==!0)37!==s?f+=a[r]:o=!0;else{
if(45===s){i="";continue}if(95===s){i=" ";continue}if(48===s){i="0";continue}if(58===s){q&&"undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[WARNING] detected use of unsupported %:: or %::: modifiers to strftime"),
q=!0;continue}switch(s){case 65:f+=c.days[b.getDay()];break;case 66:f+=c.months[b.getMonth()];break;case 67:f+=j(Math.floor(b.getFullYear()/100),i);break;
case 68:f+=e(c.formats.D,b,c,d);break;case 70:f+=e(c.formats.F,b,c,d);break;case 72:f+=j(b.getHours(),i);break;case 73:f+=j(l(b.getHours()),i);break;case 76:
f+=k(Math.floor(d%1e3));break;case 77:f+=j(b.getMinutes(),i);break;case 80:f+=b.getHours()<12?c.am:c.pm;break;case 82:f+=e(c.formats.R,b,c,d);break;case 83:
f+=j(b.getSeconds(),i);break;case 84:f+=e(c.formats.T,b,c,d);break;case 85:f+=j(m(b,"sunday"),i);break;case 87:f+=j(m(b,"monday"),i);break;case 88:f+=e(c.formats.X,b,c,d);
break;case 89:f+=b.getFullYear();break;case 90:if(h&&0===g)f+="GMT";else{var t=b.toString().match(/\(([\w\s]+)\)/);f+=t&&t[1]||""}break;case 97:f+=c.shortDays[b.getDay()];
break;case 98:f+=c.shortMonths[b.getMonth()];break;case 99:f+=e(c.formats.c,b,c,d);break;case 100:f+=j(b.getDate(),i);break;case 101:f+=j(b.getDate(),null==i?" ":i);
break;case 104:f+=c.shortMonths[b.getMonth()];break;case 106:var u=new Date(b.getFullYear(),0,1),v=Math.ceil((b.getTime()-u.getTime())/864e5);f+=k(v);break;
case 107:f+=j(b.getHours(),null==i?" ":i);break;case 108:f+=j(l(b.getHours()),null==i?" ":i);break;case 109:f+=j(b.getMonth()+1,i);break;case 110:f+="\n";
break;case 111:f+=String(b.getDate())+n(b.getDate());break;case 112:f+=b.getHours()<12?c.AM:c.PM;break;case 114:f+=e(c.formats.r,b,c,d);break;case 115:
f+=Math.floor(d/1e3);break;case 116:f+="	";break;case 117:var v=b.getDay();f+=0===v?7:v;break;case 118:f+=e(c.formats.v,b,c,d);break;case 119:f+=b.getDay();
break;case 120:f+=e(c.formats.x,b,c,d);break;case 121:f+=(""+b.getFullYear()).slice(2);break;case 122:if(h&&0===g)f+=q?"+00:00":"+0000";else{var w;w=0!==g?g/6e4:-b.getTimezoneOffset();
var x=0>w?"-":"+",y=q?":":"",z=Math.floor(Math.abs(w/60)),A=Math.abs(w%60);f+=x+j(z)+y+j(A)}break;default:f+=a[r]}i=null,o=!1}}return f}var f=a||p,g=b||0,h=c||!1,q=0,r,s=d;
return s.localize=function(a){return new i(a||f,g,h)},s.timezone=function(a){var b=g,c=h,d=typeof a;if("number"===d||"string"===d)if(c=!0,"string"===d){
var e="-"===a[0]?-1:1,j=parseInt(a.slice(1,3),10),k=parseInt(a.slice(3,5),10);b=e*(60*j+k)*60*1e3}else"number"===d&&(b=60*a*1e3);return new i(f,b,c)},s.utc=function(){
return new i(f,g,!0)},s}function j(a,b){return""===b||a>9?a:(null==b&&(b="0"),b+a)}function k(a){return a>99?a:a>9?"0"+a:"00"+a}function l(a){return 0===a?12:a>12?a-12:a;
}function m(a,b){b=b||"sunday";var c=a.getDay();"monday"===b&&(0===c?c=6:c--);var d=Date.UTC(a.getFullYear(),0,1),e=Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()),f=Math.floor((e-d)/864e5),g=(f+7-c)/7;
return Math.floor(g)}function n(a){var b=a%10,c=a%100;if(c>=11&&13>=c||0===b||b>=4)return"th";switch(b){case 1:return"st";case 2:return"nd";case 3:return"rd";
}}function o(a){return 6e4*(a.getTimezoneOffset()||0)}var p={days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
AM:"AM",PM:"PM",am:"am",pm:"pm",formats:{D:"%m/%d/%y",F:"%Y-%m-%d",R:"%H:%M",T:"%H:%M:%S",X:"%T",c:"%a %b %d %X %Y",r:"%I:%M:%S %p",v:"%e-%b-%Y",x:"%D"
}},q=new i(p,0,!1),r="undefined"!=typeof b,s;r?(s=b.exports=d,s.strftime=e):(s=function(){return this||(1,eval)("this")}(),s.strftime=d);var t=r?"require('strftime')":"strftime",u={};
s.strftimeTZ=f,s.strftimeUTC=g,s.localizedStrftime=h,c(d),c(e);var v=q.utc();"function"!=typeof Date.now&&(Date.now=function(){return+new Date})}()},{}]
},{},[3,6,1]),window.l10n.load({fallback:{},locales:{en:{"formatting.date.abbr_day_names":["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],"formatting.date.abbr_month_names":[null,"Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
"formatting.date.day_names":["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"formatting.date.formats.default":"%m-%d-%Y","formatting.date.formats.long":"%B %d, %Y",
"formatting.date.formats.short":"%B %d","formatting.date.formats.shorter":"%b %d","formatting.date.month_names":[null,"January","February","March","April","May","June","July","August","September","October","November","December"],
"formatting.date.order":[":month",":day",":year"],"formatting.datetime.distance_in_words.about_x_hours":"about #{count} ((hour|hours))","formatting.datetime.distance_in_words.about_x_months":"about #{count} ((month|months))",
"formatting.datetime.distance_in_words.about_x_years":"about #{count} ((year|years))","formatting.datetime.distance_in_words.almost_x_years":"almost ((year|years))",
"formatting.datetime.distance_in_words.half_a_minute":"half a minute","formatting.datetime.distance_in_words.less_than_x_minutes":"((1= less than a minute|less than #{count} minutes))",
"formatting.datetime.distance_in_words.less_than_x_seconds":"((1=less than 1 second|less than #{count} seconds))","formatting.datetime.distance_in_words.over_x_years":"((1= over 1 year|over #{count} years))",
"formatting.datetime.distance_in_words.x_days":"((1= 1 day|#{count} days))","formatting.datetime.distance_in_words.x_minutes":"((1= 1 minute|#{count} minutes))",
"formatting.datetime.distance_in_words.x_months":"((1= 1 month|#{count} months))","formatting.datetime.distance_in_words.x_seconds":"((1= 1 second|#{count} seconds))",
"formatting.datetime.prompts.day":"Day","formatting.datetime.prompts.hour":"Hour","formatting.datetime.prompts.minute":"Minute","formatting.datetime.prompts.month":"Month",
"formatting.datetime.prompts.second":"Seconds","formatting.datetime.prompts.year":"Year","formatting.number.currency.default":"USD","formatting.number.currency.RUR.precision":0,
"formatting.number.currency.USD.precision":2,"formatting.number.currency.format.delimiter":",","formatting.number.currency.format.format":"%u%n","formatting.number.currency.format.precision":2,
"formatting.number.currency.format.separator":".","formatting.number.currency.format.significant":!1,"formatting.number.currency.format.strip_insignificant_zeros":!1,
"formatting.number.currency.format.unit":"$","formatting.number.format.delimiter":",","formatting.number.format.precision":3,"formatting.number.format.separator":".",
"formatting.number.format.significant":!1,"formatting.number.format.strip_insignificant_zeros":!1,"formatting.number.human.decimal_units.format":"%n %u",
"formatting.number.human.decimal_units.units.billion":"Billion","formatting.number.human.decimal_units.units.million":"Million","formatting.number.human.decimal_units.units.quadrillion":"Quadrillion",
"formatting.number.human.decimal_units.units.thousand":"Thousand","formatting.number.human.decimal_units.units.trillion":"Trillion","formatting.number.human.decimal_units.units.unit":"",
"formatting.number.human.format.delimiter":"","formatting.number.human.format.precision":3,"formatting.number.human.format.significant":!0,"formatting.number.human.format.strip_insignificant_zeros":!0,
"formatting.number.human.storage_units.format":"%n %u","formatting.number.human.storage_units.units.byte.one":"Byte","formatting.number.human.storage_units.units.byte.other":"Bytes",
"formatting.number.human.storage_units.units.gb":"GB","formatting.number.human.storage_units.units.kb":"KB","formatting.number.human.storage_units.units.mb":"MB",
"formatting.number.human.storage_units.units.tb":"TB","formatting.number.percentage.format.delimiter":"","formatting.number.percentage.format.format":"%n%",
"formatting.number.precision.format.delimiter":"","formatting.support.array.last_word_connector":", and ","formatting.support.array.two_words_connector":" and ",
"formatting.support.array.words_connector":", ","formatting.time.am":"am","formatting.time.formats.default":"%a, %d %b %Y %I:%M:%S %p %Z","formatting.time.formats.long":"%B %d, %Y %I:%M %p",
"formatting.time.formats.short":"%d %b %I:%M %p","formatting.time.pm":"pm"}}}),window.l10n.load({fallback:{},locales:{ru:{"formatting.date.abbr_day_names":["Вс","Пн","Вт","Ср","Чт","Пт","Сб"],
"formatting.date.abbr_month_names":[null,"янв.","февр.","марта","апр.","мая","июня","июля","авг.","сент.","окт.","нояб.","дек."],"formatting.date.day_names":["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"],
"formatting.date.formats.default":"%d.%m.%Y","formatting.date.formats.long":"%-d %B %Y","formatting.date.formats.short":"%-d %B","formatting.date.formats.shorter":"%-d %b",
"formatting.date.formats.mysql":"%Y-%m-%d %T","formatting.date.formats.mysql_date":"%Y-%m-%d","formatting.date.month_names":[null,"января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
"formatting.date.order":["day","month","year"],"formatting.datetime.distance_in_words.about_x_hours":"((около #{count} часа|около #{count} часов|около #{count} часов))",
"formatting.datetime.distance_in_words.about_x_months":"((около #{count} месяца|около #{count} месяцев))","formatting.datetime.distance_in_words.about_x_years":"((около #{count} года|около #{count} лет))",
"formatting.datetime.distance_in_words.almost_x_years":"((1= почти 1 год|почти #{count} года|почти #{count} лет))","formatting.datetime.distance_in_words.half_a_minute":"меньше минуты",
"formatting.datetime.distance_in_words.less_than_x_minutes":"((меньше #{count} минуты|меньше #{count} минут))","formatting.datetime.distance_in_words.less_than_x_seconds":"((меньше #{count} секунды|меньше #{count} секунд))",
"formatting.datetime.distance_in_words.over_x_years":"((больше #{count} года|больше #{count} лет))","formatting.datetime.distance_in_words.x_days":"((#{count} день|#{count} дня|#{count} дней))",
"formatting.datetime.distance_in_words.x_minutes":"((#{count} минуту|#{count} минуты|#{count} минут))","formatting.datetime.distance_in_words.x_months":"((#{count} месяц|#{count} месяца|#{count} месяцев))",
"formatting.datetime.distance_in_words.x_seconds":"((#{count} секундy|#{count} секунды|#{count} секунд))","formatting.datetime.prompts.day":"День","formatting.datetime.prompts.hour":"Часов",
"formatting.datetime.prompts.minute":"Минут","formatting.datetime.prompts.month":"Месяц","formatting.datetime.prompts.second":"Секунд","formatting.datetime.prompts.year":"Год",
"formatting.number.currency.default":"RUR","formatting.number.currency.RUR.precision":0,"formatting.number.currency.USD.precision":2,"formatting.number.currency.format.delimiter":" ",
"formatting.number.currency.format.format":"%n %u","formatting.number.currency.format.precision":2,"formatting.number.currency.format.separator":",","formatting.number.currency.format.significant":!1,
"formatting.number.currency.format.strip_insignificant_zeros":!1,"formatting.number.currency.format.unit":"руб.","formatting.number.format.delimiter":" ",
"formatting.number.format.precision":3,"formatting.number.format.separator":",","formatting.number.format.significant":!1,"formatting.number.format.strip_insignificant_zeros":!1,
"formatting.number.human.decimal_units.format":"%n %u","formatting.number.human.decimal_units.units.billion.few":"миллиардов","formatting.number.human.decimal_units.units.billion.many":"миллиардов",
"formatting.number.human.decimal_units.units.billion.one":"миллиард","formatting.number.human.decimal_units.units.billion.other":"миллиардов","formatting.number.human.decimal_units.units.million.few":"миллионов",
"formatting.number.human.decimal_units.units.million.many":"миллионов","formatting.number.human.decimal_units.units.million.one":"миллион","formatting.number.human.decimal_units.units.million.other":"миллионов",
"formatting.number.human.decimal_units.units.quadrillion.few":"квадриллионов","formatting.number.human.decimal_units.units.quadrillion.many":"квадриллионов",
"formatting.number.human.decimal_units.units.quadrillion.one":"квадриллион","formatting.number.human.decimal_units.units.quadrillion.other":"квадриллионов",
"formatting.number.human.decimal_units.units.thousand.few":"тысяч","formatting.number.human.decimal_units.units.thousand.many":"тысяч","formatting.number.human.decimal_units.units.thousand.one":"тысяча",
"formatting.number.human.decimal_units.units.thousand.other":"тысяч","formatting.number.human.decimal_units.units.trillion.few":"триллионов","formatting.number.human.decimal_units.units.trillion.many":"триллионов",
"formatting.number.human.decimal_units.units.trillion.one":"триллион","formatting.number.human.decimal_units.units.trillion.other":"триллионов","formatting.number.human.decimal_units.units.unit":"",
"formatting.number.human.format.delimiter":"","formatting.number.human.format.precision":1,"formatting.number.human.format.significant":!1,"formatting.number.human.format.strip_insignificant_zeros":!1,
"formatting.number.human.storage_units.format":"%n %u","formatting.number.human.storage_units.units.byte.few":"байта","formatting.number.human.storage_units.units.byte.many":"байт",
"formatting.number.human.storage_units.units.byte.one":"байт","formatting.number.human.storage_units.units.byte.other":"байта","formatting.number.human.storage_units.units.gb":"ГБ",
"formatting.number.human.storage_units.units.kb":"КБ","formatting.number.human.storage_units.units.mb":"МБ","formatting.number.human.storage_units.units.tb":"ТБ",
"formatting.number.percentage.format.delimiter":"","formatting.number.precision.format.delimiter":"","formatting.support.array.last_word_connector":" и ",
"formatting.support.array.two_words_connector":" и ","formatting.support.array.words_connector":", ","formatting.time.am":"утра","formatting.time.formats.default":"%a, %d %b %Y, %H:%M:%S %z",
"formatting.time.formats.long":"%d %B %Y, %H:%M","formatting.time.formats.short":"%d %b, %H:%M","formatting.time.pm":"вечера"}}});var locale=locale||{};
ru?(locale.roundPrice=function(a){return Math.round(a)},locale.formatPrice=function(a,b,c){return a=1*a,c&&(a=locale.roundPrice(a)),a=a.toString().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g,"$1&nbsp;"),
b&&(a+="&nbsp;р."),a}):(locale.roundPrice=function(a){return parseFloat(a).toFixed(2)},locale.formatPrice=function(a,b,c){return a=1*a,c&&(a=locale.roundPrice(a)),
a=a.toString().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g,"$1,"),b&&(a="$"+a),a}),function(){var a=this,b=a.Backbone,c=[],d=c.push,e=c.slice,f=c.splice,g;g="undefined"!=typeof exports?exports:a.Backbone={},
g.VERSION="1.0.0";var h=a._;h||"undefined"==typeof require||(h=require("underscore")),g.$=a.jQuery||a.Zepto||a.ender||a.$,g.noConflict=function(){return a.Backbone=b,
this},g.emulateHTTP=!1,g.emulateJSON=!1;var i=g.Events={on:function(a,b,c){if(!k(this,"on",a,[b,c])||!b)return this;this._events||(this._events={});var d=this._events[a]||(this._events[a]=[]);
return d.push({callback:b,context:c,ctx:c||this}),this},once:function(a,b,c){if(!k(this,"once",a,[b,c])||!b)return this;var d=this,e=h.once(function(){
d.off(a,e),b.apply(this,arguments)});return e._callback=b,this.on(a,e,c)},off:function(a,b,c){var d,e,f,g,i,j,l,m;if(!this._events||!k(this,"off",a,[b,c]))return this;
if(!a&&!b&&!c)return this._events={},this;for(g=a?[a]:h.keys(this._events),i=0,j=g.length;j>i;i++)if(a=g[i],f=this._events[a]){if(this._events[a]=d=[],
b||c)for(l=0,m=f.length;m>l;l++)e=f[l],(b&&b!==e.callback&&b!==e.callback._callback||c&&c!==e.context)&&d.push(e);d.length||delete this._events[a]}return this;
},trigger:function(a){if(!this._events)return this;var b=e.call(arguments,1);if(!k(this,"trigger",a,b))return this;var c=this._events[a],d=this._events.all;
return c&&l(c,b),d&&l(d,arguments),this},stopListening:function(a,b,c){var d=this._listeners;if(!d)return this;var e=!b&&!c;"object"==typeof b&&(c=this),
a&&((d={})[a._listenerId]=a);for(var f in d)d[f].off(b,c,this),e&&delete this._listeners[f];return this}},j=/\s+/,k=function(a,b,c,d){if(!c)return!0;if("object"==typeof c){
for(var e in c)a[b].apply(a,[e,c[e]].concat(d));return!1}if(j.test(c)){for(var f=c.split(j),g=0,h=f.length;h>g;g++)a[b].apply(a,[f[g]].concat(d));return!1;
}return!0},l=function(a,b){var c,d=-1,e=a.length,f=b[0],g=b[1],h=b[2];switch(b.length){case 0:for(;++d<e;)(c=a[d]).callback.call(c.ctx);return;case 1:for(;++d<e;)(c=a[d]).callback.call(c.ctx,f);
return;case 2:for(;++d<e;)(c=a[d]).callback.call(c.ctx,f,g);return;case 3:for(;++d<e;)(c=a[d]).callback.call(c.ctx,f,g,h);return;default:for(;++d<e;)(c=a[d]).callback.apply(c.ctx,b);
}},m={listenTo:"on",listenToOnce:"once"};h.each(m,function(a,b){i[b]=function(b,c,d){var e=this._listeners||(this._listeners={}),f=b._listenerId||(b._listenerId=h.uniqueId("l"));
return e[f]=b,"object"==typeof c&&(d=this),b[a](c,d,this),this}}),i.bind=i.on,i.unbind=i.off,h.extend(g,i);var n=g.Model=function(a,b){var c,d=a||{};b||(b={}),
this.cid=h.uniqueId("c"),this.attributes={},h.extend(this,h.pick(b,o)),b.parse&&(d=this.parse(d,b)||{}),(c=h.result(this,"defaults"))&&(d=h.defaults({},d,c)),
this.set(d,b),this.changed={},this.initialize.apply(this,arguments)},o=["url","urlRoot","collection"];h.extend(n.prototype,i,{changed:null,validationError:null,
idAttribute:"id",initialize:function(){},toJSON:function(a){return h.clone(this.attributes)},sync:function(){return g.sync.apply(this,arguments)},get:function(a){
return this.attributes[a]},escape:function(a){return h.escape(this.get(a))},has:function(a){return null!=this.get(a)},set:function(a,b,c){var d,e,f,g,i,j,k,l;
if(null==a)return this;if("object"==typeof a?(e=a,c=b):(e={})[a]=b,c||(c={}),!this._validate(e,c))return!1;f=c.unset,i=c.silent,g=[],j=this._changing,this._changing=!0,
j||(this._previousAttributes=h.clone(this.attributes),this.changed={}),l=this.attributes,k=this._previousAttributes,this.idAttribute in e&&(this.id=e[this.idAttribute]);
for(d in e)b=e[d],h.isEqual(l[d],b)||g.push(d),h.isEqual(k[d],b)?delete this.changed[d]:this.changed[d]=b,f?delete l[d]:l[d]=b;if(!i){g.length&&(this._pending=!0);
for(var m=0,n=g.length;n>m;m++)this.trigger("change:"+g[m],this,l[g[m]],c)}if(j)return this;if(!i)for(;this._pending;)this._pending=!1,this.trigger("change",this,c);
return this._pending=!1,this._changing=!1,this},unset:function(a,b){return this.set(a,void 0,h.extend({},b,{unset:!0}))},clear:function(a){var b={};for(var c in this.attributes)b[c]=void 0;
return this.set(b,h.extend({},a,{unset:!0}))},hasChanged:function(a){return null==a?!h.isEmpty(this.changed):h.has(this.changed,a)},changedAttributes:function(a){
if(!a)return this.hasChanged()?h.clone(this.changed):!1;var b,c=!1,d=this._changing?this._previousAttributes:this.attributes;for(var e in a)h.isEqual(d[e],b=a[e])||((c||(c={}))[e]=b);
return c},previous:function(a){return null!=a&&this._previousAttributes?this._previousAttributes[a]:null},previousAttributes:function(){return h.clone(this._previousAttributes);
},fetch:function(a){a=a?h.clone(a):{},void 0===a.parse&&(a.parse=!0);var b=this,c=a.success;return a.success=function(d){return b.set(b.parse(d,a),a)?(c&&c(b,d,a),
void b.trigger("sync",b,d,a)):!1},L(this,a),this.sync("read",this,a)},save:function(a,b,c){var d,e,f,g=this.attributes;if(null==a||"object"==typeof a?(d=a,
c=b):(d={})[a]=b,d&&(!c||!c.wait)&&!this.set(d,c))return!1;if(c=h.extend({validate:!0},c),!this._validate(d,c))return!1;d&&c.wait&&(this.attributes=h.extend({},g,d)),
void 0===c.parse&&(c.parse=!0);var i=this,j=c.success;return c.success=function(a){i.attributes=g;var b=i.parse(a,c);return c.wait&&(b=h.extend(d||{},b)),
h.isObject(b)&&!i.set(b,c)?!1:(j&&j(i,a,c),void i.trigger("sync",i,a,c))},L(this,c),e=this.isNew()?"create":c.patch?"patch":"update","patch"===e&&(c.attrs=d),
f=this.sync(e,this,c),d&&c.wait&&(this.attributes=g),f},destroy:function(a){a=a?h.clone(a):{};var b=this,c=a.success,d=function(){b.trigger("destroy",b,b.collection,a);
};if(a.success=function(e){(a.wait||b.isNew())&&d(),c&&c(b,e,a),b.isNew()||b.trigger("sync",b,e,a)},this.isNew())return a.success(),!1;L(this,a);var e=this.sync("delete",this,a);
return a.wait||d(),e},url:function(){var a=h.result(this,"urlRoot")||h.result(this.collection,"url")||K();return this.isNew()?a:a+("/"===a.charAt(a.length-1)?"":"/")+encodeURIComponent(this.id);
},parse:function(a,b){return a},clone:function(){return new this.constructor(this.attributes)},isNew:function(){return null==this.id},isValid:function(a){
return this._validate({},h.extend(a||{},{validate:!0}))},_validate:function(a,b){if(!b.validate||!this.validate)return!0;a=h.extend({},this.attributes,a);
var c=this.validationError=this.validate(a,b)||null;return c?(this.trigger("invalid",this,c,h.extend(b||{},{validationError:c})),!1):!0}});var p=["keys","values","pairs","invert","pick","omit"];
h.each(p,function(a){n.prototype[a]=function(){var b=e.call(arguments);return b.unshift(this.attributes),h[a].apply(h,b)}});var q=g.Collection=function(a,b){
b||(b={}),b.url&&(this.url=b.url),b.model&&(this.model=b.model),void 0!==b.comparator&&(this.comparator=b.comparator),this._reset(),this.initialize.apply(this,arguments),
a&&this.reset(a,h.extend({silent:!0},b))},r={add:!0,remove:!0,merge:!0},s={add:!0,merge:!1,remove:!1};h.extend(q.prototype,i,{model:n,initialize:function(){},
toJSON:function(a){return this.map(function(b){return b.toJSON(a)})},sync:function(){return g.sync.apply(this,arguments)},add:function(a,b){return this.set(a,h.defaults(b||{},s));
},remove:function(a,b){a=h.isArray(a)?a.slice():[a],b||(b={});var c,d,e,f;for(c=0,d=a.length;d>c;c++)f=this.get(a[c]),f&&(delete this._byId[f.id],delete this._byId[f.cid],
e=this.indexOf(f),this.models.splice(e,1),this.length--,b.silent||(b.index=e,f.trigger("remove",f,this,b)),this._removeReference(f));return this},set:function(a,b){
b=h.defaults(b||{},r),b.parse&&(a=this.parse(a,b)),h.isArray(a)||(a=a?[a]:[]);var c,e,g,i,j,k,l=b.at,m=this.comparator&&null==l&&b.sort!==!1,n=h.isString(this.comparator)?this.comparator:null,o=[],p=[],q={};
for(c=0,e=a.length;e>c;c++)(g=this._prepareModel(a[c],b))&&((j=this.get(g))?(b.remove&&(q[j.cid]=!0),b.merge&&(j.set(g.attributes,b),m&&!k&&j.hasChanged(n)&&(k=!0))):b.add&&(o.push(g),
g.on("all",this._onModelEvent,this),this._byId[g.cid]=g,null!=g.id&&(this._byId[g.id]=g)));if(b.remove){for(c=0,e=this.length;e>c;++c)q[(g=this.models[c]).cid]||p.push(g);
p.length&&this.remove(p,b)}if(o.length&&(m&&(k=!0),this.length+=o.length,null!=l?f.apply(this.models,[l,0].concat(o)):d.apply(this.models,o)),k&&this.sort({
silent:!0}),b.silent)return this;for(c=0,e=o.length;e>c;c++)(g=o[c]).trigger("add",g,this,b);return k&&this.trigger("sort",this,b),this},reset:function(a,b){
b||(b={});for(var c=0,d=this.models.length;d>c;c++)this._removeReference(this.models[c]);return b.previousModels=this.models,this._reset(),this.add(a,h.extend({
silent:!0},b)),b.silent||this.trigger("reset",this,b),this},push:function(a,b){return a=this._prepareModel(a,b),this.add(a,h.extend({at:this.length},b)),
a},pop:function(a){var b=this.at(this.length-1);return this.remove(b,a),b},unshift:function(a,b){return a=this._prepareModel(a,b),this.add(a,h.extend({
at:0},b)),a},shift:function(a){var b=this.at(0);return this.remove(b,a),b},slice:function(a,b){return this.models.slice(a,b)},get:function(a){return null!=a?this._byId[null!=a.id?a.id:a.cid||a]:void 0;
},at:function(a){return this.models[a]},where:function(a,b){return h.isEmpty(a)?b?void 0:[]:this[b?"find":"filter"](function(b){for(var c in a)if(a[c]!==b.get(c))return!1;
return!0})},findWhere:function(a){return this.where(a,!0)},sort:function(a){if(!this.comparator)throw new Error("Cannot sort a set without a comparator");
return a||(a={}),h.isString(this.comparator)||1===this.comparator.length?this.models=this.sortBy(this.comparator,this):this.models.sort(h.bind(this.comparator,this)),
a.silent||this.trigger("sort",this,a),this},sortedIndex:function(a,b,c){b||(b=this.comparator);var d=h.isFunction(b)?b:function(a){return a.get(b)};return h.sortedIndex(this.models,a,d,c);
},pluck:function(a){return h.invoke(this.models,"get",a)},fetch:function(a){a=a?h.clone(a):{},void 0===a.parse&&(a.parse=!0);var b=a.success,c=this;return a.success=function(d){
var e=a.reset?"reset":"set";c[e](d,a),b&&b(c,d,a),c.trigger("sync",c,d,a)},L(this,a),this.sync("read",this,a)},create:function(a,b){if(b=b?h.clone(b):{},
!(a=this._prepareModel(a,b)))return!1;b.wait||this.add(a,b);var c=this,d=b.success;return b.success=function(e){b.wait&&c.add(a,b),d&&d(a,e,b)},a.save(null,b),
a},parse:function(a,b){return a},clone:function(){return new this.constructor(this.models)},_reset:function(){this.length=0,this.models=[],this._byId={};
},_prepareModel:function(a,b){if(a instanceof n)return a.collection||(a.collection=this),a;b||(b={}),b.collection=this;var c=new this.model(a,b);return c._validate(a,b)?c:(this.trigger("invalid",this,a,b),
!1)},_removeReference:function(a){this===a.collection&&delete a.collection,a.off("all",this._onModelEvent,this)},_onModelEvent:function(a,b,c,d){("add"!==a&&"remove"!==a||c===this)&&("destroy"===a&&this.remove(b,d),
b&&a==="change:"+b.idAttribute&&(delete this._byId[b.previous(b.idAttribute)],null!=b.id&&(this._byId[b.id]=b)),this.trigger.apply(this,arguments))}});var t=["forEach","each","map","collect","reduce","foldl","inject","reduceRight","foldr","find","detect","filter","select","reject","every","all","some","any","include","contains","invoke","max","min","toArray","size","first","head","take","initial","rest","tail","drop","last","without","indexOf","shuffle","lastIndexOf","isEmpty","chain"];
h.each(t,function(a){q.prototype[a]=function(){var b=e.call(arguments);return b.unshift(this.models),h[a].apply(h,b)}});var u=["groupBy","countBy","sortBy"];
h.each(u,function(a){q.prototype[a]=function(b,c){var d=h.isFunction(b)?b:function(a){return a.get(b)};return h[a](this.models,d,c)}});var v=g.View=function(a){
this.cid=h.uniqueId("view"),this._configure(a||{}),this._ensureElement(),this.initialize.apply(this,arguments),this.delegateEvents()},w=/^(\S+)\s*(.*)$/,x=["model","collection","el","id","attributes","className","tagName","events"];
h.extend(v.prototype,i,{tagName:"div",$:function(a){return this.$el.find(a)},initialize:function(){},render:function(){return this},remove:function(){return this.$el.remove(),
this.stopListening(),this},setElement:function(a,b){return this.$el&&this.undelegateEvents(),this.$el=a instanceof g.$?a:g.$(a),this.el=this.$el[0],b!==!1&&this.delegateEvents(),
this},delegateEvents:function(a){if(!a&&!(a=h.result(this,"events")))return this;this.undelegateEvents();for(var b in a){var c=a[b];if(h.isFunction(c)||(c=this[a[b]]),
c){var d=b.match(w),e=d[1],f=d[2];c=h.bind(c,this),e+=".delegateEvents"+this.cid,""===f?this.$el.on(e,c):this.$el.on(e,f,c)}}return this},undelegateEvents:function(){
return this.$el.off(".delegateEvents"+this.cid),this},_configure:function(a){this.options&&(a=h.extend({},h.result(this,"options"),a)),h.extend(this,h.pick(a,x)),
this.options=a},_ensureElement:function(){if(this.el)this.setElement(h.result(this,"el"),!1);else{var a=h.extend({},h.result(this,"attributes"));this.id&&(a.id=h.result(this,"id")),
this.className&&(a["class"]=h.result(this,"className"));var b=g.$("<"+h.result(this,"tagName")+">").attr(a);this.setElement(b,!1)}}}),g.sync=function(a,b,c){
var d=y[a];h.defaults(c||(c={}),{emulateHTTP:g.emulateHTTP,emulateJSON:g.emulateJSON});var e={type:d,dataType:"json"};if(c.url||(e.url=h.result(b,"url")||K()),
null!=c.data||!b||"create"!==a&&"update"!==a&&"patch"!==a||(e.contentType="application/json",e.data=JSON.stringify(c.attrs||b.toJSON(c))),c.emulateJSON&&(e.contentType="application/x-www-form-urlencoded",
e.data=e.data?{model:e.data}:{}),c.emulateHTTP&&("PUT"===d||"DELETE"===d||"PATCH"===d)){e.type="POST",c.emulateJSON&&(e.data._method=d);var f=c.beforeSend;
c.beforeSend=function(a){return a.setRequestHeader("X-HTTP-Method-Override",d),f?f.apply(this,arguments):void 0}}"GET"===e.type||c.emulateJSON||(e.processData=!1),
"PATCH"!==e.type||!window.ActiveXObject||window.external&&window.external.msActiveXFilteringEnabled||(e.xhr=function(){return new ActiveXObject("Microsoft.XMLHTTP");
});var i=c.xhr=g.ajax(h.extend(e,c));return b.trigger("request",b,i,c),i};var y={create:"POST",update:"PUT",patch:"PATCH","delete":"DELETE",read:"GET"};
g.ajax=function(){return g.$.ajax.apply(g.$,arguments)};var z=g.Router=function(a){a||(a={}),a.routes&&(this.routes=a.routes),this._bindRoutes(),this.initialize.apply(this,arguments);
},A=/\((.*?)\)/g,B=/(\(\?)?:\w+/g,C=/\*\w+/g,D=/[\-{}\[\]+?.,\\\^$|#\s]/g;h.extend(z.prototype,i,{initialize:function(){},route:function(a,b,c){h.isRegExp(a)||(a=this._routeToRegExp(a)),
h.isFunction(b)&&(c=b,b=""),c||(c=this[b]);var d=this;return g.history.route(a,function(e){var f=d._extractParameters(a,e);c&&c.apply(d,f),d.trigger.apply(d,["route:"+b].concat(f)),
d.trigger("route",b,f),g.history.trigger("route",d,b,f)}),this},navigate:function(a,b){return g.history.navigate(a,b),this},_bindRoutes:function(){if(this.routes){
this.routes=h.result(this,"routes");for(var a,b=h.keys(this.routes);null!=(a=b.pop());)this.route(a,this.routes[a])}},_routeToRegExp:function(a){return a=a.replace(D,"\\$&").replace(A,"(?:$1)?").replace(B,function(a,b){
return b?a:"([^/]+)"}).replace(C,"(.*?)"),new RegExp("^"+a+"$")},_extractParameters:function(a,b){var c=a.exec(b).slice(1);return h.map(c,function(a){return a?decodeURIComponent(a):null;
})}});var E=g.History=function(){this.handlers=[],h.bindAll(this,"checkUrl"),"undefined"!=typeof window&&(this.location=window.location,this.history=window.history);
},F=/^[#\/]|\s+$/g,G=/^\/+|\/+$/g,H=/msie [\w.]+/,I=/\/$/;E.started=!1,h.extend(E.prototype,i,{interval:50,getHash:function(window){var a=(window||this).location.href.match(/#(.*)$/);
return a?a[1]:""},getFragment:function(a,b){if(null==a)if(this._hasPushState||!this._wantsHashChange||b){a=this.location.pathname;var c=this.root.replace(I,"");
a.indexOf(c)||(a=a.substr(c.length))}else a=this.getHash();return a.replace(F,"")},start:function(a){if(E.started)throw new Error("Backbone.history has already been started");
E.started=!0,this.options=h.extend({},{root:"/"},this.options,a),this.root=this.options.root,this._wantsHashChange=this.options.hashChange!==!1,this._wantsPushState=!!this.options.pushState,
this._hasPushState=!!(this.options.pushState&&this.history&&this.history.pushState);var b=this.getFragment(),c=document.documentMode,d=H.exec(navigator.userAgent.toLowerCase())&&(!c||7>=c);
this.root=("/"+this.root+"/").replace(G,"/"),d&&this._wantsHashChange&&(this.iframe=g.$('<iframe src="javascript:0" tabindex="-1" />').hide().appendTo("body")[0].contentWindow,
this.navigate(b)),this._hasPushState?g.$(window).on("popstate",this.checkUrl):this._wantsHashChange&&"onhashchange"in window&&!d?g.$(window).on("hashchange",this.checkUrl):this._wantsHashChange&&(this._checkUrlInterval=setInterval(this.checkUrl,this.interval)),
this.fragment=b;var e=this.location,f=e.pathname.replace(/[^\/]$/,"$&/")===this.root;return this._wantsHashChange&&this._wantsPushState&&!this._hasPushState&&!f?(this.fragment=this.getFragment(null,!0),
this.location.replace(this.root+this.location.search+"#"+this.fragment),!0):(this._wantsPushState&&this._hasPushState&&f&&e.hash&&(this.fragment=this.getHash().replace(F,""),
this.history.replaceState({},document.title,this.root+this.fragment+e.search)),this.options.silent?void 0:this.loadUrl())},stop:function(){g.$(window).off("popstate",this.checkUrl).off("hashchange",this.checkUrl),
clearInterval(this._checkUrlInterval),E.started=!1},route:function(a,b){this.handlers.unshift({route:a,callback:b})},checkUrl:function(a){var b=this.getFragment();
return b===this.fragment&&this.iframe&&(b=this.getFragment(this.getHash(this.iframe))),b===this.fragment?!1:(this.iframe&&this.navigate(b),void(this.loadUrl()||this.loadUrl(this.getHash())));
},loadUrl:function(a){var b=this.fragment=this.getFragment(a),c=h.any(this.handlers,function(a){return a.route.test(b)?(a.callback(b),!0):void 0});return c;
},navigate:function(a,b){if(!E.started)return!1;if(b&&b!==!0||(b={trigger:b}),a=this.getFragment(a||""),this.fragment!==a){this.fragment=a;var c=this.root+a;
if(this._hasPushState)this.history[b.replace?"replaceState":"pushState"]({},document.title,c);else{if(!this._wantsHashChange)return this.location.assign(c);
this._updateHash(this.location,a,b.replace),this.iframe&&a!==this.getFragment(this.getHash(this.iframe))&&(b.replace||this.iframe.document.open().close(),
this._updateHash(this.iframe.location,a,b.replace))}b.trigger&&this.loadUrl(a)}},_updateHash:function(a,b,c){if(c){var d=a.href.replace(/(javascript:|#).*$/,"");
a.replace(d+"#"+b)}else a.hash="#"+b}}),g.history=new E;var J=function(a,b){var c=this,d;d=a&&h.has(a,"constructor")?a.constructor:function(){return c.apply(this,arguments);
},h.extend(d,c,b);var e=function(){this.constructor=d};return e.prototype=c.prototype,d.prototype=new e,a&&h.extend(d.prototype,a),d.__super__=c.prototype,
d};n.extend=q.extend=z.extend=v.extend=E.extend=J;var K=function(){throw new Error('A "url" property or function must be specified')},L=function(a,b){var c=b.error;
b.error=function(d){c&&c(a,d,b),a.trigger("error",a,d,b)}}}.call(this),Backbone.View=Backbone.View.extend({destroy:function(){this.undelegateEvents(),this.unbind(),
this.remove()}}),!function(a){"function"==typeof define&&define.amd?define(["jquery"],a):a(jQuery)}(function(a){a.extend(a.fn,{validate:function(b){if(!this.length)return void(b&&b.debug&&window.console&&console.warn("Nothing selected, can't validate, returning nothing."));
var c=a.data(this[0],"validator");return c?c:(this.attr("novalidate","novalidate"),c=new a.validator(b,this[0]),a.data(this[0],"validator",c),c.settings.onsubmit&&(this.validateDelegate(":submit","click",function(b){
c.settings.submitHandler&&(c.submitButton=b.target),a(b.target).hasClass("cancel")&&(c.cancelSubmit=!0),void 0!==a(b.target).attr("formnovalidate")&&(c.cancelSubmit=!0);
}),this.submit(function(b){function d(){var d,e;return c.settings.submitHandler?(c.submitButton&&(d=a("<input type='hidden'/>").attr("name",c.submitButton.name).val(a(c.submitButton).val()).appendTo(c.currentForm)),
e=c.settings.submitHandler.call(c,c.currentForm,b),c.submitButton&&d.remove(),void 0!==e?e:!1):!0}return c.settings.debug&&b.preventDefault(),c.cancelSubmit?(c.cancelSubmit=!1,
d()):c.form()?c.pendingRequest?(c.formSubmitted=!0,!1):d():(c.focusInvalid(),!1)})),c)},valid:function(){var b,c;return a(this[0]).is("form")?b=this.validate().form():(b=!0,
c=a(this[0].form).validate(),this.each(function(){b=c.element(this)&&b})),b},removeAttrs:function(b){var c={},d=this;return a.each(b.split(/\s/),function(a,b){
c[b]=d.attr(b),d.removeAttr(b)}),c},rules:function(b,c){var d,e,f,g,h,i,j=this[0];if(b)switch(d=a.data(j.form,"validator").settings,e=d.rules,f=a.validator.staticRules(j),
b){case"add":a.extend(f,a.validator.normalizeRule(c)),delete f.messages,e[j.name]=f,c.messages&&(d.messages[j.name]=a.extend(d.messages[j.name],c.messages));
break;case"remove":return c?(i={},a.each(c.split(/\s/),function(b,c){i[c]=f[c],delete f[c],"required"===c&&a(j).removeAttr("aria-required")}),i):(delete e[j.name],
f)}return g=a.validator.normalizeRules(a.extend({},a.validator.classRules(j),a.validator.attributeRules(j),a.validator.dataRules(j),a.validator.staticRules(j)),j),
g.required&&(h=g.required,delete g.required,g=a.extend({required:h},g),a(j).attr("aria-required","true")),g.remote&&(h=g.remote,delete g.remote,g=a.extend(g,{
remote:h})),g}}),a.extend(a.expr[":"],{blank:function(b){return!a.trim(""+a(b).val())},filled:function(b){return!!a.trim(""+a(b).val())},unchecked:function(b){
return!a(b).prop("checked")}}),a.validator=function(b,c){this.settings=a.extend(!0,{},a.validator.defaults,b),this.currentForm=c,this.init()},a.validator.format=function(b,c){
return 1===arguments.length?function(){var c=a.makeArray(arguments);return c.unshift(b),a.validator.format.apply(this,c)}:(arguments.length>2&&c.constructor!==Array&&(c=a.makeArray(arguments).slice(1)),
c.constructor!==Array&&(c=[c]),a.each(c,function(a,c){b=b.replace(new RegExp("\\{"+a+"\\}","g"),function(){return c})}),b)},a.extend(a.validator,{defaults:{
messages:{},groups:{},rules:{},errorClass:"error",validClass:"valid",errorElement:"label",focusCleanup:!1,focusInvalid:!0,errorContainer:a([]),errorLabelContainer:a([]),
onsubmit:!0,ignore:":hidden",ignoreTitle:!1,onfocusin:function(a){this.lastActive=a,this.settings.focusCleanup&&(this.settings.unhighlight&&this.settings.unhighlight.call(this,a,this.settings.errorClass,this.settings.validClass),
this.hideThese(this.errorsFor(a)))},onfocusout:function(a){this.checkable(a)||!(a.name in this.submitted)&&this.optional(a)||this.element(a)},onkeyup:function(a,b){
(9!==b.which||""!==this.elementValue(a))&&(a.name in this.submitted||a===this.lastElement)&&this.element(a)},onclick:function(a){a.name in this.submitted?this.element(a):a.parentNode.name in this.submitted&&this.element(a.parentNode);
},highlight:function(b,c,d){"radio"===b.type?this.findByName(b.name).addClass(c).removeClass(d):a(b).addClass(c).removeClass(d)},unhighlight:function(b,c,d){
"radio"===b.type?this.findByName(b.name).removeClass(c).addClass(d):a(b).removeClass(c).addClass(d)}},setDefaults:function(b){a.extend(a.validator.defaults,b);
},messages:{required:"This field is required.",remote:"Please fix this field.",email:"Please enter a valid email address.",url:"Please enter a valid URL.",
date:"Please enter a valid date.",dateISO:"Please enter a valid date ( ISO ).",number:"Please enter a valid number.",digits:"Please enter only digits.",
creditcard:"Please enter a valid credit card number.",equalTo:"Please enter the same value again.",maxlength:a.validator.format("Please enter no more than {0} characters."),
minlength:a.validator.format("Please enter at least {0} characters."),rangelength:a.validator.format("Please enter a value between {0} and {1} characters long."),
range:a.validator.format("Please enter a value between {0} and {1}."),max:a.validator.format("Please enter a value less than or equal to {0}."),min:a.validator.format("Please enter a value greater than or equal to {0}.")
},autoCreateRanges:!1,prototype:{init:function(){function b(b){var c=a.data(this[0].form,"validator"),d="on"+b.type.replace(/^validate/,""),e=c.settings;
e[d]&&!this.is(e.ignore)&&e[d].call(c,this[0],b)}this.labelContainer=a(this.settings.errorLabelContainer),this.errorContext=this.labelContainer.length&&this.labelContainer||a(this.currentForm),
this.containers=a(this.settings.errorContainer).add(this.settings.errorLabelContainer),this.submitted={},this.valueCache={},this.pendingRequest=0,this.pending={},
this.invalid={},this.reset();var c,d=this.groups={};a.each(this.settings.groups,function(b,c){"string"==typeof c&&(c=c.split(/\s/)),a.each(c,function(a,c){
d[c]=b})}),c=this.settings.rules,a.each(c,function(b,d){c[b]=a.validator.normalizeRule(d)}),a(this.currentForm).validateDelegate(":text, [type='password'], [type='file'], select, textarea, [type='number'], [type='search'] ,[type='tel'], [type='url'], [type='email'], [type='datetime'], [type='date'], [type='month'], [type='week'], [type='time'], [type='datetime-local'], [type='range'], [type='color'], [type='radio'], [type='checkbox']","focusin focusout keyup",b).validateDelegate("select, option, [type='radio'], [type='checkbox']","click",b),
this.settings.invalidHandler&&a(this.currentForm).bind("invalid-form.validate",this.settings.invalidHandler),a(this.currentForm).find("[required], [data-rule-required], .required").attr("aria-required","true");
},form:function(){return this.checkForm(),a.extend(this.submitted,this.errorMap),this.invalid=a.extend({},this.errorMap),this.valid()||a(this.currentForm).triggerHandler("invalid-form",[this]),
this.showErrors(),this.valid()},checkForm:function(){this.prepareForm();for(var a=0,b=this.currentElements=this.elements();b[a];a++)this.check(b[a]);return this.valid();
},element:function(b){var c=this.clean(b),d=this.validationTargetFor(c),e=!0;return this.lastElement=d,void 0===d?delete this.invalid[c.name]:(this.prepareElement(d),
this.currentElements=a(d),e=this.check(d)!==!1,e?delete this.invalid[d.name]:this.invalid[d.name]=!0),a(b).attr("aria-invalid",!e),this.numberOfInvalids()||(this.toHide=this.toHide.add(this.containers)),
this.showErrors(),e},showErrors:function(b){if(b){a.extend(this.errorMap,b),this.errorList=[];for(var c in b)this.errorList.push({message:b[c],element:this.findByName(c)[0]
});this.successList=a.grep(this.successList,function(a){return!(a.name in b)})}this.settings.showErrors?this.settings.showErrors.call(this,this.errorMap,this.errorList):this.defaultShowErrors();
},resetForm:function(){a.fn.resetForm&&a(this.currentForm).resetForm(),this.submitted={},this.lastElement=null,this.prepareForm(),this.hideErrors(),this.elements().removeClass(this.settings.errorClass).removeData("previousValue").removeAttr("aria-invalid");
},numberOfInvalids:function(){return this.objectLength(this.invalid)},objectLength:function(a){var b,c=0;for(b in a)c++;return c},hideErrors:function(){
this.hideThese(this.toHide)},hideThese:function(a){a.not(this.containers).text(""),this.addWrapper(a).hide()},valid:function(){return 0===this.size()},
size:function(){return this.errorList.length},focusInvalid:function(){if(this.settings.focusInvalid)try{a(this.findLastActive()||this.errorList.length&&this.errorList[0].element||[]).filter(":visible").focus().trigger("focusin");
}catch(b){}},findLastActive:function(){var b=this.lastActive;return b&&1===a.grep(this.errorList,function(a){return a.element.name===b.name}).length&&b;
},elements:function(){var b=this,c={};return a(this.currentForm).find("input, select, textarea").not(":submit, :reset, :image, [disabled], [readonly]").not(this.settings.ignore).filter(function(){
return!this.name&&b.settings.debug&&window.console&&console.error("%o has no name assigned",this),this.name in c||!b.objectLength(a(this).rules())?!1:(c[this.name]=!0,
!0)})},clean:function(b){return a(b)[0]},errors:function(){var b=this.settings.errorClass.split(" ").join(".");return a(this.settings.errorElement+"."+b,this.errorContext);
},reset:function(){this.successList=[],this.errorList=[],this.errorMap={},this.toShow=a([]),this.toHide=a([]),this.currentElements=a([])},prepareForm:function(){
this.reset(),this.toHide=this.errors().add(this.containers)},prepareElement:function(a){this.reset(),this.toHide=this.errorsFor(a)},elementValue:function(b){
var c,d=a(b),e=b.type;return"radio"===e||"checkbox"===e?a("input[name='"+b.name+"']:checked").val():"number"===e&&"undefined"!=typeof b.validity?b.validity.badInput?!1:d.val():(c=d.val(),
"string"==typeof c?c.replace(/\r/g,""):c)},check:function(b){b=this.validationTargetFor(this.clean(b));var c,d,e,f=a(b).rules(),g=a.map(f,function(a,b){
return b}).length,h=!1,i=this.elementValue(b);for(d in f){e={method:d,parameters:f[d]};try{if(c=a.validator.methods[d].call(this,i,b,e.parameters),"dependency-mismatch"===c&&1===g){
h=!0;continue}if(h=!1,"pending"===c)return void(this.toHide=this.toHide.not(this.errorsFor(b)));if(!c)return this.formatAndAdd(b,e),!1}catch(j){throw this.settings.debug&&window.console&&console.log("Exception occurred when checking element "+b.id+", check the '"+e.method+"' method.",j),
j}}return h?void 0:(this.objectLength(f)&&this.successList.push(b),!0)},customDataMessage:function(b,c){return a(b).data("msg"+c.charAt(0).toUpperCase()+c.substring(1).toLowerCase())||a(b).data("msg");
},customMessage:function(a,b){var c=this.settings.messages[a];return c&&(c.constructor===String?c:c[b])},findDefined:function(){for(var a=0;a<arguments.length;a++)if(void 0!==arguments[a])return arguments[a];
},defaultMessage:function(b,c){return this.findDefined(this.customMessage(b.name,c),this.customDataMessage(b,c),!this.settings.ignoreTitle&&b.title||void 0,a.validator.messages[c],"<strong>Warning: No message defined for "+b.name+"</strong>");
},formatAndAdd:function(b,c){var d=this.defaultMessage(b,c.method),e=/\$?\{(\d+)\}/g;"function"==typeof d?d=d.call(this,c.parameters,b):e.test(d)&&(d=a.validator.format(d.replace(e,"{$1}"),c.parameters)),
this.errorList.push({message:d,element:b,method:c.method}),this.errorMap[b.name]=d,this.submitted[b.name]=d},addWrapper:function(a){return this.settings.wrapper&&(a=a.add(a.parent(this.settings.wrapper))),
a},defaultShowErrors:function(){var a,b,c;for(a=0;this.errorList[a];a++)c=this.errorList[a],this.settings.highlight&&this.settings.highlight.call(this,c.element,this.settings.errorClass,this.settings.validClass),
this.showLabel(c.element,c.message);if(this.errorList.length&&(this.toShow=this.toShow.add(this.containers)),this.settings.success)for(a=0;this.successList[a];a++)this.showLabel(this.successList[a]);
if(this.settings.unhighlight)for(a=0,b=this.validElements();b[a];a++)this.settings.unhighlight.call(this,b[a],this.settings.errorClass,this.settings.validClass);
this.toHide=this.toHide.not(this.toShow),this.hideErrors(),this.addWrapper(this.toShow).show()},validElements:function(){return this.currentElements.not(this.invalidElements());
},invalidElements:function(){return a(this.errorList).map(function(){return this.element})},showLabel:function(b,c){var d,e,f,g=this.errorsFor(b),h=this.idOrName(b),i=a(b).attr("aria-describedby");
g.length?(g.removeClass(this.settings.validClass).addClass(this.settings.errorClass),g.html(c)):(g=a("<"+this.settings.errorElement+">").attr("id",h+"-error").addClass(this.settings.errorClass).html(c||""),
d=g,this.settings.wrapper&&(d=g.hide().show().wrap("<"+this.settings.wrapper+"/>").parent()),this.labelContainer.length?this.labelContainer.append(d):this.settings.errorPlacement?this.settings.errorPlacement(d,a(b)):d.insertAfter(b),
g.is("label")?g.attr("for",h):0===g.parents("label[for='"+h+"']").length&&(f=g.attr("id").replace(/(:|\.|\[|\])/g,"\\$1"),i?i.match(new RegExp("\\b"+f+"\\b"))||(i+=" "+f):i=f,
a(b).attr("aria-describedby",i),e=this.groups[b.name],e&&a.each(this.groups,function(b,c){c===e&&a("[name='"+b+"']",this.currentForm).attr("aria-describedby",g.attr("id"));
}))),!c&&this.settings.success&&(g.text(""),"string"==typeof this.settings.success?g.addClass(this.settings.success):this.settings.success(g,b)),this.toShow=this.toShow.add(g);
},errorsFor:function(b){var c=this.idOrName(b),d=a(b).attr("aria-describedby"),e="label[for='"+c+"'], label[for='"+c+"'] *";return d&&(e=e+", #"+d.replace(/\s+/g,", #")),
this.errors().filter(e)},idOrName:function(a){return this.groups[a.name]||(this.checkable(a)?a.name:a.id||a.name)},validationTargetFor:function(b){return this.checkable(b)&&(b=this.findByName(b.name)),
a(b).not(this.settings.ignore)[0]},checkable:function(a){return/radio|checkbox/i.test(a.type)},findByName:function(b){return a(this.currentForm).find("[name='"+b+"']");
},getLength:function(b,c){switch(c.nodeName.toLowerCase()){case"select":return a("option:selected",c).length;case"input":if(this.checkable(c))return this.findByName(c.name).filter(":checked").length;
}return b.length},depend:function(a,b){return this.dependTypes[typeof a]?this.dependTypes[typeof a](a,b):!0},dependTypes:{"boolean":function(a){return a;
},string:function(b,c){return!!a(b,c.form).length},"function":function(a,b){return a(b)}},optional:function(b){var c=this.elementValue(b);return!a.validator.methods.required.call(this,c,b)&&"dependency-mismatch";
},startRequest:function(a){this.pending[a.name]||(this.pendingRequest++,this.pending[a.name]=!0)},stopRequest:function(b,c){this.pendingRequest--,this.pendingRequest<0&&(this.pendingRequest=0),
delete this.pending[b.name],c&&0===this.pendingRequest&&this.formSubmitted&&this.form()?(a(this.currentForm).submit(),this.formSubmitted=!1):!c&&0===this.pendingRequest&&this.formSubmitted&&(a(this.currentForm).triggerHandler("invalid-form",[this]),
this.formSubmitted=!1)},previousValue:function(b){return a.data(b,"previousValue")||a.data(b,"previousValue",{old:null,valid:!0,message:this.defaultMessage(b,"remote")
})}},classRuleSettings:{required:{required:!0},email:{email:!0},url:{url:!0},date:{date:!0},dateISO:{dateISO:!0},number:{number:!0},digits:{digits:!0},
creditcard:{creditcard:!0}},addClassRules:function(b,c){b.constructor===String?this.classRuleSettings[b]=c:a.extend(this.classRuleSettings,b)},classRules:function(b){
var c={},d=a(b).attr("class");return d&&a.each(d.split(" "),function(){this in a.validator.classRuleSettings&&a.extend(c,a.validator.classRuleSettings[this]);
}),c},attributeRules:function(b){var c,d,e={},f=a(b),g=b.getAttribute("type");for(c in a.validator.methods)"required"===c?(d=b.getAttribute(c),""===d&&(d=!0),
d=!!d):d=f.attr(c),/min|max/.test(c)&&(null===g||/number|range|text/.test(g))&&(d=Number(d)),d||0===d?e[c]=d:g===c&&"range"!==g&&(e[c]=!0);return e.maxlength&&/-1|2147483647|524288/.test(e.maxlength)&&delete e.maxlength,
e},dataRules:function(b){var c,d,e={},f=a(b);for(c in a.validator.methods)d=f.data("rule"+c.charAt(0).toUpperCase()+c.substring(1).toLowerCase()),void 0!==d&&(e[c]=d);
return e},staticRules:function(b){var c={},d=a.data(b.form,"validator");return d.settings.rules&&(c=a.validator.normalizeRule(d.settings.rules[b.name])||{}),
c},normalizeRules:function(b,c){return a.each(b,function(d,e){if(e===!1)return void delete b[d];if(e.param||e.depends){var f=!0;switch(typeof e.depends){
case"string":f=!!a(e.depends,c.form).length;break;case"function":f=e.depends.call(c,c)}f?b[d]=void 0!==e.param?e.param:!0:delete b[d]}}),a.each(b,function(d,e){
b[d]=a.isFunction(e)?e(c):e}),a.each(["minlength","maxlength"],function(){b[this]&&(b[this]=Number(b[this]))}),a.each(["rangelength","range"],function(){
var c;b[this]&&(a.isArray(b[this])?b[this]=[Number(b[this][0]),Number(b[this][1])]:"string"==typeof b[this]&&(c=b[this].replace(/[\[\]]/g,"").split(/[\s,]+/),
b[this]=[Number(c[0]),Number(c[1])]))}),a.validator.autoCreateRanges&&(null!=b.min&&null!=b.max&&(b.range=[b.min,b.max],delete b.min,delete b.max),null!=b.minlength&&null!=b.maxlength&&(b.rangelength=[b.minlength,b.maxlength],
delete b.minlength,delete b.maxlength)),b},normalizeRule:function(b){if("string"==typeof b){var c={};a.each(b.split(/\s/),function(){c[this]=!0}),b=c}return b;
},addMethod:function(b,c,d){a.validator.methods[b]=c,a.validator.messages[b]=void 0!==d?d:a.validator.messages[b],c.length<3&&a.validator.addClassRules(b,a.validator.normalizeRule(b));
},methods:{required:function(b,c,d){if(!this.depend(d,c))return"dependency-mismatch";if("select"===c.nodeName.toLowerCase()){var e=a(c).val();return e&&e.length>0;
}return this.checkable(c)?this.getLength(b,c)>0:a.trim(b).length>0},email:function(a,b){return this.optional(b)||/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(a);
},url:function(a,b){return this.optional(b)||/^(https?|s?ftp):\/\/(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i.test(a);
},date:function(a,b){return this.optional(b)||!/Invalid|NaN/.test(new Date(a).toString())},dateISO:function(a,b){return this.optional(b)||/^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(a);
},number:function(a,b){return this.optional(b)||/^-?(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(a)},digits:function(a,b){return this.optional(b)||/^\d+$/.test(a);
},creditcard:function(a,b){if(this.optional(b))return"dependency-mismatch";if(/[^0-9 \-]+/.test(a))return!1;var c,d,e=0,f=0,g=!1;if(a=a.replace(/\D/g,""),
a.length<13||a.length>19)return!1;for(c=a.length-1;c>=0;c--)d=a.charAt(c),f=parseInt(d,10),g&&(f*=2)>9&&(f-=9),e+=f,g=!g;return e%10===0},minlength:function(b,c,d){
var e=a.isArray(b)?b.length:this.getLength(b,c);return this.optional(c)||e>=d},maxlength:function(b,c,d){var e=a.isArray(b)?b.length:this.getLength(b,c);
return this.optional(c)||d>=e},rangelength:function(b,c,d){var e=a.isArray(b)?b.length:this.getLength(b,c);return this.optional(c)||e>=d[0]&&e<=d[1]},min:function(a,b,c){
return this.optional(b)||a>=c},max:function(a,b,c){return this.optional(b)||c>=a},range:function(a,b,c){return this.optional(b)||a>=c[0]&&a<=c[1]},equalTo:function(b,c,d){
var e=a(d);return this.settings.onfocusout&&e.unbind(".validate-equalTo").bind("blur.validate-equalTo",function(){a(c).valid()}),b===e.val()},remote:function(b,c,d){
if(this.optional(c))return"dependency-mismatch";var e,f,g=this.previousValue(c);return this.settings.messages[c.name]||(this.settings.messages[c.name]={}),
g.originalMessage=this.settings.messages[c.name].remote,this.settings.messages[c.name].remote=g.message,d="string"==typeof d&&{url:d}||d,g.old===b?g.valid:(g.old=b,
e=this,this.startRequest(c),f={},f[c.name]=b,a.ajax(a.extend(!0,{url:d,mode:"abort",port:"validate"+c.name,dataType:"json",data:f,context:e.currentForm,
success:function(d){var f,h,i,j=d===!0||"true"===d;e.settings.messages[c.name].remote=g.originalMessage,j?(i=e.formSubmitted,e.prepareElement(c),e.formSubmitted=i,
e.successList.push(c),delete e.invalid[c.name],e.showErrors()):(f={},h=d||e.defaultMessage(c,"remote"),f[c.name]=g.message=a.isFunction(h)?h(b):h,e.invalid[c.name]=!0,
e.showErrors(f)),g.valid=j,e.stopRequest(c,j)}},d)),"pending")}}}),a.format=function(){throw"$.format has been deprecated. Please use $.validator.format instead.";
};var b,c={};a.ajaxPrefilter?a.ajaxPrefilter(function(a,b,d){var e=a.port;"abort"===a.mode&&(c[e]&&c[e].abort(),c[e]=d)}):(b=a.ajax,a.ajax=function(d){
var e=("mode"in d?d:a.ajaxSettings).mode,f=("port"in d?d:a.ajaxSettings).port;return"abort"===e?(c[f]&&c[f].abort(),c[f]=b.apply(this,arguments),c[f]):b.apply(this,arguments);
}),a.extend(a.fn,{validateDelegate:function(b,c,d){return this.bind(c,function(c){var e=a(c.target);return e.is(b)?d.apply(e,arguments):void 0})}})}),function(a){
function b(b,c){throw a.extend(b,c),b}function c(a){var b=[];if(n.call(a)!==h)return!1;for(var c=0,d=a.length;d>c;c++)b[c]=a[c].jqote_id;return b.length?b.sort().join(".").replace(/(\b\d+\b)\.(?:\1(\.|$))+/g,"$1$2"):!1;
}function d(b,c){var e,f=[],c=c||l,g=n.call(b);if(g===j)return b.jqote_id?[b]:!1;if(g!==h)return[a.jqotec(b,c)];if(g===h)for(var i=0,k=b.length;k>i;i++)(e=d(b[i],c))&&f.push(e[0]);
return f.length?f:!1}var e="UndefinedTemplateError",f="TemplateCompilationError",g="TemplateExecutionError",h="[object Array]",i="[object String]",j="[object Function]",k=1,l="%",m=/^[^<]*(<[\w\W]+>)[^>]*$/,n=Object.prototype.toString;
a.fn.extend({jqote:function(b,c){var b=n.call(b)===h?b:[b],d="";return this.each(function(e){for(var f=a.jqotec(this,c),g=0;g<b.length;g++)d+=f.call(b[g],e,g,b,f);
}),d}}),a.each({app:"append",pre:"prepend",sub:"html"},function(b,e){a.fn["jqote"+b]=function(f,g,h){var i,j,k=a.jqote(f,g,h),l=m.test(k)?a:function(b){
return a(document.createTextNode(b))};return(i=c(d(f)))&&(j=new RegExp("(^|\\.)"+i.split(".").join("\\.(.*)?")+"(\\.|$)")),this.each(function(){var c=l(k);
a(this)[e](c),(3===c[0].nodeType?a(this):c).trigger("jqote."+b,[c,j])})}}),a.extend({jqote:function(a,c,f){var g="",f=f||l,i=d(a,f);i===!1&&b(new Error("Empty or undefined template passed to $.jqote"),{
type:e}),c=n.call(c)!==h?[c]:c;for(var j=0,k=i.length;k>j;j++)for(var m=0;m<c.length;m++)g+=i[j].call(c[m],j,m,c,i[j]);return g},jqotec:function(c,d){var h,j,o,d=d||l,p=n.call(c);
if(p===i&&m.test(c)){if(j=o=c,h=a.jqotecache[c])return h}else if(j=p===i||c.nodeType?a(c):c instanceof jQuery?c:null,j[0]&&((o=j[0].innerHTML)||(o=j.text()))||b(new Error("Empty or undefined template passed to $.jqotec"),{
type:e}),h=a.jqotecache[a.data(j[0],"jqote_id")])return h;for(var q="",r,s=o.replace(/\s*<!\[CDATA\[\s*|\s*\]\]>\s*|[\r\n\t]/g,"").split("<"+d).join(d+">").split(d+">"),t=0,u=s.length;u>t;t++)q+=""!==s[t].charAt(0)?"out+='"+s[t].replace(/(\\|["'])/g,"\\$1")+"'":"="===s[t].charAt(1)?";out+=("+s[t].substr(2)+");":"!"===s[t].charAt(1)?";out+=$.jqotenc(("+s[t].substr(2)+"));":";"+s[t].substr(1);
q="try{"+('var out="";'+q+";return out;").split("out+='';").join("").split('var out="";out+=').join("var out=")+'}catch(e){e.type="'+g+'";e.args=arguments;e.template=arguments.callee.toString();throw e;}';
try{var v=new Function("i, j, data, fn",q)}catch(w){b(w,{type:f})}return r=j instanceof jQuery?a.data(j[0],"jqote_id",k):j,a.jqotecache[r]=(v.jqote_id=k++,
v)},jqotefn:function(b){var c=n.call(b),d=c===i&&m.test(b)?b:a.data(a(b)[0],"jqote_id");return a.jqotecache[d]||!1},jqotetag:function(a){n.call(a)===i&&(l=a);
},jqotenc:function(a){return a.toString().replace(/&(?!\w+;)/g,"&#38;").split("<").join("&#60;").split(">").join("&#62;").split('"').join("&#34;").split("'").join("&#39;");
},jqotecache:{}}),a.event.special.jqote={add:function(a){var b,e=a.handler,f=a.data?n.call(a.data)!==h?[a.data]:a.data:[];a.namespace||(a.namespace="app.pre.sub"),
f.length&&(b=c(d(f)))&&(a.handler=function(a,c,d){return!d||d.test(b)?e.apply(this,[a,c]):null})}}}(jQuery),jQuery.cookie=function(a,b,c){if("undefined"==typeof b){
var d=null;if(document.cookie&&""!=document.cookie)for(var e=document.cookie.split(";"),f=0;f<e.length;f++){var g=jQuery.trim(e[f]);if(g.substring(0,a.length+1)==a+"="){
d=decodeURIComponent(g.substring(a.length+1));break}}return d}c=c||{};var h="";if(c.expires&&("number"==typeof c.expires||c.expires.toGMTString)){var i;
"number"==typeof c.expires?(i=new Date,i.setTime(i.getTime()+24*c.expires*60*60*1e3)):i=c.expires,h="; expires="+i.toGMTString()}var j=c.path?"; path="+c.path:"",k=c.domain?"; domain="+c.domain:"",l=c.secure?"; secure":"";
document.cookie=[a,"=",encodeURIComponent(b),h,j,k,l].join("")},function(){!function(window){"use strict";var a,b,c,d,e,f;return a=window.jQuery,f=window.setTimeout,
b=null,c=a.csrf=function(){var c;return 1===a.cookie("is_authorized")&&a.cookie("_csrf",null),(c=b||a.cookie("_csrf")||a('head>meta[name="_csrf"]').attr("content"))?(b=c,
a("form:not(.no-csrf)").each(function(b,d){var e,f;return f=a(d),e=f.find('input[name="_csrf"]'),0===e.length?f.append(function(){return a("<input />").attr({
type:"hidden",value:c,name:"_csrf"})}):e.val(c)}),a.ajaxSetup({headers:{"X-Csrf-Token":c}}),this):this},e=function(){return b?a.post("/user/renew_token/"+b).complete(function(){
return d(),1}):1},d=function(){return f(e,16e5)},a(function(){return c(),d(),1})}(window)}.call(this),Modernizr.input.placeholder||document.write('<script src="'+Site.Config.JS.Placeholder+'"></script>'),
function(window,a){a||(a={extend:function(){for(var a=arguments[0],b=1,c=arguments.length;c>b;b++){var d=arguments[b];for(var e in d)a[e]=d[e]}return a;
}}),window.pm=function(a){b.send(a)},window.pm.bind=function(a,c,d,e,f){b.bind(a,c,d,e,f===!0)},window.pm.unbind=function(a,c){b.unbind(a,c)},window.pm.origin=null,
window.pm.poll=200;var b={send:function(c){var d=a.extend({},b.defaults,c),e=d.target;if(d.target&&d.type){var f={data:d.data,type:d.type};d.success&&(f.callback=b._callback(d.success)),
d.error&&(f.errback=b._callback(d.error)),"postMessage"in e&&!d.hash?(b._bind(),e.postMessage(JSON.stringify(f),d.origin||"*")):(b.hash._bind(),b.hash.send(d,f));
}},bind:function(a,c,d,e,f){b._replyBind(a,c,d,e,f)},_replyBind:function(a,c,d,e,f){"postMessage"in window&&!e?b._bind():b.hash._bind();var g=b.data("listeners.postmessage");
g||(g={},b.data("listeners.postmessage",g));var h=g[a];h||(h=[],g[a]=h),h.push({fn:c,callback:f,origin:d||window.pm.origin})},unbind:function(a,c){var d=b.data("listeners.postmessage");
if(d)if(a)if(c){var e=d[a];if(e){for(var f=[],g=0,h=e.length;h>g;g++){var i=e[g];i.fn!==c&&f.push(i)}d[a]=f}}else delete d[a];else for(var j in d)delete d[j];
},data:function(a,c){return void 0===c?b._data[a]:(b._data[a]=c,c)},_data:{},_CHARS:"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),
_random:function(){for(var a=[],c=0;32>c;c++)a[c]=b._CHARS[0|32*Math.random()];return a.join("")},_callback:function(a){var c=b.data("callbacks.postmessage");
c||(c={},b.data("callbacks.postmessage",c));var d=b._random();return c[d]=a,d},_bind:function(){b.data("listening.postmessage")||(window.addEventListener?window.addEventListener("message",b._dispatch,!1):window.attachEvent&&window.attachEvent("onmessage",b._dispatch),
b.data("listening.postmessage",1))},_dispatch:function(a){function c(c){d.callback&&b.send({target:a.source,data:c,type:d.callback})}try{var d=JSON.parse(a.data);
}catch(e){return}if(d.type){var f=b.data("callbacks.postmessage")||{},g=f[d.type];if(g)g(d.data);else for(var h=b.data("listeners.postmessage")||{},i=h[d.type]||[],j=0,k=i.length;k>j;j++){
var l=i[j];if(l.origin&&"*"!==l.origin&&a.origin!==l.origin){if(d.errback){var m={message:"postmessage origin mismatch",origin:[a.origin,l.origin]};b.send({
target:a.source,data:m,type:d.errback})}}else try{l.callback?l.fn(d.data,c,a):c(l.fn(d.data,a))}catch(e){if(!d.errback)throw e;b.send({target:a.source,
data:e,type:d.errback})}}}}};b.hash={send:function(a,c){var d=a.target,e=a.url;if(e){e=b.hash._url(e);var f,g=b.hash._url(window.location.href);if(window==d.parent)f="parent";else try{
for(var h=0,i=parent.frames.length;i>h;h++){var j=parent.frames[h];if(j==window){f=h;break}}}catch(k){f=window.name}if(null!=f){var l={"x-requested-with":"postmessage",
source:{name:f,url:g},postmessage:c},m="#x-postmessage-id="+b._random();d.location=e+m+encodeURIComponent(JSON.stringify(l))}}},_regex:/^\#x\-postmessage\-id\=(\w{32})/,
_regex_len:"#x-postmessage-id=".length+32,_bind:function(){b.data("polling.postmessage")||(setInterval(function(){var a=""+window.location.hash,c=b.hash._regex.exec(a);
if(c){var d=c[1];b.hash._last!==d&&(b.hash._last=d,b.hash._dispatch(a.substring(b.hash._regex_len)))}},window.pm.poll||200),b.data("polling.postmessage",1));
},_dispatch:function(a){function c(c){e.callback&&b.send({target:h,data:c,type:e.callback,hash:!0,url:a.source.url})}if(a){try{if(a=JSON.parse(decodeURIComponent(a)),
!("postmessage"===a["x-requested-with"]&&a.source&&null!=a.source.name&&a.source.url&&a.postmessage))return}catch(d){return}var e=a.postmessage,f=b.data("callbacks.postmessage")||{},g=f[e.type];
if(g)g(e.data);else{var h;h="parent"===a.source.name?window.parent:window.frames[a.source.name];for(var i=b.data("listeners.postmessage")||{},j=i[e.type]||[],k=0,l=j.length;l>k;k++){
var m=j[k];if(m.origin){var n=/https?\:\/\/[^\/]*/.exec(a.source.url)[0];if("*"!==m.origin&&n!==m.origin){if(e.errback){var o={message:"postmessage origin mismatch",
origin:[n,m.origin]};b.send({target:h,data:o,type:e.errback,hash:!0,url:a.source.url})}continue}}try{m.callback?m.fn(e.data,c):c(m.fn(e.data))}catch(d){
if(!e.errback)throw d;b.send({target:h,data:d,type:e.errback,hash:!0,url:a.source.url})}}}}},_url:function(a){return(""+a).replace(/#.*$/,"")}},a.extend(b,{
defaults:{target:null,url:null,type:null,data:null,success:null,error:null,origin:"*",hash:!1}})}(this,jQuery);var Kicksend={mailcheck:{threshold:3,defaultDomains:["yahoo.com","google.com","hotmail.com","gmail.com","me.com","aol.com","mac.com","live.com","comcast.net","googlemail.com","msn.com","hotmail.co.uk","yahoo.co.uk","facebook.com","verizon.net","sbcglobal.net","att.net","gmx.com","mail.com","outlook.com"],
defaultTopLevelDomains:["co.uk","com","net","org","info","edu","gov","mil"],run:function(a){a.domains=a.domains||Kicksend.mailcheck.defaultDomains,a.topLevelDomains=a.topLevelDomains||Kicksend.mailcheck.defaultTopLevelDomains,
a.distanceFunction=a.distanceFunction||Kicksend.sift3Distance;var b=Kicksend.mailcheck.suggest(a.email,a.domains,a.topLevelDomains,a.distanceFunction);b?a.suggested&&a.suggested(b):a.empty&&a.empty();
},suggest:function(a,b,c,d){a=a.toLowerCase();for(var e=this.splitEmail(a),f=[],g=0;g<e.length;g++){var h=this.findClosestDomain(e[g].domain,b,d);if(h)h!=e[g].domain&&f.push({
address:e[g].address,domain:h,full:e[g].address+"@"+h,original:e[g].address+"@"+e[g].domain});else{var i=this.findClosestDomain(e[g].topLevelDomain,c);if(e[g].domain&&i&&i!=e[g].topLevelDomain){
var j=e[g].domain;h=j.substring(0,j.lastIndexOf(e[g].topLevelDomain))+i,f.push({address:e[g].address,domain:h,full:e[g].address+"@"+h,original:e[g].address+"@"+e[g].domain
})}}}return 0==f.length?!1:1==f.length?f[0]:f},findClosestDomain:function(a,b,c){var d,e=99,f=null;if(!a||!b)return!1;c||(c=this.sift3Distance);for(var g=0;g<b.length;g++){
if(a===b[g])return a;d=c(a,b[g]),e>d&&(e=d,f=b[g])}return e<=this.threshold&&null!==f?f:!1},sift3Distance:function(a,b){if(null==a||0===a.length)return null==b||0===b.length?0:b.length;
if(null==b||0===b.length)return a.length;for(var c=0,d=0,e=0,f=0,g=5;c+d<a.length&&c+e<b.length;){if(a.charAt(c+d)==b.charAt(c+e))f++;else{d=0,e=0;for(var h=0;g>h;h++){
if(c+h<a.length&&a.charAt(c+h)==b.charAt(c)){d=h;break}if(c+h<b.length&&a.charAt(c)==b.charAt(c+h)){e=h;break}}}c++}return(a.length+b.length)/2-f},splitEmail:function(a){
for(var b=a.split(","),c=[],d=0;d<b.length;d++){var e,f=/^[a-zA-Z0-9.!#$%&’*+=?^_`{|}~-]+/,g=b[d].trim().split("@");if(g.length<2)return!1;for(var h=0;h<g.length;h++){
if(""===g[h])return!1;if(e=g[h].match(f)!=g[h])return!1}var i=g.pop(),j=i.split("."),k="";if(0==j.length)return!1;if(1==j.length)k=j[0];else{for(var h=1;h<j.length;h++)k+=j[h]+".";
j.length>=2&&(k=k.substring(0,k.length-1))}c.push({address:g.join("@"),domain:i,topLevelDomain:k})}return c}}};"undefined"!=typeof module&&module.exports&&(module.exports=Kicksend.mailcheck),
"undefined"!=typeof window&&window.jQuery&&!function(a){a.fn.mailcheck=function(a){var b=this;if(a.suggested){var c=a.suggested;a.suggested=function(a){
c(b,a)}}if(a.empty){var d=a.empty;a.empty=function(){d.call(null,b)}}a.email=this.val(),Kicksend.mailcheck.run(a)}}(jQuery),function(a){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=a();else if("function"==typeof define&&define.amd)define([],a);else{
var b;b="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this,b.jade=a()}}(function(){var a,b,c;return function d(a,b,c){
function e(g,h){if(!b[g]){if(!a[g]){var i="function"==typeof require&&require;if(!h&&i)return i(g,!0);if(f)return f(g,!0);var j=new Error("Cannot find module '"+g+"'");
throw j.code="MODULE_NOT_FOUND",j}var k=b[g]={exports:{}};a[g][0].call(k.exports,function(b){var c=a[g][1][b];return e(c?c:b)},k,k.exports,d,a,b,c)}return b[g].exports;
}for(var f="function"==typeof require&&require,g=0;g<c.length;g++)e(c[g]);return e}({1:[function(a,b,c){"use strict";function d(a){return null!=a&&""!==a;
}function e(a){return(Array.isArray(a)?a.map(e):a&&"object"==typeof a?Object.keys(a).filter(function(b){return a[b]}):[a]).filter(d).join(" ")}function f(a){
return h[a]||a}function g(a){var b=String(a).replace(i,f);return b===""+a?a:b}c.merge=function j(a,b){if(1===arguments.length){for(var c=a[0],e=1;e<a.length;e++)c=j(c,a[e]);
return c}var f=a["class"],g=b["class"];(f||g)&&(f=f||[],g=g||[],Array.isArray(f)||(f=[f]),Array.isArray(g)||(g=[g]),a["class"]=f.concat(g).filter(d));for(var h in b)"class"!=h&&(a[h]=b[h]);
return a},c.joinClasses=e,c.cls=function k(a,b){for(var d=[],f=0;f<a.length;f++)b&&b[f]?d.push(c.escape(e([a[f]]))):d.push(e(a[f]));var g=e(d);return g.length?' class="'+g+'"':"";
},c.style=function(a){return a&&"object"==typeof a?Object.keys(a).map(function(b){return b+":"+a[b]}).join(";"):a},c.attr=function l(a,b,d,e){return"style"===a&&(b=c.style(b)),
"boolean"==typeof b||null==b?b?" "+(e?a:a+'="'+a+'"'):"":0==a.indexOf("data")&&"string"!=typeof b?(-1!==JSON.stringify(b).indexOf("&")&&console.warn("Since Jade 2.0.0, ampersands (`&`) in data attributes will be escaped to `&amp;`"),
b&&"function"==typeof b.toISOString&&console.warn("Jade will eliminate the double quotes around dates in ISO form after 2.0.0")," "+a+"='"+JSON.stringify(b).replace(/'/g,"&apos;")+"'"):d?(b&&"function"==typeof b.toISOString&&console.warn("Jade will stringify dates in ISO form after 2.0.0"),
" "+a+'="'+c.escape(b)+'"'):(b&&"function"==typeof b.toISOString&&console.warn("Jade will stringify dates in ISO form after 2.0.0")," "+a+'="'+b+'"')},
c.attrs=function m(a,b){var d=[],f=Object.keys(a);if(f.length)for(var g=0;g<f.length;++g){var h=f[g],i=a[h];"class"==h?(i=e(i))&&d.push(" "+h+'="'+i+'"'):d.push(c.attr(h,i,!1,b));
}return d.join("")};var h={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"},i=/[&<>"]/g;c.escape=g,c.rethrow=function n(b,c,d,e){if(!(b instanceof Error))throw b;
if(!("undefined"==typeof window&&c||e))throw b.message+=" on line "+d,b;try{e=e||a("fs").readFileSync(c,"utf8")}catch(f){n(b,null,d)}var g=3,h=e.split("\n"),i=Math.max(d-g,0),j=Math.min(h.length,d+g),g=h.slice(i,j).map(function(a,b){
var c=b+i+1;return(c==d?"  > ":"    ")+c+"| "+a}).join("\n");throw b.path=c,b.message=(c||"Jade")+":"+d+"\n"+g+"\n\n"+b.message,b},c.DebugItem=function o(a,b){
this.lineno=a,this.filename=b}},{fs:2}],2:[function(a,b,c){},{}]},{},[1])(1)}),function(){!function(window){"use strict";var a,b,c,d,e,f,g,h,i;return c=window.clearTimeout,
f=window.setTimeout,a=window.Raven,h={},d=function(){return(new Date).valueOf()},b=function(b){if(!a)throw b;return a.captureException(b),null},i=function(b){
return a?a.wrap(b):b},g=function(a,c){var d,e,g;try{g=i(function(){var b,c;return(c=h[a])?(b=c.callback,delete h[a],b&&b(),c=null):null}),h[a].timer=f(g,c);
}catch(e){d=e,b(d)}return null},e=function(a){var d,e,f;try{f=h[a],f&&f.timer&&(c(f.timer),f.timer=null)}catch(e){d=e,b(d)}return null},window.lazy=function(a,c,f,i){
var j,k,l,m;null==f&&(f=50),null==i&&(i=200);try{if(l=d(),m=h[a]){if(l-m.initiated>=i&&(f=0),e(a),!c)return void delete h[a]}else{if(!c)return;m=h[a]={
initiated:l,disableCount:0}}m.callback=c,m.lazyness=f,0===m.disableCount&&g(a,f)}catch(k){j=k,b(j)}return null},window.lazy.disable=function(a){var c,f,g;
try{g=h[a],g?0===g.disableCount&&e(a):g=h[a]={initiated:d(),callback:null,lazyness:0,disableCount:0},g.disableCount+=1}catch(f){c=f,b(c)}return null},window.lazy.enable=function(a){
var c,d,e;try{if(e=h[a],!e)return;e.disableCount-=1,0===e.disableCount&&e.callback&&g(a,e.lazyness)}catch(d){c=d,b(c)}return null},1}(window)}.call(this),
function(){var a=function(a,b){return function(){return a.apply(b,arguments)}};!function(window){"use strict";return window.Storage=function(){function b(b){
this.gc=a(this.gc,this),this.set=a(this.set,this),this.get=a(this.get,this),this._setStorageObject=a(this._setStorageObject,this),this._checkAvailability=a(this._checkAvailability,this);
var c;c=$.extend({},this.defaults,b),this._avail=this._checkAvailability(c.storageType),this._avail&&(this._prefix=c.prefix,this._ttl=Math.ceil(c.ttl),
this._setStorageObject(c.storageType))}return b.prototype.defaults={storageType:"local",ttl:-1,prefix:"_cache_"},b.prototype._oStorage=!1,b.prototype._jsonEncode=$.toJSON||Object.toJSON||window.JSON&&(JSON.encode||JSON.stringify),
b.prototype._jsonDecode=$.evalJSON||window.JSON&&(JSON.decode||JSON.parse)||function(a){return String(a).evalJSON()},b.prototype._avail=!1,b.prototype._prefix="",
b.prototype._ttl=null,b.prototype._checkAvailability=function(a){var b,c,d;d=a+"Storage";try{return 0!==this._ttl&&"undefined"!=typeof window[d]&&null!==window[d]&&"undefined"!=typeof this._jsonEncode&&"undefined"!=typeof this._jsonDecode;
}catch(c){return b=c,!1}},b.prototype._setStorageObject=function(a){var b,c,d;try{if(d=new Date,d=d.toString(),this._oStorage=window[a+"Storage"],this._oStorage.setItem(d,d),
this._oStorage.getItem(d)!==d)return this._avail=!1}catch(c){return b=c,this.gc(),this._avail=!1}},b.prototype.get=function(a){var b,c;if(!this._avail)return null;
if(a=this._prefix+a,b=this._oStorage.getItem(a),c=b?this._jsonDecode(b):void 0){if(-1===this._ttl)return c;if((new Date).getTime()<=c.__expires)return delete c.__expires,
c;this._oStorage.removeItem(a)}return null},b.prototype.set=function(a,b){var c,d;if(!this._avail)return null;if("object"!=typeof b)throw new Error("Object expected");
a=this._prefix+a;try{return this._ttl>0&&(b.__expires=(new Date).getTime()+1e3*this._ttl),this._oStorage.setItem(a,this._jsonEncode(b))}catch(d){return c=d,
this.gc()}},b.prototype.gc=function(){var a,b,c,d;if(!this._avail)return null;b=new RegExp(this._prefix),c=[];for(a in this._oStorage)b.test(a)&&(d=this._jsonDecode(this._oStorage.getItem(a)),
null!=d&&(new Date).getTime()>d.__expires?c.push(this._oStorage.removeItem(a)):c.push(void 0));return c},b}()}(window)}.call(this),function(){function a(){
return this}a.prototype.load=function(a){return $.ajax({url:a,charset:"utf-8",dataType:"script",cache:!0})},a.prototype.customLoad=function(a){function b(){
d.resolve()}function c(){for(var a;f[0]&&"loaded"==f[0].readyState;)a=f.shift(),a.onreadystatechange=null,g.parentNode.insertBefore(a,g)}var d=$.Deferred(),e,f=[],g=document.scripts[0];
return"async"in g?(e=document.createElement("script"),e.charset="utf-8",e.onload=b,e.async=!1,e.src=a,document.head.appendChild(e)):g.readyState?(e=document.createElement("script"),
e.charset="utf-8",f.push(e),e.onreadystatechange=c,e.onload=b,e.src=a):document.write('<script src="'+a+'" charset="utf-8" defer></script>'),d.promise();
},Site.namespace("Site.App.Auth.Modules.Loader",a)}(),window.l10n.load({fallback:{},locales:{ru:{"common.SERVER_ERROR":"Во&nbsp;время соединения с&nbsp;сервером произошел сбой. Пожалуйста, повторите попытку позднее.",
"common.attention":"Внимание!","common.confirm_email_for_support":"Для&nbsp;обращения в&nbsp;техническую поддержку вам необходимо подтвердить основной email аккаунта. Ссылку для&nbsp;подтверждения вы&nbsp;можете найти в&nbsp;вашей почте, либо отправить ее снова.",
"common.continue":"Продолжить","common.email_confirmed":"Основной email аккаунта подтверждён","common.email_not_confirmed":"Email-адрес не&nbsp;подтвержден",
"common.send_link_to_email":"Отправить ссылку подтверждения на&nbsp;email","common.sent_mail_for_you":"Письмо с&nbsp;автоматически сгенерированным паролем и&nbsp;другой<br>важной информацией уже отправлено на&nbsp;ваш электронный адрес:",
"common.thank_you":"Спасибо, что выбрали REG.RU.","common.welcome":"Добро пожаловать!"}}}),window.l10n.load({fallback:{},locales:{en:{"common.SERVER_ERROR":"An error has occured at&nbsp;connecting to&nbsp;the server. Please, try again later.",
"common.attention":"Warning!","common.confirm_email_for_support":"Для&nbsp;обращения в&nbsp;техническую поддержку вам необходимо подтвердить основной email аккаунта. Ссылку для&nbsp;подтверждения вы&nbsp;можете найти в&nbsp;вашей почте, либо отправить ее снова.",
"common.continue":"Next","common.email_confirmed":"Основной email аккаунта подтверждён","common.email_not_confirmed":"Email-адрес не&nbsp;подтвержден",
"common.send_link_to_email":"Отправить ссылку подтверждения на&nbsp;email","common.sent_mail_for_you":"Письмо с&nbsp;автоматически сгенерированным паролем и&nbsp;другой<br>важной информацией уже отправлено на&nbsp;ваш электронный адрес:",
"common.thank_you":"Спасибо, что выбрали REG.RU.","common.welcome":"Welcome!"}}}),window.l10n.load({fallback:{},locales:{ru:{"dict.Attach_file":"Прикрепить файл",
"dict.per_month":"<strong>#{value}</strong> р./мес."}}}),window.l10n.load({fallback:{},locales:{en:{"dict.Attach_file":"Attach file","dict.per_month":"<strong>$#{value}</strong>&nbsp;/mo"
}}}),window.l10n.load({fallback:{},locales:{en:{"passmeter.weak":"weak","passmeter.average":"average","passmeter.strong":"strong","passmeter.very_strong":"very strong",
"passmeter.minimum_of":"Minimum of","passmeter.characters_at_least":"characters in&nbsp;length and at&nbsp;least","passmeter.in_complexity":"% in complexity.",
"passmeter.password_strength":"Password strength","passmeter.complexity":"complexity"}}}),window.l10n.load({fallback:{},locales:{ru:{"passmeter.weak":"слабая",
"passmeter.average":"средняя","passmeter.strong":"высокая","passmeter.very_strong":"очень высокая","passmeter.minimum_of":"Минимальная длина пароля &mdash;",
"passmeter.characters_at_least":"символов со&nbsp;сложностью не&nbsp;менее","passmeter.in_complexity":"%.","passmeter.password_strength":"Надёжность пароля",
"passmeter.complexity":"сложность"}}}),this.JST=this.JST||{},this.JST.passmeter=function b(a){var b=[],c={},d,e=a||{};return b.push('<div class="b-passmeter b-passmeter_type_popover b-passmeter_pos_right"><div class="b-passmeter__title"></div><div class="b-passmeter__arrow"></div><div class="pass-meter-message"><div class="pass-meter-gauge"><div class="pass-meter-bar"></div></div><div class="pass-meter-status"></div><div class="pass-meter-unmet-len pass-meter-unmet-len_visibility_hidden"></div></div></div>'),
b.join("")},function(){var a=this,b=a._,c={},d=Array.prototype,e=Object.prototype,f=Function.prototype,g=d.push,h=d.slice,i=d.concat,j=e.toString,k=e.hasOwnProperty,l=d.forEach,m=d.map,n=d.reduce,o=d.reduceRight,p=d.filter,q=d.every,r=d.some,s=d.indexOf,t=d.lastIndexOf,u=Array.isArray,v=Object.keys,w=f.bind,x=function(a){
return a instanceof x?a:this instanceof x?void(this._wrapped=a):new x(a)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=x),
exports._=x):a._=x,x.VERSION="1.6.0";var y=x.each=x.forEach=function(a,b,d){if(null==a)return a;if(l&&a.forEach===l)a.forEach(b,d);else if(a.length===+a.length){
for(var e=0,f=a.length;f>e;e++)if(b.call(d,a[e],e,a)===c)return}else for(var g=x.keys(a),e=0,f=g.length;f>e;e++)if(b.call(d,a[g[e]],g[e],a)===c)return;return a;
};x.map=x.collect=function(a,b,c){var d=[];return null==a?d:m&&a.map===m?a.map(b,c):(y(a,function(a,e,f){d.push(b.call(c,a,e,f))}),d)};var z="Reduce of empty array with no initial value";
x.reduce=x.foldl=x.inject=function(a,b,c,d){var e=arguments.length>2;if(null==a&&(a=[]),n&&a.reduce===n)return d&&(b=x.bind(b,d)),e?a.reduce(b,c):a.reduce(b);
if(y(a,function(a,f,g){e?c=b.call(d,c,a,f,g):(c=a,e=!0)}),!e)throw new TypeError(z);return c},x.reduceRight=x.foldr=function(a,b,c,d){var e=arguments.length>2;
if(null==a&&(a=[]),o&&a.reduceRight===o)return d&&(b=x.bind(b,d)),e?a.reduceRight(b,c):a.reduceRight(b);var f=a.length;if(f!==+f){var g=x.keys(a);f=g.length;
}if(y(a,function(h,i,j){i=g?g[--f]:--f,e?c=b.call(d,c,a[i],i,j):(c=a[i],e=!0)}),!e)throw new TypeError(z);return c},x.find=x.detect=function(a,b,c){var d;
return A(a,function(a,e,f){return b.call(c,a,e,f)?(d=a,!0):void 0}),d},x.filter=x.select=function(a,b,c){var d=[];return null==a?d:p&&a.filter===p?a.filter(b,c):(y(a,function(a,e,f){
b.call(c,a,e,f)&&d.push(a)}),d)},x.reject=function(a,b,c){return x.filter(a,function(a,d,e){return!b.call(c,a,d,e)},c)},x.every=x.all=function(a,b,d){b||(b=x.identity);
var e=!0;return null==a?e:q&&a.every===q?a.every(b,d):(y(a,function(a,f,g){return(e=e&&b.call(d,a,f,g))?void 0:c}),!!e)};var A=x.some=x.any=function(a,b,d){
b||(b=x.identity);var e=!1;return null==a?e:r&&a.some===r?a.some(b,d):(y(a,function(a,f,g){return e||(e=b.call(d,a,f,g))?c:void 0}),!!e)};x.contains=x.include=function(a,b){
return null==a?!1:s&&a.indexOf===s?-1!=a.indexOf(b):A(a,function(a){return a===b})},x.invoke=function(a,b){var c=h.call(arguments,2),d=x.isFunction(b);return x.map(a,function(a){
return(d?b:a[b]).apply(a,c)})},x.pluck=function(a,b){return x.map(a,x.property(b))},x.where=function(a,b){return x.filter(a,x.matches(b))},x.findWhere=function(a,b){
return x.find(a,x.matches(b))},x.max=function(a,b,c){if(!b&&x.isArray(a)&&a[0]===+a[0]&&a.length<65535)return Math.max.apply(Math,a);var d=-(1/0),e=-(1/0);
return y(a,function(a,f,g){var h=b?b.call(c,a,f,g):a;h>e&&(d=a,e=h)}),d},x.min=function(a,b,c){if(!b&&x.isArray(a)&&a[0]===+a[0]&&a.length<65535)return Math.min.apply(Math,a);
var d=1/0,e=1/0;return y(a,function(a,f,g){var h=b?b.call(c,a,f,g):a;e>h&&(d=a,e=h)}),d},x.shuffle=function(a){var b,c=0,d=[];return y(a,function(a){b=x.random(c++),
d[c-1]=d[b],d[b]=a}),d},x.sample=function(a,b,c){return null==b||c?(a.length!==+a.length&&(a=x.values(a)),a[x.random(a.length-1)]):x.shuffle(a).slice(0,Math.max(0,b));
};var B=function(a){return null==a?x.identity:x.isFunction(a)?a:x.property(a)};x.sortBy=function(a,b,c){return b=B(b),x.pluck(x.map(a,function(a,d,e){return{
value:a,index:d,criteria:b.call(c,a,d,e)}}).sort(function(a,b){var c=a.criteria,d=b.criteria;if(c!==d){if(c>d||void 0===c)return 1;if(d>c||void 0===d)return-1;
}return a.index-b.index}),"value")};var C=function(a){return function(b,c,d){var e={};return c=B(c),y(b,function(f,g){var h=c.call(d,f,g,b);a(e,h,f)}),
e}};x.groupBy=C(function(a,b,c){x.has(a,b)?a[b].push(c):a[b]=[c]}),x.indexBy=C(function(a,b,c){a[b]=c}),x.countBy=C(function(a,b){x.has(a,b)?a[b]++:a[b]=1;
}),x.sortedIndex=function(a,b,c,d){c=B(c);for(var e=c.call(d,b),f=0,g=a.length;g>f;){var h=f+g>>>1;c.call(d,a[h])<e?f=h+1:g=h}return f},x.toArray=function(a){
return a?x.isArray(a)?h.call(a):a.length===+a.length?x.map(a,x.identity):x.values(a):[]},x.size=function(a){return null==a?0:a.length===+a.length?a.length:x.keys(a).length;
},x.first=x.head=x.take=function(a,b,c){return null!=a?null==b||c?a[0]:0>b?[]:h.call(a,0,b):void 0},x.initial=function(a,b,c){return h.call(a,0,a.length-(null==b||c?1:b));
},x.last=function(a,b,c){return null!=a?null==b||c?a[a.length-1]:h.call(a,Math.max(a.length-b,0)):void 0},x.rest=x.tail=x.drop=function(a,b,c){return h.call(a,null==b||c?1:b);
},x.compact=function(a){return x.filter(a,x.identity)};var D=function(a,b,c){return b&&x.every(a,x.isArray)?i.apply(c,a):(y(a,function(a){x.isArray(a)||x.isArguments(a)?b?g.apply(c,a):D(a,b,c):c.push(a);
}),c)};x.flatten=function(a,b){return D(a,b,[])},x.without=function(a){return x.difference(a,h.call(arguments,1))},x.partition=function(a,b){var c=[],d=[];
return y(a,function(a){(b(a)?c:d).push(a)}),[c,d]},x.uniq=x.unique=function(a,b,c,d){x.isFunction(b)&&(d=c,c=b,b=!1);var e=c?x.map(a,c,d):a,f=[],g=[];return y(e,function(c,d){
(b?d&&g[g.length-1]===c:x.contains(g,c))||(g.push(c),f.push(a[d]))}),f},x.union=function(){return x.uniq(x.flatten(arguments,!0))},x.intersection=function(a){
var b=h.call(arguments,1);return x.filter(x.uniq(a),function(a){return x.every(b,function(b){return x.contains(b,a)})})},x.difference=function(a){var b=i.apply(d,h.call(arguments,1));
return x.filter(a,function(a){return!x.contains(b,a)})},x.zip=function(){for(var a=x.max(x.pluck(arguments,"length").concat(0)),b=new Array(a),c=0;a>c;c++)b[c]=x.pluck(arguments,""+c);
return b},x.object=function(a,b){if(null==a)return{};for(var c={},d=0,e=a.length;e>d;d++)b?c[a[d]]=b[d]:c[a[d][0]]=a[d][1];return c},x.indexOf=function(a,b,c){
if(null==a)return-1;var d=0,e=a.length;if(c){if("number"!=typeof c)return d=x.sortedIndex(a,b),a[d]===b?d:-1;d=0>c?Math.max(0,e+c):c}if(s&&a.indexOf===s)return a.indexOf(b,c);
for(;e>d;d++)if(a[d]===b)return d;return-1},x.lastIndexOf=function(a,b,c){if(null==a)return-1;var d=null!=c;if(t&&a.lastIndexOf===t)return d?a.lastIndexOf(b,c):a.lastIndexOf(b);
for(var e=d?c:a.length;e--;)if(a[e]===b)return e;return-1},x.range=function(a,b,c){arguments.length<=1&&(b=a||0,a=0),c=arguments[2]||1;for(var d=Math.max(Math.ceil((b-a)/c),0),e=0,f=new Array(d);d>e;)f[e++]=a,
a+=c;return f};var E=function(){};x.bind=function(a,b){var c,d;if(w&&a.bind===w)return w.apply(a,h.call(arguments,1));if(!x.isFunction(a))throw new TypeError;
return c=h.call(arguments,2),d=function(){if(!(this instanceof d))return a.apply(b,c.concat(h.call(arguments)));E.prototype=a.prototype;var e=new E;E.prototype=null;
var f=a.apply(e,c.concat(h.call(arguments)));return Object(f)===f?f:e}},x.partial=function(a){var b=h.call(arguments,1);return function(){for(var c=0,d=b.slice(),e=0,f=d.length;f>e;e++)d[e]===x&&(d[e]=arguments[c++]);
for(;c<arguments.length;)d.push(arguments[c++]);return a.apply(this,d)}},x.bindAll=function(a){var b=h.call(arguments,1);if(0===b.length)throw new Error("bindAll must be passed function names");
return y(b,function(b){a[b]=x.bind(a[b],a)}),a},x.memoize=function(a,b){var c={};return b||(b=x.identity),function(){var d=b.apply(this,arguments);return x.has(c,d)?c[d]:c[d]=a.apply(this,arguments);
}},x.delay=function(a,b){var c=h.call(arguments,2);return setTimeout(function(){return a.apply(null,c)},b)},x.defer=function(a){return x.delay.apply(x,[a,1].concat(h.call(arguments,1)));
},x.throttle=function(a,b,c){var d,e,f,g=null,h=0;c||(c={});var i=function(){h=c.leading===!1?0:x.now(),g=null,f=a.apply(d,e),d=e=null};return function(){
var j=x.now();h||c.leading!==!1||(h=j);var k=b-(j-h);return d=this,e=arguments,0>=k?(clearTimeout(g),g=null,h=j,f=a.apply(d,e),d=e=null):g||c.trailing===!1||(g=setTimeout(i,k)),
f}},x.debounce=function(a,b,c){var d,e,f,g,h,i=function(){var j=x.now()-g;b>j?d=setTimeout(i,b-j):(d=null,c||(h=a.apply(f,e),f=e=null))};return function(){
f=this,e=arguments,g=x.now();var j=c&&!d;return d||(d=setTimeout(i,b)),j&&(h=a.apply(f,e),f=e=null),h}},x.once=function(a){var b=!1,c;return function(){
return b?c:(b=!0,c=a.apply(this,arguments),a=null,c)}},x.wrap=function(a,b){return x.partial(b,a)},x.compose=function(){var a=arguments;return function(){
for(var b=arguments,c=a.length-1;c>=0;c--)b=[a[c].apply(this,b)];return b[0]}},x.after=function(a,b){return function(){return--a<1?b.apply(this,arguments):void 0;
}},x.keys=function(a){if(!x.isObject(a))return[];if(v)return v(a);var b=[];for(var c in a)x.has(a,c)&&b.push(c);return b},x.values=function(a){for(var b=x.keys(a),c=b.length,d=new Array(c),e=0;c>e;e++)d[e]=a[b[e]];
return d},x.pairs=function(a){for(var b=x.keys(a),c=b.length,d=new Array(c),e=0;c>e;e++)d[e]=[b[e],a[b[e]]];return d},x.invert=function(a){for(var b={},c=x.keys(a),d=0,e=c.length;e>d;d++)b[a[c[d]]]=c[d];
return b},x.functions=x.methods=function(a){var b=[];for(var c in a)x.isFunction(a[c])&&b.push(c);return b.sort()},x.extend=function(a){return y(h.call(arguments,1),function(b){
if(b)for(var c in b)a[c]=b[c]}),a},x.pick=function(a){var b={},c=i.apply(d,h.call(arguments,1));return y(c,function(c){c in a&&(b[c]=a[c])}),b},x.omit=function(a){
var b={},c=i.apply(d,h.call(arguments,1));for(var e in a)x.contains(c,e)||(b[e]=a[e]);return b},x.defaults=function(a){return y(h.call(arguments,1),function(b){
if(b)for(var c in b)void 0===a[c]&&(a[c]=b[c])}),a},x.clone=function(a){return x.isObject(a)?x.isArray(a)?a.slice():x.extend({},a):a},x.tap=function(a,b){
return b(a),a};var F=function(a,b,c,d){if(a===b)return 0!==a||1/a==1/b;if(null==a||null==b)return a===b;a instanceof x&&(a=a._wrapped),b instanceof x&&(b=b._wrapped);
var e=j.call(a);if(e!=j.call(b))return!1;switch(e){case"[object String]":return a==String(b);case"[object Number]":return a!=+a?b!=+b:0==a?1/a==1/b:a==+b;
case"[object Date]":case"[object Boolean]":return+a==+b;case"[object RegExp]":return a.source==b.source&&a.global==b.global&&a.multiline==b.multiline&&a.ignoreCase==b.ignoreCase;
}if("object"!=typeof a||"object"!=typeof b)return!1;for(var f=c.length;f--;)if(c[f]==a)return d[f]==b;var g=a.constructor,h=b.constructor;if(g!==h&&!(x.isFunction(g)&&g instanceof g&&x.isFunction(h)&&h instanceof h)&&"constructor"in a&&"constructor"in b)return!1;
c.push(a),d.push(b);var i=0,k=!0;if("[object Array]"==e){if(i=a.length,k=i==b.length)for(;i--&&(k=F(a[i],b[i],c,d)););}else{for(var l in a)if(x.has(a,l)&&(i++,
!(k=x.has(b,l)&&F(a[l],b[l],c,d))))break;if(k){for(l in b)if(x.has(b,l)&&!i--)break;k=!i}}return c.pop(),d.pop(),k};x.isEqual=function(a,b){return F(a,b,[],[]);
},x.isEmpty=function(a){if(null==a)return!0;if(x.isArray(a)||x.isString(a))return 0===a.length;for(var b in a)if(x.has(a,b))return!1;return!0},x.isElement=function(a){
return!(!a||1!==a.nodeType)},x.isArray=u||function(a){return"[object Array]"==j.call(a)},x.isObject=function(a){return a===Object(a)},y(["Arguments","Function","String","Number","Date","RegExp"],function(a){
x["is"+a]=function(b){return j.call(b)=="[object "+a+"]"}}),x.isArguments(arguments)||(x.isArguments=function(a){return!(!a||!x.has(a,"callee"))}),"function"!=typeof/./&&(x.isFunction=function(a){
return"function"==typeof a}),x.isFinite=function(a){return isFinite(a)&&!isNaN(parseFloat(a))},x.isNaN=function(a){return x.isNumber(a)&&a!=+a},x.isBoolean=function(a){
return a===!0||a===!1||"[object Boolean]"==j.call(a)},x.isNull=function(a){return null===a},x.isUndefined=function(a){return void 0===a},x.has=function(a,b){
return k.call(a,b)},x.noConflict=function(){return a._=b,this},x.identity=function(a){return a},x.constant=function(a){return function(){return a}},x.property=function(a){
return function(b){return b[a]}},x.matches=function(a){return function(b){if(b===a)return!0;for(var c in a)if(a[c]!==b[c])return!1;return!0}},x.times=function(a,b,c){
for(var d=Array(Math.max(0,a)),e=0;a>e;e++)d[e]=b.call(c,e);return d},x.random=function(a,b){return null==b&&(b=a,a=0),a+Math.floor(Math.random()*(b-a+1));
},x.now=Date.now||function(){return(new Date).getTime()};var G={escape:{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;"}};G.unescape=x.invert(G.escape);
var H={escape:new RegExp("["+x.keys(G.escape).join("")+"]","g"),unescape:new RegExp("("+x.keys(G.unescape).join("|")+")","g")};x.each(["escape","unescape"],function(a){
x[a]=function(b){return null==b?"":(""+b).replace(H[a],function(b){return G[a][b]})}}),x.result=function(a,b){if(null!=a){var c=a[b];return x.isFunction(c)?c.call(a):c;
}},x.mixin=function(a){y(x.functions(a),function(b){var c=x[b]=a[b];x.prototype[b]=function(){var a=[this._wrapped];return g.apply(a,arguments),M.call(this,c.apply(x,a));
}})};var I=0;x.uniqueId=function(a){var b=++I+"";return a?a+b:b},x.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g
};var J=/(.)^/,K={"'":"'","\\":"\\","\r":"r","\n":"n","	":"t","\u2028":"u2028","\u2029":"u2029"},L=/\\|'|\r|\n|\t|\u2028|\u2029/g;x.template=function(a,b,c){
var d;c=x.defaults({},c,x.templateSettings);var e=new RegExp([(c.escape||J).source,(c.interpolate||J).source,(c.evaluate||J).source].join("|")+"|$","g"),f=0,g="__p+='";
a.replace(e,function(b,c,d,e,h){return g+=a.slice(f,h).replace(L,function(a){return"\\"+K[a]}),c&&(g+="'+\n((__t=("+c+"))==null?'':_.escape(__t))+\n'"),
d&&(g+="'+\n((__t=("+d+"))==null?'':__t)+\n'"),e&&(g+="';\n"+e+"\n__p+='"),f=h+b.length,b}),g+="';\n",c.variable||(g="with(obj||{}){\n"+g+"}\n"),g="var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n"+g+"return __p;\n";
try{d=new Function(c.variable||"obj","_",g)}catch(h){throw h.source=g,h}if(b)return d(b,x);var i=function(a){return d.call(this,a,x)};return i.source="function("+(c.variable||"obj")+"){\n"+g+"}",
i},x.chain=function(a){return x(a).chain()};var M=function(a){return this._chain?x(a).chain():a};x.mixin(x),y(["pop","push","reverse","shift","sort","splice","unshift"],function(a){
var b=d[a];x.prototype[a]=function(){var c=this._wrapped;return b.apply(c,arguments),"shift"!=a&&"splice"!=a||0!==c.length||delete c[0],M.call(this,c)};
}),y(["concat","join","slice"],function(a){var b=d[a];x.prototype[a]=function(){return M.call(this,b.apply(this._wrapped,arguments))}}),x.extend(x.prototype,{
chain:function(){return this._chain=!0,this},value:function(){return this._wrapped}}),"function"==typeof define&&define.amd&&define("underscore",[],function(){
return x})}.call(this),function(a){var b={visible:{}},c={ignore:[".ui-datepicker",".ui-datepicker-next",".ui-datepicker-next .ui-icon",".ui-datepicker-prev",".ui-datepicker-prev .ui-icon",".ui-datepicker-current",".message_box_block_bg",".message_box_to_hide",".message_box_to_hide *",".b-live-tooltip",".b-dialog",".b-dialog *"],
dontIgnore:[]},d=0,e=function(c,d,e){var g;if(c.data("hideOnOuterClick")?(g=b[c.data("hideOnOuterClick")],g.settings=_.extend(g.settings,d)):(g=new i(c),
b[g.ID]=g,c.data("hideOnOuterClick",g.ID),g.settings=_.extend(g.settings,d),g.$ignore=a(g.settings.ignore.join(", ")).addClass("i-hooc__ignore_id_"+g.ID),
g.$dontIgnore=a(g.settings.dontIgnore.join(", ")).addClass("i-hooc__dont-ignore_id_"+g.ID)),e){f(g,e);var h=a(e.target);h.add(h.parents("a")).addClass("i-hooc__ignore_id_"+g.ID);
}return g},f=function(b,c){b._ancestors||null===b._ancestors||(a(c.target).parents(".i-hooc__popup").each(function(){"undefined"==typeof b._ancestors&&(b._ancestors={});
for(var c=a(this).attr("class").match(/i-hooc__popup_id_\d+/g),d=0,e=c.length;e>d;d++)c[d]!==b.ID&&($ancestor=a("."+c[d]),b._ancestors=_.extend(b._ancestors,$ancestor.hooc("get")._ancestors),
b._ancestors[1*c[d].replace(/[^\d]/g,"")]=d)}),"undefined"==typeof b._ancestors&&(b._ancestors=null))},g=function(a,c){var d,e,g,h={};for(var i in b.visible)if(g=b[i],
e=a,d=!0,g.$popup.hasClass("i-hooc__popup_visible_false"))delete b.visible[i];else{if(e.hasClass("i-hooc__popup_id_"+i)||e.closest(".i-hooc__popup_id_"+i).length)d=!1,
(e.hasClass("i-hooc__dont-ignore_id_"+i)||e.closest(".i-hooc__dont-ignore_id_"+i).length)&&(d=!0);else do{if(e.hasClass("i-hooc__ignore_id_"+i)||e.closest(".i-hooc__ignore_id_"+i).length){
d=!1;break}e=e.parent()}while(e.length);if(d&&(h[i]=i),c&&f(g,c),g.settings.keepAncestors&&g._ancestors)for(var j in h)j in g._ancestors&&delete h[j]}for(var j in h)b[j].hide(c);
},h=function(b){var d=b.handler;b.handler=function(b){if(b.target!=window&&b.target!=document){var e=!1,f=a(b.target);if("hooc"in b&&(e=!0),!e)for(var h=0,i=c.ignore.length;i>h;h++)if(f.is(c.ignore[h])){
e=!0;break}e||(b.hooc=!0,g(f,b))}return d.apply(this,arguments)}},i=function(b){this.ID=++d,this.settings={ifhide:function(){return!0},onhide:function(){},
onshow:function(){},ignore:c.ignore,dontIgnore:c.ignore,hide:function(){a(this).hide()},show:function(){a(this).show()},keepAncestors:!0},this.$popup=a(b).addClass("i-hooc__popup").addClass("i-hooc__popup_id_"+this.ID);
};i.prototype.hide=function(a){this.settings.ifhide(this.$popup)!==!1&&(this.settings.hide.apply(this.$popup),this.$popup.removeClass("i-hooc__popup_visible_true").addClass("i-hooc__popup_visible_false"),
this.settings.onhide.apply(this.$popup,[a]),delete b.visible[this.ID])},i.prototype.show=function(a){this.settings.show.apply(this.$popup),this.$popup.addClass("i-hooc__popup_visible_true").removeClass("i-hooc__popup_visible_false"),
this.settings.onshow.apply(this.$popup),b.visible[this.ID]=this},i.prototype.toggle=function(a){this.ID in b.visible?this.hide():this.show()},a.event.special.clickOriginal=a.event.special.click,
a.event.special.click={add:h},a.event.special.focusOriginal=a.event.special.focus,a.event.special.focus={add:h},a.event.special.touchstartOriginal=a.event.special.touchstart,
a.event.special.touchstart={add:h},a.event.special.touchendOriginal=a.event.special.touchend,a.event.special.touchend={add:h},a.fn.hideOnOuterClick=function(){
var b=null,d={},f=null,g="init",h=[],i,j,k;for(j=0;j<arguments.length;j++)"string"==typeof arguments[j]?"init"==g?g=arguments[j]:h=arguments[j].split(","):"function"==typeof arguments[j]?f=arguments[j]:"object"==typeof arguments[j]&&(arguments[j]instanceof Array?h=arguments[j]:"currentTarget"in arguments[j]?b=arguments[j]:d=arguments[j]);
if(b&&stopEvent(b),"function"==typeof f&&(d.onhide=f),h=_.map(h,function(a){return a.replace(/(^\s+|\s+$)/g,"")}),!(g.indexOf(".")>0)){if("get"==g){var l=this.eq(0);
return i=e(l,d,b)}return this.each(function(){switch(i=e(a(this),d,b),g){case"set":break;case"hide":i.hide();break;case"toggle":i.toggle();break;case"init":
case"show":default:i.show()}})}switch(g){case"ignore.add":for(var j=0,k=h.length;k>j;j++)c.ignore.push(h[j]);c.ignore=_.uniq(c.ignore);break;case"ignore.remove":
for(j=0,k=h.length;k>j;j++)for(var m=0,n=c.ignore.legnth;n>m;m++)if(h[j]===c.ignore[m]){_default.ignore[m]=null;break}c.ignore=_.compact(c.ignore)}},a.fn.hooc=a.fn.hideOnOuterClick,
a(function(){a(document).on("click touchstart touchend",function(a){})}),window._layers=b}(jQuery),$(function(){var a=800,b=window.bPopupInit=function(b){
"undefined"==typeof b&&(b=$(".b-popup")),b.each(function(){var b=$(this);$(this).hooc("set",{hide:function(){a--,b.hide()},show:function(){a++;var c=0;!$(".b-menu").length||b.hasClass("b-popup_modal")||b.hasClass("b-popup_overlayed")||(c=$(".b-menu").outerHeight()+$(".b-menu").offset().top),
b.show().css({left:"50%",top:Math.max(c,$(window).scrollTop()+Math.max(0,($(window).height()-b.outerHeight())/2)),margin:"0 0 50px -"+Math.round(b.outerWidth()/2)+"px",
zIndex:a}).find(".b-popup__fade").show()}})})};b(),$(document).on("click",".b-popup__trigger-open",function(a){var b=$(this),c=b.attr("href"),d=$(/^#/.test(c)?c:b.attr("rel"));
return d.hooc("toggle",a),!1}).on("click",".b-popup__fade",function(a){var b=$(a.target).closest(".b-popup");b.hasClass("b-popup_modal")||b.hooc("hide");
}).on("click",".b-popup__trigger-close",function(a){var b=$(a.target).closest(".b-popup");return b.hooc("hide",a),!1}).on("keyup",function(a){var b=a.which;
if(27==b||13==b){var c=$(".b-popup.i-hooc__popup_visible_true"),d;if(c.length)if(c.each(function(){d?1*$(this).css("zIndex")>1*d.css("zIndex")&&(d=$(this)):d=$(this);
}),27==b)d.hooc("hide");else if(13==b&&"TEXTAREA"!==a.target.nodeName&&"INPUT"!==a.target.nodeName){var e=$(".b-button_color_primary",d);1==e.length&&e[0].click();
}}}),setTimeout(function(){$(".b-popup_open_auto").hooc("show")},100)}),function(){window.Site.App.Views.Dialog=function(){function a(a,b){this.message=a,
this.options=b,this.$view=$(this._generateContent()),$(".b-dialog__actions",this.$view).append(this._generateButtons()),$("body").append(this.$view),this._bindDefaultHadlers();
}return a.prototype._generateContent=function(){var a,b;return a=new Date,b=_.extend(this.options,{id:"dialog_"+a.getTime(),message:this.message,modal:!0
}),JST["b-dialog"](b)},a.prototype._generateButtons=function(){var a,b,c,d,e,f;for(e=this.options.buttons,f=[],c=0,d=e.length;d>c;c++)b=e[c],a=$(JST["b-button"](b)),
b.handler&&a.on("click",$.proxy(b.handler,this)),f.push(a);return f},a.prototype._bindDefaultHadlers=function(){return this.$view.find(".b-popup__trigger-close").one("click",$.proxy(function(a){
return this.options.keymap&&this.options.keymap.close?this.options.keymap.close.apply(this):this.close()},this)),this.$view.on("dialog:keyup",$.proxy(function(a,b){
return this.options.keymap&&this.options.keymap[b]?this.options.keymap[b].apply(this):void 0},this))},a.prototype.open=function(){var a,b;return b=parseInt(this.$view.outerWidth()/2,10),
a=this.$view,a.addClass("b-popup_visible_true").css({margin:"0px 0px 0px -"+b+"px",top:"160px",left:"50%"}).find(".b-popup__fade").show(),setTimeout(function(){
return a.focus()},1),this},a.prototype.close=function(){return this.$view.fadeOut("fast",function(){return $(this).css({margin:"0px",top:"-1000px",left:"-1000px"
})}).removeClass("b-popup_visible_true"),this.destroy()},a.prototype.destroy=function(){return this.$view.off().remove(),this},a}(),window.glamor_alert=function(a,b,c){
var d,e;return d=_.extend({ok:function(){return this.close()}},b),e=new window.Site.App.Views.Dialog(a,{title:c||(ru?"ВНИМАНИЕ":"Important"),keymap:{close:d.ok,
esc:d.ok,enter:d.ok},buttons:[{text:"OK",handler:d.ok}]}),e.open()},window.glamor_confirm=function(a,b,c){var d,e;return d=_.extend({ok:function(){return this.close();
},cancel:function(){return this.close()}},b),e=new window.Site.App.Views.Dialog(a,{title:(null!=c?c.title:void 0)||(ru?"ПОДТВЕРЖДЕНИЕ":"CONFIRMATION"),
keymap:{close:d.cancel,esc:d.cancel,enter:d.ok},buttons:[{text:(null!=c?c.okText:void 0)||"OK",handler:d.ok},{text:(null!=c?c.cancelText:void 0)||(ru?"Отмена":"Cancel"),
color:"important",handler:d.cancel}]}),e.open()},window.glamor_confirm_promise=function(a,b){var c,d;return d=$.Deferred(),c={ok:function(){return this.close(),
d.resolve()},cancel:function(){return this.close(),d.reject()}},glamor_confirm(a,c,b),d.promise()},$(function(){return $(document).on("keyup",function(a){
var b,c,d;if(d=a.which,c=void 0,(27===d||13===d)&&(b=$(".b-dialog:visible"),b.length)){if(b.each(function(){return c?1*$(this).css("zIndex")>1*c.css("zIndex")?c=$(this):void 0:c=$(this);
}),27===d)return c.trigger("dialog:keyup",["esc"]);if(13===d&&"TEXTAREA"!==a.target.nodeName&&"INPUT"!==a.target.nodeName)return c.trigger("dialog:keyup",["enter"]);
}})})}.call(this),function(a){var b=0,c;a.getScrollbarWidth=function(){if(!b)if(c){var d=a('<textarea cols="10" rows="2"></textarea>').css({position:"absolute",
top:-1e3,left:-1e3}).appendTo("body"),e=a('<textarea cols="10" rows="2" style="overflow: hidden;"></textarea>').css({position:"absolute",top:-1e3,left:-1e3
}).appendTo("body");b=d.width()-e.width(),d.add(e).remove()}else{var f=a("<div />").css({width:100,height:100,overflow:"auto",position:"absolute",top:-1e3,
left:-1e3}).prependTo("body").append("<div />").find("div").css({width:"100%",height:200});b=100-f.width(),f.parent().remove()}return b}}(jQuery),function(a){
function b(b,c){return b.data("value")===c?b:b.siblings().filter(function(){return a(this).data("value")===c})}function c(a){var b=a.data();return b&&b.source?b.source:a.html();
}var d=function(b){var d=this;return a.extend(this,b),this.$ddList=a(".b-dropdown__list-wrapper",d.$dd),this.$ddCurrent=a(".b-dropdown__current-text",d.$dd),
this.init=function(){var b=d.$dd,c=d.$select,e=d.ddListWidth;a("option",c).length>7&&(e+=a.getScrollbarWidth()),b.width(e),c.data("idropdown",d).before(b).addClass("b-dropdown_visibility_hidden"),
d.isHidden&&b.hide(),c.attr("disabled")&&b.addClass("b-dropdown_state_disabled"),b.width()<e&&d.$ddList.width(e),b.on("click.dropdown",function(a){return d.openDropdown.apply(this,[a]),
!1}),b.on("click.dropdown",".b-dropdown__list-item",function(b){return a(this).hasClass("b-dropdown__list-item_state_disabled")||d.selectItem.apply(this,[b]),
!1}),c.on("change.dropdown",function(a){c.attr("disabled")?b.addClass("b-dropdown_state_disabled"):b.removeClass("b-dropdown_state_disabled"),d.onChange.apply(this,[a]);
}),c.on("focus.dropdown",function(a){d.openDropdown.apply(b,[a])})},this.openDropdown=function(b){var c=a(this);return c.hasClass("b-dropdown_state_disabled")?!1:(d.$ddList.css({
top:c.outerHeight()}).hooc("toggle",function(){c.closest(".b-dropdown").css("zIndex",1)},b),void c.css("zIndex",d.$ddList.is(":visible")?"11":"1"))},this.onChange=function(b){
var e=a(":selected",a(this));d.$ddCurrent.html(c(e)),d.$ddList.hooc("hide",b),d.$dd.css("zIndex","1")},this.selectItem=function(b){d.$select.val(a(this).data("value")).change();
},this},e={add:function(b){var c=a(this).data("idropdown"),d=c.$select.get(0),e=c.$dd,f=a.extend(b.data,{value:b.value}),g=a('<li class="b-dropdown__list-item"></li>').html(b.text).data(f),h=document.createElement("option"),i=0===b.position?0:b.position||-1;
if(h.text=b.text,h.value=b.value,h.data=b.data,b.disabled&&(g.addClass("b-dropdown__list-item_state_disabled"),h.disabled="disabled"),0>i){a(".b-dropdown__list",e).children(".b-dropdown__list-item").eq(i).after(g);
try{d.add(h,d.options[null])}catch(j){d.add(h)}}else{a(".b-dropdown__list",e).children(".b-dropdown__list-item").eq(i).before(g);try{d.add(h,d.options[i]);
}catch(j){d.add(h)}}b.selected&&!b.disabled&&a(d).iDropdown("selected",{value:b.value})},change:function(d,e){var f=a(this).data("idropdown"),g=f.$select.get(0),h=g.options[d],i=a(h),j=f.$dd,k=b(a(".b-dropdown__list",j).children(".b-dropdown__list-item").eq(d),h.value),l;
e=a.extend({data:i.data(),text:c(i),value:h.value,disabled:h.disabled},e),l=a.extend(e.data||{},{value:e.value}),k.html(e.text).data(l),h.text=e.text,h.value=e.value,
h.data=e.data,e.disabled?(k.addClass("b-dropdown__list-item_state_disabled"),h.disabled="disabled"):(k.removeClass("b-dropdown__list-item_state_disabled"),
h.disabled=!1),e.selected&&!e.disabled&&a(g).iDropdown("selected",{position:d})},remove:function(c){var d=a(this).data("idropdown"),e=d.$select.get(0),f=e.options[c],g=d.$dd,h=b(a(".b-dropdown__list",g).children(".b-dropdown__list-item").eq(c),f.value);
h.remove(),e.remove(c),a(e).iDropdown("selected",{position:0})},selected:function(b){var c=a(this).data("idropdown"),d=c.$select.get(0);"undefined"!=typeof b.value?a(d).val(b.value).change():"undefined"!=typeof b.position&&a(d).val(d.options[b.position].value).change();
},rebuild:function(){var b=a(this).data("idropdown"),c=b.$select.get(0),d=b.$dd;d.remove(),a(this).removeData("idropdown").removeClass("b-dropdown_visibility_hidden"),
b.$select.iDropdown()},disable:function(){a(this).each(function(){var b=a(this).data("idropdown");b.$select.attr("disabled","disabled"),b.$dd.addClass("b-dropdown_state_disabled");
})},enable:function(){a(this).each(function(){var b=a(this).data("idropdown");b.$select.removeAttr("disabled"),b.$dd.removeClass("b-dropdown_state_disabled");
})}};a.fn.iDropdown=function(b){function f(b,c){var d=a('<div class="b-dropdown__test-wrapper"></div>'),e=[],f;for(f=0;c>f;f++)b[f].$dd=g(b[f]),d.append(b[f].$dd.clone());
for(a("body").append(d),e=a.makeArray(a(".b-dropdown",".b-dropdown__test-wrapper"));c--;)b[c].ddListWidth=parseInt(a(e[c]).find(".b-dropdown__list-wrapper").width(),10);
d.remove(),e.length=0}function g(b){var d=a('<div class="b-dropdown"></div>').addClass(b.extClass),e=a('<div class="b-dropdown__current"><span class="b-dropdown__current-button"></span><div class="b-dropdown__current-text"></div></div>'),f=a('<div class="b-dropdown__list-wrapper"><ul class="b-dropdown__list"></ul></div>'),g=b.$select.find("[selected]");
d.attr("data-name",b.$select.attr("name")),g.length||(g=b.$select.find("option:eq(0)")),b.$select.attr("disabled")&&d.addClass("b-dropdown_state_disabled"),
a("option",b.$select).each(function(){var b=a.extend(a(this).data(),{value:a(this).attr("value")}),d="b-dropdown__list-item";a(this).attr("disabled")&&(d+=" b-dropdown__list-item_state_disabled"),
a(this).attr("class")&&(d+=" "+a(this).attr("class")),a('<li class="'+d+'"></li>').html(c(a(this))).data(b).appendTo(a(".b-dropdown__list",f))});var h=c(g);
return a(".b-dropdown__current-text",e).html(h),d.append(e,f),d}function h(a){dd=new d(a),dd.init()}if(e[b]&&a(this).data("idropdown"))e[b].apply(this,[].slice.call(arguments,1));else if("object"==typeof b||!b){
var i=[],j;if(this.each(function(){a(this).is("select")&&a("option",a(this)).length&&i.push({$select:a(this),isHidden:"none"===a(this).css("display")?1:0,
ddListWidth:0,html:"",extClass:a(this).attr("class").replace("i-dropdown","")})}),j=i.length,f(i,j),50>j)for(;j--;)h(i[j]);else for(;j--;)!function(a){
setTimeout(function(){h(i[a])},0)}(j)}return this},a(function(){a(".i-dropdown").iDropdown()})}(jQuery),function(a){a.fn.faqBlock=function(){return this.each(function(){
a(this).find(".b-faq-block__toggle-addon").on("click",function(){var b=a(this).closest(".b-faq-block").find(".b-faq-block__addon");return b.length&&(b.toggleClass("b-faq-block__addon_state_opened"),
a(this).text(b.is(":visible")?"Скрыть":"Показать полностью")),!1})}),this}}(jQuery),$(function(){$(".b-faq-block").faqBlock()}),$(document).ready(function(){
var a=$("select.b-footer__currency");$(".b-page__footer-down-content").css({paddingBottom:$(".b-footer").outerHeight()}),$(".b-footer").css({marginTop:-1*$(".b-footer").outerHeight()
});var b=window.location.protocol+"//"+window.location.host,c=window.location.hostname.substr(window.location.hostname.lastIndexOf(".")+1),d="";window.location.search.length||(b+=window.location.pathname),
b+=window.location.hash,a.length&&$.fn.iDropdown&&($("option",a).each(function(){var a=$(this).data("lang");a==lang?this.value=d=b:this.value=b.replace("."+c,"."+this.value);
}),a.iDropdown("rebuild").on("change",function(){this.value!==d&&(window.location=this.value)}))}),Site.App.Models.SiteSearch=Backbone.Model.extend({defaults:{
query:"",category:""},initialize:function(){this.on("invalid",this.showError,this)},validate:function(a){return a.query?void 0:"не заполнено поле!"},showError:function(a,b){}
}),Site.App.Views.SiteSearchFooter=Backbone.View.extend({el:".b-footer-search",initialize:function(){this.render()},render:function(){var a=new Site.App.Collections.SiteSearchCategories(siteSearchCategoriesList);
this.siteSearchCategoriesFooterView=new Site.App.Views.SiteSearchCategoriesFooter({collection:a}),this.$(".b-footer-search__categories-wrapper").remove(),
this.$(".b-button").before(this.siteSearchCategoriesFooterView.render().el)},events:{"focusin .b-footer-search__input":"showCategories",submit:"updateQuery"
},showCategories:function(a){var b=this.$el;b.addClass("b-footer-search_state_open"),this.siteSearchCategoriesFooterView.$el.hooc(a,{hide:function(){b.removeClass("b-footer-search_state_open");
}})},updateQuery:function(a){var b=this.$(".b-footer-search__input").val(),c=this.$(".b-footer-search__categories input:checked").val();this.model.set({
query:b,category:c},{validate:!0}),this.submitForm(a)},submitForm:function(a){this.model.validationError&&a.preventDefault()}}),Site.App.Models.SiteSearchCategory=Backbone.Model.extend({}),
Site.App.Views.SiteSearchFooterCategory=Backbone.View.extend({tagName:"label",className:"b-footer-search__category-label",template:_.template('<input type="radio" name="categories" value="<%= value %>" class="b-footer-search__category-input"><%= title %>'),
initilize:function(){this.render()},render:function(){return this.$el.html(this.template(this.model.toJSON())),this}}),Site.App.Collections.SiteSearchCategories=Backbone.Collection.extend({
model:Site.App.Models.SiteSearchCategory}),Site.App.Views.SiteSearchCategoriesFooter=Backbone.View.extend({tagName:"span",className:"b-footer-search__categories-wrapper",
template:_.template('        <span class="b-footer-search__trigger">            <span class="b-footer-search__selected"></span>            <i class="b-triangle"></i>        </span>        <span class="b-footer-search__categories"></span>    '),
initilize:function(){this.render()},render:function(){return this.$el.html(this.template()),this.$categories=this.$(".b-footer-search__categories"),this.collection.each(function(a){
var b=new Site.App.Views.SiteSearchFooterCategory({model:a});this.$categories.append(b.render().el)},this),this.$categories.find("input[value=all]").attr("checked","checked").trigger("change"),
this},events:{"click .b-footer-search__trigger":"showCategoriesList","change .b-footer-search__category-input":"selectCategory"},showCategoriesList:function(a){
var b=$(a.currentTarget),c=b.position();return this.$categories.css({display:"block",left:c.left,top:c.top+b.height()-5}).hooc(a),!1},selectCategory:function(a){
var b=$(a.currentTarget);b.attr("checked")&&(this.$(".b-footer-search__selected").text(b.parent().text()),this.$categories.hooc("hide"))}});var siteSearchCategoriesList=[{
value:"all",title:ru?"Весь сайт":"All site"},{value:"domains",title:ru?"Домены":"Domains"},{value:"billing",title:ru?"Финансовые вопросы":"Billing"},{value:"hosting",
title:ru?"Хостинг":"Hosting"},{value:"vps",title:"VPS"},{value:"newsandevents",title:ru?"Новости и мероприятия":"News and events"},{value:"moneywithus",
title:ru?"Заработок с Reg.ru":"Earnings &amp; Reg.ru"},{value:"api",title:"API"},{value:"other",title:ru?"Доп. услуги":"Additionals"}];$(function(){var a=new Site.App.Models.SiteSearch,b=new Site.App.Views.SiteSearchFooter({
model:a})}),Site.App.Models.FormHeader=Backbone.Model.extend({defaults:{query:"",action:"check"},initialize:function(){this.on("invalid",this.showError,this);
},validate:function(a,b){return a.query||"whois"==a.action?"":"не заполнено поле!"},showError:function(a,b){}}),Site.App.Views.FormHeader=Backbone.View.extend({
el:".b-header__form .b-form-compact",initialize:function(){},events:{"click button[name = check]":"actionCheck","click button[name = whois]":"actionWhois"
},actionCheck:function(a){return do_joke(this.$("input[name = query]").val())?(this.model.set("action","check"),void this.updateQuery().submitForm(a)):!1;
},actionWhois:function(a){return do_joke(this.$("input[name = query]").val())?(this.model.set("action","whois"),this.$el.append('<input type="hidden" name="whois" value="1" />'),
void this.updateQuery().submitForm(a)):!1},updateQuery:function(){var a=this.$("input[name = query]").val();return this.model.set("query",a,{validate:!0
}),this},submitForm:function(a){"whois"!=this.model.get("action")||this.model.get("query")||(a.preventDefault(),document.location=REGRU.site_url_prefix_main+"/whois/"),
"check"!=this.model.get("action")||this.model.get("query")||(a.preventDefault(),document.location=REGRU.site_url_prefix_main+"/domain/new/")}}),$(function(){
var a=new Site.App.Models.FormHeader,b=new Site.App.Views.FormHeader({model:a});$(".b-header__popup-trigger").click(function(a){var b=$(this),c=$(b.data("popup")),d=c.find(".b-form-compact__query"),e=d.val();
return"a"===a.target.tagName.toLowerCase()?!0:(c.hooc("show",a,{show:function(){c.show().css({left:b.offset().left+b.outerWidth()-c.outerWidth(),top:b.offset().top+b.outerHeight()+5
})}}),d.focus().val("").val(e),!1)})}),$(function(){$(".i-noindex-comment").each(function(){$(this).contents().filter(function(){return 8==this.nodeType;
}).each(function(){$(this).replaceWith(this.nodeValue.replace(/--\|>/g,"-->").replace("<noindex>","<!--noindex-->").replace("</noindex>","<!--/noindex-->"));
})})}),$(function(){$(".b-input__wrapper").each(function(){var a=$("input",this),b=$(".b-input__clear",this);b.length&&(a.on("keyup change",function(){
""!==$(this).val()?b.show():b.hide()}),b.on("click",function(){return a.val("").change(),!1}),!a.val()&&b.hide())})}),function(a){function b(a){return a.match(/(?:^|&)(expanders=[^&]+)/g);
}function c(a){return a.replace(/.*(?:^|&)(expanders=[^&]+).*/,"$1")}function d(a){return a.replace(/.*(^|&)(expanders=[^&]+).*/,"$1$2")}function e(b){
b.removeClass("b-list-expander__item_state_collapse").addClass("b-list-expander__item_state_expand").next(".b-list-expander__item-content").show(),a(".b-list-expander__item-title-icon",b).addClass("b-list-expander__item-title-icon_state_expand");
}window.showExpanderBlock=function(a){var d=a.attr("id");if(e(a),d){var f=window.location.hash.replace(/^#/,""),g=b(f)?c(f):"";if(g){var h=g.replace(/.*(?:\,|=)(\w*)$/,"$1"),i;
i=h==d?g:g+","+d,window.location.hash=f.replace(g,i)}else window.location.hash=""==f.replace(d,"")?"expanders="+d:f+"&expanders="+d}},window.hideExpanderBlock=function(e){
var f=e.attr("id");if(e.removeClass("b-list-expander__item_state_expand").addClass("b-list-expander__item_state_collapse").next(".b-list-expander__item-content").hide(),
a(".b-list-expander__item-title-icon",e).removeClass("b-list-expander__item-title-icon_state_expand"),f){var g=window.location.hash.replace(/^#/,""),h=b(g)?g.replace(/.*(?:^|&)expanders=([^&]+).*/,"$1").split(","):"";
if(h){var i=[],j;_.each(h,function(a){a!=f&&i.push(a)}),j=i.join(","),i.length>0?g==c(g)?window.location.hash=g.replace(d(g),"expanders="+j):window.location.hash=g.replace(d(g),"&expanders="+j):g=="expanders="+f?"pushState"in history?history.pushState("",document.title,window.location.pathname+window.location.search):window.location.hash="!":window.location.hash=g.replace(d(g),"");
}else window.location.hash=g.replace(f,"")}},a.fn.expanderList=function(){return this.removeClass("b-list-expander_js_no").each(function(){var c=a(".b-list-expander__item",a(this)),d=a(".b-list-expander__item-trigger"),f=a(this).hasClass("b-list-expander_type_accordion")?1:0,g=window.location.hash.replace(/^#/,""),h=b(g)?g.replace(/.*(?:^|&)expanders=([^&]+).*/,"$1").split(","):"";
if(c.off("click").on("click",function(){var b=a(this);b.hasClass("b-list-expander__item_state_disabled")||(b.hasClass("b-list-expander__item_state_collapse")?window.showExpanderBlock(b):window.hideExpanderBlock(b),
f&&c.not(b).each(function(){a(this).hasClass("b-list-expander__item_state_expand")&&hideExpanderBlock(a(this))}))}),d.click(function(){var b=a(a(this).attr("href"));
return b&&1==b.length&&(b.hasClass("b-list-expander__item_state_collapse")&&window.showExpanderBlock(b),a("html, body").stop().animate({scrollTop:b.offset().top
},1e3)),!1}),g.length)if(h.length>1)_.each(h,function(b){var c=a("#"+b);c.hasClass("b-list-expander__item_state_collapse")&&e(c)});else{var i;if(c.each(function(){
return!a(this).attr("id")||a(this).attr("id")!==g&&a(this).attr("id")!==h[0]?void 0:(i=a(this),!1)}),i&&1==i.length){var j=i.offset().top;i.hasClass("b-list-expander__item_state_collapse")&&i.click(),
a("html, body").stop().animate({scrollTop:j},1e3)}}}),this}}(jQuery),$(function(){$(".b-list-expander").expanderList()}),function(){var a,b;null!=(null!=(a=window.Site)&&null!=(b=a.App)?b.Views:void 0)||window.Site.namespace("Site.App.Views"),
window.Site.App.Views.LiveTooltip=function(){function a(a){this._opt=$.extend(!0,{},this.defaults,a),n=g(),n.addClass("b-live-tooltip_visible_false").hide(),
$(this._opt.selector).each(function(){l(this)}),this._testSupportTouch(),this._bindMouseHandlers()}var b,c,d,e,f,g,h,i,j,k,l,m,n;return a.prototype.defaults={
$viewPort:$(window),selector:".tooltip",cancelSelector:".no-tooltip",eventNamespace:"liveTooltip",offset:15,showDelay:300,hideDelay:200,onShow:null,onHide:null,
ajax:{dataAttr:"",loader:"Please wait!",error:"Sorry, the contents could not be loaded"}},n=null,h=null,m=null,j=!1,i=!0,d=null,k=null,c=null,a.prototype.hide=function(){
return e(),j?h=setTimeout(function(a){return function(){return a._hideTooltip()}}(this),this._opt.hideDelay):this._hideTooltip(),this},a.prototype.show=function(a){
return e("hide"),this._opt.cancelSelector&&this._checkCancelSelector(a)?void this._hideTooltip():d&&$(d.currentTarget).is($(a.currentTarget))?void 0:(f(a.currentTarget)||l(a.currentTarget),
d=a,e("show"),m=setTimeout(function(a){return function(){return a._opt.ajax.dataAttr?a._showAjaxToolip():a._showToolip()}}(this),this._opt.showDelay),this);
},a.prototype.reflow=function(a){return k={x:a.pageX,y:a.pageY},this},a.prototype._showAjaxToolip=function(){var a,b;return b=$(d.currentTarget).attr(this._opt.ajax.dataAttr),
a=$(d.currentTarget),b?(c=!0,this._showToolip(this._opt.ajax.loader),c=$.ajax({type:"POST",url:b,success:function(b){return function(d){return a.data("title",d),
a.removeAttr(b._opt.ajax.dataAttr),c=null,b._showToolip(d,!0)}}(this),error:function(a){return function(b,d,e){return"abort"!==d?(c=null,a._showToolip(a._opt.ajax.error,!0)):void 0;
}}(this)})):this._showToolip()},a.prototype._showToolip=function(a,e){var g,h,k,l,m;if(d)return(k=a||f(d.currentTarget))?(i=!1,j=!0,g=$(d.currentTarget),
m=g.data("tooltip-width")||"",l=g.data("tooltip-extraclass")||"",e||n.fadeOut(0,function(){return n.removeClass("b-live-tooltip_visible_false")}),m&&n.width(m),
l&&n.addClass(l),n.html(k),this._opt.supportTouch&&b(),h=this._updateTooltipPosition(d),n.css({top:h.y,left:h.x,zIndex:999}),"function"!=typeof this._opt.onShow||c||this._opt.onShow.apply(d,[n]),
n.fadeIn(200)):void this.hide()},a.prototype._hideTooltip=function(){var a;return a=!c&&j,c&&"object"==typeof c&&(c.abort(),c=null),"function"==typeof this._opt.onHide&&a&&this._opt.onHide.apply(d,[n]),
i=!0,j=!1,d=null,n.fadeOut(50,function(){return n.css("width","").removeAttr("class").addClass("b-live-tooltip b-live-tooltip_visible_false").html("")});
},a.prototype._updateTooltipPosition=function(a){var b,c,d;d={},k||this.reflow(a),c={x:[this._opt.supportTouch?this._opt.$viewPort[0].innerWidth:this._opt.$viewPort.width(),this._opt.$viewPort.scrollLeft(),n.outerWidth()],
y:[this._opt.supportTouch?this._opt.$viewPort[0].innerHeight:this._opt.$viewPort.height(),this._opt.$viewPort.scrollTop(),n.outerHeight()]};for(b in c)c[b][0]+c[b][1]<c[b][2]+k[b]+this._opt.offset?d[b]=k[b]-c[b][2]-this._opt.offset:d[b]=k[b]+this._opt.offset,
d[b]<=c[b][1]&&(d[b]=c[b][1]+this._opt.offset/2);return d},a.prototype._checkCancelSelector=function(a){var b,c,d,e;return b=$(a.target),c=!1,b.is(this._opt.selector)?c=!1:b.is(this._opt.cancelSelector)?c=!0:"input"===a.target.tagName.toLowerCase()&&"click"===a.type?c=!1:(e=b.parentsUntil(this._opt.selector).length,
d=b.parentsUntil(this._opt.cancelSelector).length,c=e>d),c},a.prototype._testSupportTouch=function(){var a;return a="ontouchstart"in window||window.DocumentTouch&&document instanceof DocumentTouch,
a?$(window).on("touchstart.detectTouch",function(a){return function(){return $(window).off("touchstart.detectTouch"),a._opt.supportTouch=!0,a._opt.showDelay=0,
a._opt.hideDelay=0,a._bindTouchHandlers()}}(this)):void 0},a.prototype._unbindHandlers=function(){return n.off("."+this._opt.eventNamespace),$("body").off("."+this._opt.eventNamespace),
$(window).off("."+this._opt.eventNamespace)},a.prototype._bindMouseHandlers=function(){var a;return this._unbindHandlers(),n.on("mouseenter."+this._opt.namespace,function(a){
return e("hide")}),n.on("mouseleave."+this._opt.namespace,function(a){return function(b){return a.hide()}}(this)),a=["mouseover."+this._opt.namespace,"mouseleave."+this._opt.namespace,"mousemove."+this._opt.namespace],
$("body").on(a.join(" "),this._opt.selector,function(a){return function(b){return stopEvent(b),"mouseover"===b.type?a.show(b):"mouseleave"===b.type?a.hide(b):"mousemove"===b.type?a.reflow(b):void 0;
}}(this)),$(window).on("scroll."+this._opt.eventNamespace,function(a){return function(b){return j?a.hide(b):void 0}}(this)),this._opt.cancelSelector?$("body").on("mouseover."+this._opt.namespace,this._opt.cancelSelector,function(a){
return function(b){return stopEvent(b),a.hide(b)}}(this)):void 0},a.prototype._bindTouchHandlers=function(){return this._unbindHandlers(),$("body").css("cursor","pointer").on("click."+this.namespace,this._opt.selector,function(a){
return function(b){return a.show(b)}}(this)),n.on("touchstart."+this._opt.namespace,".b-live-tooltip__close",function(a){return function(b){return stopEvent(b),
a._hideTooltip()}}(this))},l=function(a){var b,c,d;return b=$(a),d=b.attr("title")&&!b.data("title"),c=b.data("title")&&b.data("title")!==b.attr("title"),
d||c?b.data("title",b.attr("title")).removeAttr("title"):void 0},f=function(a){return $(a).data("title")||""},g=function(){return $(".b-live-tooltip").length?$(".b-live-tooltip"):$('<div class="b-live-tooltip"></div>').hide().appendTo("body");
},b=function(){return $(".b-live-tooltip__close",n).length?void 0:n.addClass("b-live-tooltip_type_touch").append('<span class="b-live-tooltip__close b-icon b-icon_style_cross"></span>');
},e=function(a){return a&&"show"!==a||(clearTimeout(m),m=null),a&&"hide"!==a?void 0:(clearTimeout(h),h=null)},a}(),$.liveTooltip=function(a){return new window.Site.App.Views.LiveTooltip(a);
}}.call(this),$.fn.extend({zIndex:function(a){if(void 0!==a)return this.css("zIndex",a);if(this.length)for(var b=$(this[0]),c,d;b.length&&b[0]!==document;){
if(c=b.css("position"),("absolute"===c||"relative"===c||"fixed"===c)&&(d=parseInt(b.css("zIndex"),10),!isNaN(d)&&0!==d))return d;b=b.parent()}return 0}
}),$.fn.mailcheck&&$(function(){var a=ru?"Вы имели в виду ":"Did you mean ",b,c,d=["mail.ru","yandex.ru","gmail.com","bk.ru","rambler.ru","ya.ru","list.ru","inbox.ru","yahoo.com","hotmail.com","ukr.net","live.ru","163.com","gmail.ru","narod.ru","ngs.ru","pochta.ru","me.com","tut.by","i.ua","126.com","yandex.ua","nm.ru","pisem.net","yandex.com","mail.com","qip.ru","meta.ua","sibmail.com","inbox.lv","bigmir.net","spaces.ru","livingwealthyhealthy.com","land.ru","binoculars-rating.com","e1.ru","tom.com","hotbox.ru","googlemail.com","ro.ru","aol.com","reg.ru"],e=["co.uk","com","net","org","info","edu","gov","mil","ru","com.ua"];
$("body").on("blur change keyup mouseup","input[type=email]",function(f){var g=$(this),h;if(!g.attr("disabled")&&!g.attr("readonly"))return h=g.closest(".b-popup").length?g.closest(".b-popup"):g,
g.val().match(/[0-9a-z_]+@[0-9a-z_^.]+\.[a-z]{2,6}/)?void g.mailcheck({domains:d,topLevelDomains:e,suggested:function(d,e){b||(b=$('<span class="b-mailcheck-suggestion i-mailcheck-suggestion">'+a+'<a href="#" class="i-mailcheck-suggestion__link b-link"></a>?</span>').appendTo($(".b-page")),
c=$(".i-mailcheck-suggestion__link",b));var i=g.outerHeight(),j=g.offset().left,k=g.offset().top+i,l=g.val().split(",").pop().trim(),m={};if(g.attr({autocomplete:"off"
}),b.css({top:k+"px",left:j+"px"}).hooc("show",function(){g.attr({autocomplete:"on"})},f).zIndex(h.zIndex()+1),e.length)for(var n=0;n<e.length;n++)e[n].original==l&&(m=e[n]);else m=e;
var o=decodeURI(g.val()).replace(m.original,m.full);c.html(m.full).click(function(){return g.val(o),b.hooc("hide"),!1})},empty:function(a){b&&b.hooc("hide");
}}):void(b&&b.hooc("hide"))})}),$(function(){$(".b-menu__addition-trigger").on("click",function(){var a=$(this).attr("href"),b=document.location.pathname,c=new RegExp("^"+b+"#");
if(a.match(c)&&(a=a.replace(b,"")),a.match(/^#/)){var d=$(a);return $("html, body").animate({scrollTop:d.offset().top}),!1}})}),function(a){function b(b){
var c=a(this),d=null,e=[],f=null,g=null,h=a.extend({rowSelector:"> li",submenuSelector:"*",submenuDirection:"right",tolerance:75,enter:a.noop,exit:a.noop,
activate:a.noop,deactivate:a.noop,exitMenu:a.noop},b),i=3,j=300,k=function(a){e.push({x:a.pageX,y:a.pageY}),e.length>i&&e.shift()},l=function(){g&&clearTimeout(g),
h.exitMenu(this)&&(d&&h.deactivate(d),d=null)},m=function(){g&&clearTimeout(g),h.enter(this),q(this)},n=function(){h.exit(this)},o=function(){p(this)},p=function(a){
a!=d&&(d&&h.deactivate(d),h.activate(a),d=a)},q=function(a){var b=r();b?g=setTimeout(function(){q(a)},b):p(a)},r=function(){function b(a,b){return(b.y-a.y)/(b.x-a.x);
}if(!d||!a(d).is(h.submenuSelector))return 0;var g=c.offset(),i={x:g.left,y:g.top-h.tolerance},k={x:g.left+c.outerWidth(),y:i.y},l={x:g.left,y:g.top+c.outerHeight()+h.tolerance
},m={x:g.left+c.outerWidth(),y:l.y},n=e[e.length-1],o=e[0];if(!n)return 0;if(o||(o=n),o.x<g.left||o.x>m.x||o.y<g.top||o.y>m.y)return 0;if(f&&n.x==f.x&&n.y==f.y)return 0;
var p=k,q=m;"left"==h.submenuDirection?(p=l,q=i):"below"==h.submenuDirection?(p=m,q=l):"above"==h.submenuDirection&&(p=i,q=k);var r=b(n,p),s=b(n,q),t=b(o,p),u=b(o,q);
return t>r&&s>u?(f=n,j):(f=null,0)};c.mouseleave(l).find(h.rowSelector).mouseenter(m).mouseleave(n).click(o),a(document).mousemove(k)}a.fn.menuAim=function(a){
return this.each(function(){b.call(this,a)}),this}}(jQuery),$(function(){function a(a){var b=$(".b-submenu__link",a),c=b.closest(".b-submenu"),d=$(".b-submenu__list",c),f=$(".b-submenu__groups",c),g=b.next(".b-submenu__groups"),h=d.height();
if(!g.length)return!1;h=h>g.height()?h:g.height();var i=g.hasClass("b-submenu__groups_height_auto")?g.height():h;b.addClass("b-submenu__link_state_current"),
g.removeClass("b-submenu__groups_state_closed").addClass("b-submenu__groups_state_opened"),c.removeClass("b-submenu_state_collapsed").addClass("b-submenu_state_expanded"),
e.hasClass("b-submenu_state_closed")||(g.height(i),c.height(h))}function b(a){var b=$(".b-submenu__link",a),c=b.closest(".b-submenu"),d=$(".b-submenu__groups",c);
b.removeClass("b-submenu__link_state_current"),d.removeClass("b-submenu__groups_state_opened").addClass("b-submenu__groups_state_closed"),c.removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed").css({
height:"auto"})}var c=$(".b-menu"),d=$(".b-menu__link_submenu_has",c),e=$(".b-submenu",c),f=$(".b-submenu__trigger"),g,h,i=c.width(),j=215;d.on("click",function(a){
var b=$(this),c=$(".b-submenu-"+b.data("submenu"));return c.length?(b.hasClass("b-menu__link_state_current")?(c.removeClass("b-submenu_state_opened").addClass("b-submenu_state_closed").removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed"),
b.removeClass("b-menu__link_state_current")):(e.removeClass("b-submenu_state_opened").addClass("b-submenu_state_closed").removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed"),
d.removeClass("b-menu__link_state_current"),c.removeClass("b-submenu_state_closed").addClass("b-submenu_state_opened").hooc(a,{hide:function(){$(this).addClass("b-submenu_state_closed").removeClass("b-submenu_state_opened"),
b.removeClass("b-menu__link_state_current")}}),b.addClass("b-menu__link_state_current")),!1):!1}),Modernizr.touch?$(".b-submenu__link",c).on("click",function(){
var c=$(this).closest(".b-submenu__item"),d=c.closest(".b-submenu__list"),e=$(".b-submenu__link_state_current",d).closest(".b-submenu__item");return $(".b-submenu__link",c).hasClass("b-submenu__link_state_current")?!1:($(".b-submenu__link",d).removeClass("b-submenu__link_state_current"),
b(e),$(".b-submenu__groups",c).length?(a(c),!1):void 0)}):$(".b-submenu__list",c).menuAim({activate:a,deactivate:b}),f.on("click",function(a){var b=$($(this).attr("href"));
return b.length?(b.removeClass("b-submenu__groups_state_closed").addClass("b-submenu__groups_state_opened").addClass("b-submenu__groups_state_standalone").css({
height:"auto"}).hooc(a,{hide:function(){b.addClass("b-submenu__groups_state_closed").removeClass("b-submenu__groups_state_opened").removeClass("b-submenu__groups_state_standalone");
}}),!1):!1}),$(".b-submenu__groups-close").on("click",function(){var a=$(this).parent();return a.addClass("b-submenu__groups_state_closed").removeClass("b-submenu__groups_state_opened").removeClass("b-submenu__groups_state_standalone"),
!1}),$(".b-submenu__group-link").on("click",function(){var a=document.location.pathname,b=$(this).attr("href").replace(/#.*$/,"");a===b&&(e.removeClass("b-submenu_state_opened").addClass("b-submenu_state_closed").removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed"),
d.removeClass("b-menu__link_state_current"))})}),function(a){a.fn.bMessage=function(b,c,d,e){return this.each(function(){var f=a(this);if(d||b){params={
title:b,type:c,content:d},e&&(params=a.extend(params,e));var g=JST["b-message"](params);f.html(g)}})},a(function(){var b=new window.Storage({storageType:"session",
prefix:"regru_"});a(".b-message").bMessage().each(function(){var c=a(this).data("storage-key");if(c){var d=b.get(c)||{};d.closed?a(this).remove():a(this).show();
}}).find("a").each(function(){var a=this.getAttribute("href")&&"#"!==this.getAttribute("href").slice(0,1);a&&this.setAttribute("target","_blank")}),a(document).on("click",".b-message__close",function(){
var c=a(this).closest(".b-message"),d=c.data("reload");if(c.hide(),c.data("storage-key")){var e=c.data("storage-key"),f=b.get(e)||{};f.closed=1,b.set(e,f);
}return d&&(window.location.href=d),!1})})}(jQuery),function(){$(function(){var a,b,c,d;return b="b-message-stripe_state_collapsed",c=new window.Storage({
storageType:"session",prefix:"regru_"}),a=function(a,b){var e;return e=c.get(b)||{},e.collapsed?d(a,!0):"undefined"!=typeof e.collapsed&&d(a,!1),e.closed?a.remove():a.hasClass("b-message-stripe_state_hidden")?void 0:a.slideDown("fast");
},d=function(a,c){var d;return d=$(".b-message-stripe__toggle",a),c?(d.removeClass("b-icon_style_fold").addClass("b-icon_style_unfold"),a.addClass(b)):(d.addClass("b-icon_style_fold").removeClass("b-icon_style_unfold"),
a.removeClass(b))},$(".b-message-stripe").each(function(){var e,f;return e=$(this),f=e.attr("id"),a(e,f),$(".b-message-stripe__toggle, .b-message-stripe__title",e).on("click",function(a){
var g,h;return a.preventDefault(),g=$(this),h=c.get(f)||{},e.hasClass(b)?(d(e,!1),h.collapsed=0):(d(e,!0),h.collapsed=1),c.set(f,h)}),$(".b-message-stripe__close",e).on("click",function(a){
var b;return a.preventDefault(),b=c.get(f)||{},e.slideUp("fast",function(){return $(this).remove()}),b.closed=1,c.set(f,b)})})})}.call(this),jQuery.cookie=function(a,b,c){
if("undefined"==typeof b){var d=null;if(document.cookie&&""!=document.cookie)for(var e=document.cookie.split(";"),f=0;f<e.length;f++){var g=jQuery.trim(e[f]);
if(g.substring(0,a.length+1)==a+"="){d=decodeURIComponent(g.substring(a.length+1));break}}return d}c=c||{};var h="";if(c.expires&&("number"==typeof c.expires||c.expires.toGMTString)){
var i;"number"==typeof c.expires?(i=new Date,i.setTime(i.getTime()+24*c.expires*60*60*1e3)):i=c.expires,h="; expires="+i.toGMTString()}var j=c.path?"; path="+c.path:"",k=c.domain?"; domain="+c.domain:"",l=c.secure?"; secure":"";
document.cookie=[a,"=",encodeURIComponent(b),h,j,k,l].join("")},window.Detectizr=function(window,a,b,c){function d(a,b){var c,e,f;if(arguments.length>2)for(c=1,
e=arguments.length;e>c;c+=1)d(a,arguments[c]);else for(f in b)b.hasOwnProperty(f)&&(a[f]=b[f]);return a}function e(a){return r.browser.userAgent.indexOf(a)>-1;
}function f(a){return a.test(r.browser.userAgent)}function g(a){return a.exec(r.browser.userAgent)}function h(a){return a.replace(/^\s+|\s+$/g,"")}function i(a){
return null===a||a===c?"":String(a).replace(/((\s|\-|\.)+[a-z0-9])/g,function(a){return a.toUpperCase().replace(/(\s|\-|\.)/g,"")})}function j(a,b){var c=b||"",d=1===a.nodeType&&(a.className?(" "+a.className+" ").replace(w," "):"");
if(d){for(;d.indexOf(" "+c+" ")>=0;)d=d.replace(" "+c+" "," ");a.className=b?h(d):""}}function k(a,b,c){a&&(a=i(a),b&&(b=i(b),l(a+b,!0),c&&l(a+b+"_"+c,!0)));
}function l(a,b){a&&s&&(u.addAllFeaturesAsClass?s.addTest(a,b):(b="function"==typeof b?b():b,b?s.addTest(a,!0):(delete s[a],j(x,a))))}function m(a,b){a.version=b;
var c=b.split(".");c.length>0?(c=c.reverse(),a.major=c.pop(),c.length>0?(a.minor=c.pop(),c.length>0?(c=c.reverse(),a.patch=c.join(".")):a.patch="0"):a.minor="0"):a.major="0";
}function n(){window.clearTimeout(y),y=window.setTimeout(function(){z=r.device.orientation,window.innerHeight>window.innerWidth?r.device.orientation="portrait":r.device.orientation="landscape",
l(r.device.orientation,!0),z!==r.device.orientation&&l(z,!1)},10)}function o(b){var c=a.plugins,d,e,f,g,h;for(g=c.length-1;g>=0;g--){for(d=c[g],e=d.name+d.description,
f=0,h=b.length;h>=0;h--)-1!==e.indexOf(b[h])&&(f+=1);if(f===b.length)return!0}return!1}function p(a){var b;for(b=a.length-1;b>=0;b--)try{new ActiveXObject(a[b]);
}catch(c){}return!1}function q(c){var h,j,q,w,x,y,z;if(u=d({},u,c||{}),u.detectDevice){for(r.device={type:"",model:"",orientation:""},q=r.device,f(/googletv|smarttv|smart-tv|internet.tv|netcast|nettv|appletv|boxee|kylo|roku|dlnadoc|roku|pov_tv|hbbtv|ce\-html/)?(q.type=t[0],
q.model="smartTv"):f(/xbox|playstation.3|wii/)?(q.type=t[0],q.model="gameConsole"):f(/ip(a|ro)d/)?(q.type=t[1],q.model="ipad"):f(/tablet/)&&!f(/rx-34/)&&!f(/shield/)||f(/folio/)?(q.type=t[1],
q.model=String(g(/playbook/)||"")):f(/linux/)&&f(/android/)&&!f(/fennec|mobi|htc.magic|htcX06ht|nexus.one|sc-02b|fone.945/)?(q.type=t[1],q.model="android"):f(/kindle/)||f(/mac.os/)&&f(/silk/)?(q.type=t[1],
q.model="kindle"):f(/gt-p10|sc-01c|shw-m180s|sgh-t849|sch-i800|shw-m180l|sph-p100|sgh-i987|zt180|htc(.flyer|\_flyer)|sprint.atp51|viewpad7|pandigital(sprnova|nova)|ideos.s7|dell.streak.7|advent.vega|a101it|a70bht|mid7015|next2|nook/)||f(/mb511/)&&f(/rutem/)?(q.type=t[1],
q.model="android"):f(/bb10/)?(q.type=t[2],q.model="blackberry"):(q.model=g(/iphone|ipod|android|blackberry|opera mini|opera mobi|skyfire|maemo|windows phone|palm|iemobile|symbian|symbianos|fennec|j2me/),
null!==q.model?(q.type=t[2],q.model=String(q.model)):(q.model="",f(/bolt|fennec|iris|maemo|minimo|mobi|mowser|netfront|novarra|prism|rx-34|skyfire|tear|xv6875|xv6975|google.wireless.transcoder/)?q.type=t[2]:f(/opera/)&&f(/windows.nt.5/)&&f(/htc|xda|mini|vario|samsung\-gt\-i8000|samsung\-sgh\-i9/)?q.type=t[2]:f(/windows.(nt|xp|me|9)/)&&!f(/phone/)||f(/win(9|.9|nt)/)||f(/\(windows 8\)/)?q.type=t[3]:f(/macintosh|powerpc/)&&!f(/silk/)?(q.type=t[3],
q.model="mac"):f(/linux/)&&f(/x11/)?q.type=t[3]:f(/solaris|sunos|bsd/)?q.type=t[3]:f(/cros/)?q.type=t[3]:f(/bot|crawler|spider|yahoo|ia_archiver|covario-ids|findlinks|dataparksearch|larbin|mediapartners-google|ng-search|snappy|teoma|jeeves|tineye/)&&!f(/mobile/)?(q.type=t[3],
q.model="crawler"):q.type=t[2])),h=0,j=t.length;j>h;h+=1)l(t[h],q.type===t[h]);u.detectDeviceModel&&l(i(q.model),!0)}if(u.detectScreen&&(q.screen={},s&&s.mq&&(s.mq("only screen and (max-width: 240px)")?(q.screen.size="veryVerySmall",
l("veryVerySmallScreen",!0)):s.mq("only screen and (max-width: 320px)")?(q.screen.size="verySmall",l("verySmallScreen",!0)):s.mq("only screen and (max-width: 480px)")&&(q.screen.size="small",
l("smallScreen",!0)),(q.type===t[1]||q.type===t[2])&&s.mq("only screen and (-moz-min-device-pixel-ratio: 1.3), only screen and (-o-min-device-pixel-ratio: 2.6/2), only screen and (-webkit-min-device-pixel-ratio: 1.3), only screen  and (min-device-pixel-ratio: 1.3), only screen and (min-resolution: 1.3dppx)")&&(q.screen.resolution="high",
l("highresolution",!0))),q.type===t[1]||q.type===t[2]?(window.onresize=function(a){n(a)},n()):(q.orientation="landscape",l(q.orientation,!0))),u.detectOS&&(r.os={},
w=r.os,""!==q.model&&("ipad"===q.model||"iphone"===q.model||"ipod"===q.model?(w.name="ios",m(w,(f(/os\s([\d_]+)/)?RegExp.$1:"").replace(/_/g,"."))):"android"===q.model?(w.name="android",
m(w,f(/android\s([\d\.]+)/)?RegExp.$1:"")):"blackberry"===q.model?(w.name="blackberry",m(w,f(/version\/([^\s]+)/)?RegExp.$1:"")):"playbook"===q.model&&(w.name="blackberry",
m(w,f(/os ([^\s]+)/)?RegExp.$1.replace(";",""):""))),w.name||(e("win")||e("16bit")?(w.name="windows",e("windows nt 10")?m(w,"10"):e("windows nt 6.3")?m(w,"8.1"):e("windows nt 6.2")||f(/\(windows 8\)/)?m(w,"8"):e("windows nt 6.1")?m(w,"7"):e("windows nt 6.0")?m(w,"vista"):e("windows nt 5.2")||e("windows nt 5.1")||e("windows xp")?m(w,"xp"):e("windows nt 5.0")||e("windows 2000")?m(w,"2k"):e("winnt")||e("windows nt")?m(w,"nt"):e("win98")||e("windows 98")?m(w,"98"):(e("win95")||e("windows 95"))&&m(w,"95")):e("mac")||e("darwin")?(w.name="mac os",
e("68k")||e("68000")?m(w,"68k"):e("ppc")||e("powerpc")?m(w,"ppc"):e("os x")&&m(w,(f(/os\sx\s([\d_]+)/)?RegExp.$1:"os x").replace(/_/g,"."))):e("webtv")?w.name="webtv":e("x11")||e("inux")?w.name="linux":e("sunos")?w.name="sun":e("irix")?w.name="irix":e("freebsd")?w.name="freebsd":e("bsd")&&(w.name="bsd")),
w.name&&(l(w.name,!0),w.major&&(k(w.name,w.major),w.minor&&k(w.name,w.major,w.minor))),f(/\sx64|\sx86|\swin64|\swow64|\samd64/)?w.addressRegisterSize="64bit":w.addressRegisterSize="32bit",
l(w.addressRegisterSize,!0)),u.detectBrowser&&(x=r.browser,f(/opera|webtv/)||!f(/msie\s([\d\w\.]+)/)&&!e("trident")?e("firefox")?(x.engine="gecko",x.name="firefox",
m(x,f(/firefox\/([\d\w\.]+)/)?RegExp.$1:"")):e("gecko/")?x.engine="gecko":e("opera")?(x.name="opera",x.engine="presto",m(x,f(/version\/([\d\.]+)/)?RegExp.$1:f(/opera(\s|\/)([\d\.]+)/)?RegExp.$2:"")):e("konqueror")?x.name="konqueror":e("edge")?(x.engine="webkit",
x.name="edge",m(x,f(/edge\/([\d\.]+)/)?RegExp.$1:"")):e("chrome")?(x.engine="webkit",x.name="chrome",m(x,f(/chrome\/([\d\.]+)/)?RegExp.$1:"")):e("iron")?(x.engine="webkit",
x.name="iron"):e("crios")?(x.name="chrome",x.engine="webkit",m(x,f(/crios\/([\d\.]+)/)?RegExp.$1:"")):e("applewebkit/")?(x.name="safari",x.engine="webkit",
m(x,f(/version\/([\d\.]+)/)?RegExp.$1:"")):e("mozilla/")&&(x.engine="gecko"):(x.engine="trident",x.name="ie",!window.addEventListener&&b.documentMode&&7===b.documentMode?m(x,"8.compat"):f(/trident.*rv[ :](\d+)\./)?m(x,RegExp.$1):m(x,f(/trident\/4\.0/)?"8":RegExp.$1)),
x.name&&(l(x.name,!0),x.major&&(k(x.name,x.major),x.minor&&k(x.name,x.major,x.minor))),l(x.engine,!0),x.language=a.userLanguage||a.language,l(x.language,!0)),
u.detectPlugins){for(x.plugins=[],h=v.length-1;h>=0;h--)y=v[h],z=!1,window.ActiveXObject?z=p(y.progIds):a.plugins&&(z=o(y.substrs)),z&&(x.plugins.push(y.name),
l(y.name,!0));"function"==typeof a.javaEnabled&&a.javaEnabled()&&(x.plugins.push("java"),l("java",!0))}}var r={},s=window.Modernizr,t=["tv","tablet","mobile","desktop"],u={
addAllFeaturesAsClass:!1,detectDevice:!0,detectDeviceModel:!0,detectScreen:!0,detectOS:!0,detectBrowser:!0,detectPlugins:!0},v=[{name:"adobereader",substrs:["Adobe","Acrobat"],
progIds:["AcroPDF.PDF","PDF.PDFCtrl.5"]},{name:"flash",substrs:["Shockwave Flash"],progIds:["ShockwaveFlash.ShockwaveFlash.1"]},{name:"wmplayer",substrs:["Windows Media"],
progIds:["wmplayer.ocx"]},{name:"silverlight",substrs:["Silverlight"],progIds:["AgControl.AgControl"]},{name:"quicktime",substrs:["QuickTime"],progIds:["QuickTime.QuickTime"]
}],w=/[\t\r\n]/g,x=b.documentElement,y,z;return r.detect=function(a){return q(a)},r.init=function(){r!==c&&(r.browser={userAgent:(a.userAgent||a.vendor||window.opera||"").toLowerCase()
},r.detect())},r.init(),r}(this,this.navigator,this.document),browserDetect=function(){var a=navigator.userAgent,b={browser:Detectizr.browser.name,version:parseFloat(Detectizr.browser.version),
os:Detectizr.os.name,device:Detectizr.device.model,deviceType:Detectizr.device.type,accept:!0},c=[["chrome","2"],["firefox","10"],["ie","9"],["opera","12"],["safari","6"]];
if("windows"!==b.os||"phone"!==b.deviceType&&"tablet"!==b.deviceType||(b.os="windows_phone"),"mac os"===b.os&&(b.os="macos"),"desktop"===b.deviceType&&(b.deviceType="pc"),
b.browser&&b.version)for(var d=0;d<c.length;d++)b.browser==c[d][0]&&(b.accept=!1,b.version>=parseFloat(c[d][1])&&(b.accept=!0));return b},window.currentClient=browserDetect(),
"opera"===window.currentClient.browser&&/^12\./i.test(window.currentClient.version)&&(document.getElementsByTagName("html")[0].className+=" opera-old");
for(var arrayCookies=document.cookie.split("; "),notifyBrowserCookie=0,i=0;i<arrayCookies.length;i++)arrayCookies[i].indexOf("hide_notify_browser")>=0&&(notifyBrowserCookie=1);
(window.currentClient.accept||notifyBrowserCookie)&&window.jQuery||(document.getElementById("notify_browser").style.display="block"),$(function(){$("#notify_browser_close").click(function(){
return $("#notify_browser").slideUp(),$.cookie("hide_notify_browser",1,{expires:30}),!1})}),function(a){a.fn.popupDiscount=function(){return this.each(function(){
a(this).on("mouseenter mousemove",function(b){var c=a(this).css("zIndex","7"),d=a(".b-popup-discount",c),e=a(".b-popup-discount__visible-wrapper"),f=c.offset(),g=d.outerWidth(),h=d.outerHeight(),i=15,j=b.pageY-f.top+i,k=b.pageX-f.left+i,l,m,n,o;
if(e.length){var p=e.offset(),q=b.pageX-p.left,r=b.pageY-p.top;l=e.innerWidth()-20,m=e.innerHeight(),q+g+i>l&&(n=q+g+i-l,k-=n),r+h+i>m&&(o=h+2*i,j-=o)}else l="CSS1Compat"!=document.compatMode||window.opera?document.body.clientWidth:document.documentElement.clientWidth,
b.pageX+g+i>l&&(n=b.pageX+g+i-l,k-=n);d.css({top:j,left:k}).show()}).on("mouseleave",function(){a(this).css("zIndex","1").find(".b-popup-discount").hide();
})}),this}}(jQuery),$(function(){Modernizr.touch||$(".b-popup-discount__toggle").popupDiscount()}),function(a,b){"use strict";function c(b,c){this.element=b,
this.settings=a.extend({},g,c),this._defaults=g,this._name=d,this._states=this._generateStates(["block","listItem"]),this._selectors=this._generateSelectors(),
this.init()}var d="bSelect",e=a.getScrollbarWidth(),f=window.currentClient.deviceType,g={selectors:{block:"b-select",current:"b-select__current",title:"b-select__title",
text:"b-select__text",wrapper:"b-select__wrapper",list:"b-select__list",listItem:"b-select__list-item",select:"b-select__select",error:"b-select__error",
input:"b-select__manual-input"},state:{disabled:"_state_disabled",selected:"_state_selected",active:"_state_active",error:"_state_error",matched:"_state_matched"
},isManualInput:!1,onSelected:function(){}};a.extend(c.prototype,{init:function(){this.$block=a(this.element),this.$current=a(this._selectors.current,this.element),
this.$list=a(this._selectors.list,this.element),this.$items=a(this._selectors.listItem,this.element),this.$select=a(this._selectors.select,this.element),
this.$wrapper=a(this._selectors.wrapper,this.element),this.$error=a(this._selectors.error,this.element),this.$input=a(this._selectors.input,this.element),
this.$selected=this.$items.filter('[data-value="'+this.$select.val()+'"]'),this.settings.listSize=parseInt(this.$block.data("size")),this.setDimensions(),
this.$input.length&&(this.settings.isManualInput=!0),"pc"!==f&&this.$block.addClass(this.settings.selectors.block+"_mode_native")},open:function(a){this.$list.hooc("toogle",function(a){
this.$block.removeClass(this._states.block.active)}.bind(this),a),this.$block.addClass(this._states.block.active),this.$block.data("size")&&!this.$list.data("height")&&(this.setListHeight(this.$block.data("size")),
this.$list.data("height",this.$list.height()))},close:function(a){this.$block.removeClass(this._states.block.active),this.$list.hooc("hide",a)},setDimensions:function(){
this.$list.addClass(this.settings.selectors.list+"_switch_visibility").data("height",this.$list.height()),this.settings.listSize&&this.setListHeight(this.settings.listSize),
this.setWrapperWidth().$list.removeClass(this.settings.selectors.list+"_switch_visibility")},setWrapperWidth:function(){var a=this.$list.width();return this.$list.data("height")>this.$list.height()&&(a+=e),
this.$wrapper.width(a),this},setListHeight:function(b){var c=parseInt(b),d=0;return this.$items.each(function(b){return d+=a(this).innerHeight(),b===c-1?!1:void 0;
}),this.$list.height(d),this},setCurrent:function(a){this._setCurrentItem(a),this.$select.val(a)},showError:function(b){this.$error?this.$error.html(b):this.$error=a('<div class="'+this.settings.selectors.error+'" />').html(b).appendTo(this.$block),
this.$block.addClass(this._states.block.error)},hideError:function(){this.$block.removeClass(this._states.block.error)},setOption:function(a,b){this.settings[a]&&"undefined"!=typeof b?this.settings[a]=b:console.error("Option not found or value is undefined");
},_setCurrentItem:function(b){var c=this.$items.filter('[data-value="'+b+'"]'),d=c.data(),e=d.title||a(this._selectors.title,c).html(),f=d.text||a(this._selectors.text,c).html();
this.$items.removeClass(this._states.listItem.active),c.addClass(this._states.listItem.active),a(this._selectors.title,this.$current).html(e),a(this._selectors.text,this.$current).html(f),
this.$block.hasClass(this._states.block.selected)||this.$block.addClass(this._states.block.selected),this.$selected=c},_testWrapperWidth:function(){var a=this.$wrapper.width();
this.$wrapper.css({width:"auto"}),this.$wrapper.width()>a&&(a=this.$wrapper.width()),this.$wrapper.width(a)},_generateSelectors:function(){var a={};for(var b in this.settings.selectors)a[b]="."+this.settings.selectors[b];
return a},_generateStates:function(a){for(var b={},c=0,d=a.length;d>c;c++){var e=a[c];for(var f in this.settings.state)b[e]=b[e]||{},b[e][f]=this.settings.selectors[e]+this.settings.state[f];
}return b},_showRelevantItems:function(){var b=this.$input.val(),c=0,d=this;return this.$items.removeClass(d._states.listItem.matched).each(function(){
a(this).data("title").match(b)&&a(this).addClass(d._states.listItem.matched)}),this.$input.removeAttr("disabled"),this.$select.attr("disabled","disabled"),
c=this.$items.hide().filter("."+d._states.listItem.matched).show().length,c?(this.open(),this.setListHeight(Math.min(c,this.settings.listSize))):(this.$list.height(0),
this.close()),this},events:{onSelectChange:function(a){this.setCurrent(this.$select.val()),this.close(a),"function"==typeof this.settings.onSelected&&this.settings.onSelected.apply(this,arguments);
},onListItemClick:function(a){a.hasClass(this._states.listItem.disabled)||(this.settings.isManualInput&&(this.$input.attr("disabled","disabled").val(a.data("title")),
this.$select.removeAttr("disabled"),this.setListHeight(this.settings.listSize),this.close(),this.$items.show()),this.$select.val(a.data("value")).trigger("change."+d));
},onCurrentClick:function(a){this.$block.hasClass(this._states.block.disabled)||(this.$block.hasClass(this._states.block.active)?this.close(a):(this.open(a),
this.hideError(),this.settings.isManualInput&&(this.$select.attr("disabled","disabled"),this.$input.removeAttr("disabled").focus())))},onInputKeyup:function(a){
this._showRelevantItems()}}}),a.fn[d]=function(b){function e(b){for(var c={},e=0,g=b.length;g>e;e++)c[b[e]]="."+f.selectors[b[e]];a(document).on("click."+d,c.block,function(b){
var e=a(b.target).closest(c.block).data(d),f=a(b.target),g;e&&(f.closest(c.current).length&&e.events.onCurrentClick.apply(e,arguments),g=f.closest(c.listItem),
g.length&&e.events.onListItemClick.apply(e,[g]))}).on("change."+d,c.select,function(b){var e=a(b.target).closest(c.block).data(d);e&&e.events.onSelectChange.apply(e,arguments);
}).on("keyup."+d,c.input,function(b){var e=a(b.target).closest(c.block).data(d);e&&e.events.onInputKeyup.apply(e,arguments)})}var f=a.extend({},g,b),h=this.each(function(){
a.data(this,d)||a.data(this,d,new c(this,b))});return a.data(document,"bindEvents")||(a.data(document,"bindEvents",!0),e(["block","select","current","listItem"])),
h},a.fn[d+"Builder"]=function(){var b=Math.round((new Date).getTime()+Math.random());return this.each(function(){var c={};for(var e in this.attributes){
var f=this.attributes[e];"undefined"!=typeof f.nodeValue&&(c[f.nodeName]=f.nodeValue)}c.disabled=!!c.disabled;for(var g=[],h=0,i=this.options.length;i>h;h++){
var j=this.options[h];g.push({attr:{value:j.value,disabled:j.disabled,selected:j.selected},title:j.innerHTML,data:a(j).data()})}var k=a(JST["b-select"]({
attr:c,options:g,"class":c["class"],select_size:c.size}));a(this).after(k).remove(),k.attr("data-"+d+"Builder",b)}),a("[data-"+d+'Builder="'+b+'"]')},a(function(){
a(".b-select:not(.b-select_init_builder)").bSelect(),a(".b-select_init_builder").removeClass("b-select b-select_init_builder").bSelectBuilder().bSelect();
})}(jQuery),function(a){a.fn.sliderImg=function(b){return b=a.extend({beforeStart:null,afterEnd:null},b||{}),this.each(function(c){function d(c){b.beforeStart&&b.beforeStart.call(h,p[r].img,r),
p[r].img.fadeOut(u),r=isNaN(parseInt(c,10))?"prev"===c?r-1:r+1:c,r=e(r),p[r].img.height()&&a(".b-slider-img__list_height_dynamic",h).height(p[r].img.height()),
p[r].img.fadeIn(u),f(r),g(r),b.afterEnd&&b.afterEnd.call(h,p[r].img,r)}function e(a){return a>=0&&q>a?a:0>a?q-1:0}function f(a){j.text(p[a].num+" / "),
k.text(q)}function g(a){p[a].title?t?n.text(p[a].num+". "+p[a].title).show():n.text(p[a].title).show():n.hide()}var h=a(this),i=a(".b-slider-img__counter",h),j=a(".b-slider-img__counter-current",i),k=a(".b-slider-img__counter-total",i),l=a(".b-slider-img__switch_direct_next",h),m=a(".b-slider-img__switch_direct_prev",h),n=a(".b-slider-img__list-item-title",h),o=a(".b-slider-img__list",h).children(),p=[],q=o.length,r=0,s=h.hasClass("b-slider-img_fancybox_on")?1:0,t=h.hasClass("b-slider-img_numbered-titles_on")?1:0,u=200;
o.each(function(b){p.push({img:a(this),num:b+1,title:a(this).attr("title")})}),m.click(function(){return d("prev"),!1}),l.add(k).click(function(){return d("next"),
!1}),s?o.attr("rel","for_b-slider-img_"+c).fancybox({cyclic:!0}):o.click(function(){return q>1&&d("next"),!1}),1==q&&a(".b-slider-img__switcher",h).hide(),
d(r)})},a(function(){a(".i-slider-img").sliderImg()})}(jQuery),$(function(){$(".b-switcher").length&&$(".b-switcher").not(".b-switcher_js_no").each(function(){
var a=this;a.switchOn=function(){$(this).find(".b-switcher__checkbox").attr("checked","checked").end().find(".b-switcher__button").removeClass("b-switcher__button_action_on").addClass("b-switcher__button_action_off").attr("title",ru?"Выключить":"Switch off");
},a.switchOff=function(){$(this).find(".b-switcher__checkbox").removeAttr("checked").end().find(".b-switcher__button").removeClass("b-switcher__button_action_off").addClass("b-switcher__button_action_on").attr("title",ru?"Включить":"Switch on");
},$(a).add($("label[for="+$(".b-switcher__checkbox",$(a)).attr("id")+"]")).click(function(b){return $(".b-switcher__checkbox",$(a)).attr("checked")?a.switchOff():a.switchOn(),
!1}),$(".b-switcher__checkbox",$(a)).attr("checked")?a.switchOn():a.switchOff()}),$(".b-switcher__group-checkbox").length&&$(".b-switcher__group-checkbox").each(function(){
function a(a){var b=a.closest(".b-switcher__group-wrapper").find(".b-switcher__checkbox"),c=a.hasClass("b-switcher__group-checkbox")?a:a.closest(".b-switcher__group-wrapper").find(".b-switcher__group-checkbox");
b.length==b.filter(":checked").length?c.removeClass("b-switcher__group-checkbox_state_not-full").attr("checked","checked"):0==b.filter(":checked").length?c.removeClass("b-switcher__group-checkbox_state_not-full").removeAttr("checked"):c.addClass("b-switcher__group-checkbox_state_not-full").attr("checked","checked");
}var b=$(this),c=b.closest(".b-switcher__group-wrapper").find(".b-switcher");b.change(function(){var a=$(this).removeClass("b-switcher__group-checkbox_state_not-full");
a.attr("checked")?c.each(function(){var a=this;!function(a){setTimeout(function(){a.switchOn()},0)}(a)}):c.each(function(){var a=this;!function(a){setTimeout(function(){
a.switchOff()},0)}(a)})}),c.click(function(){a($(this))}),a($(this))})}),$(function(){$(".b-table__wrapper").each(function(){var a=$(this),b=$(".b-table__switch-type",a),c=$(".b-table",a);
if(b.length){var d=window.REGRU?window.REGRU.user||"":"",e=new Storage({prefix:d+"_tableViewSettings_"}),f=e.get("type")||{};$(".b-list-buttons__item",b).on("click",function(a){
if($(this).hasClass("b-list-buttons__item_state_current"))return!1;var d=$(this).attr("href").replace("#","");return"compact"==d?c.addClass("b-table_type_compact"):c.removeClass("b-table_type_compact"),
e.set("type",{value:d}),$(".b-list-buttons__item",b).removeClass("b-list-buttons__item_state_current"),$(this).addClass("b-list-buttons__item_state_current"),
$(this).closest(".b-popup-dropdown").hooc(a,"hide"),!1}),$(".b-list-buttons__item[href=#"+f.value+"]",b).click()}})}),function(a){function b(b,c,d,e){if(b.hasClass("b-tabs__item-title_state_current"))return!1;
c.find(".b-tabs__item-content, .b-tabs__item-title").removeClass("b-tabs__item-title_state_current b-tabs__item-content_state_current"),b.addClass("b-tabs__item-title_state_current");
var f=a('.b-tabs__item-content[data-content-name="'+b.data("tab-name")+'"]',c);f.length||(f=b.next(".b-tabs__item-content")),f.addClass("b-tabs__item-content_state_current");
var g=b.data("tab-name"),h=d?"&"+d:"",i=e?"&"+e:"",c=b.parent();if(g&&c.data("namesEnabled")&&(window.location.hash=g+h+i,c.data("active",g)),e){var j=e.replace(/^expanders=([^&]+).*/,"$1").split(",");
if(1==j.length){var k=j[0],l=a("#"+k,f),m;l.length&&(m=l.offset().top,l.hasClass("b-list-expander__item_state_collapse")&&l.click(),a("html, body").stop().animate({
scrollTop:m},1e3))}}return!0}a.fn.bTabs=function(){this.removeClass("b-tabs_js_no").each(function(){var c=a(this),d=a(".b-tabs__item-title",c),e=[],f=window.location.hash.replace(/^#/,""),g=_.compact(f.replace(/(^|&)[^&]+=[^&]+/gi,"$1").split("&"))[0],h=f.match(/(?:^|&)(tags=[^&]+)/g)?f.replace(/.*(?:^|&)(tags=[^&]+).*/,"$1"):"",i=f.match(/(?:^|&)(expanders=[^&]+)/g)?f.replace(/.*(?:^|&)(expanders=[^&]+).*/,"$1"):"",j;
if(d.each(function(){a(this).data("tab-name")&&e.push({$tab:a(this),name:a(this).data("tab-name")})}),d.on("click",function(d,e){var f=e&&e.tags?e.tags:"",g=e&&e.expanders?e.expanders:"";
return c.data("disabled")?!1:a(".b-tabs__item-title-link",this).length?(window.location.href=a(".b-tabs__item-title-link",this).attr("href"),!1):(c.data("namesEnabled","true"),
b(a(this),c,f,g),a(window).trigger("resize"),!1)}),f.length&&e.length)for(j=0;j<e.length;j++)if(g===e[j].name){e[j].$tab.trigger("click",{tags:h,expanders:i
});break}d.filter(".b-tabs__item-title_state_current").length||(b(d.eq(0),c),c.data("namesEnabled","true"))})},a(function(){a(".b-tabs").bTabs(),a(document).on("click",".b-tabs__tab-open",function(b){
if(!a(this).attr("href").match(/^\#/))return!1;var c=a(this).attr("href").replace(/^[^#]*#/,"");return a(".b-tabs__item-title[data-tab-name="+c+"]").click(),
!1})})}(jQuery),function(){$(function(){return $.liveTooltip({selector:".b-tooltip",cancelSelector:".no-tooltip"}),$.liveTooltip({selector:".tooltip",cancelSelector:".no-tooltip"
})})}.call(this),$(function(){function a(a){return/^(([1-9]|[1-9][0-9]|1[0-9]{2}|2([0-4][0-9]|5[0-5]))\.)(([0-9]|[1-9][0-9]|1[0-9]{2}|2([0-4][0-9]|5[0-5]))\.){2}([0-9]|[1-9][0-9]|1[0-9]{2}|2([0-4][0-9]|5[0-5]))$/i.test(a);
}function b(a){var b=a;return a.hasClass("i-dropdown")&&(b=a.parent().find("div.b-dropdown")),a.hasClass("b-input-file__input")&&(multifile=a.MultiFile("data"),
b=multifile.block),b}function c(a,b){b.is(":checkbox")&&(b=b.closest(".b-checkbox"));var c=b.outerWidth(!0)+1;if(b.parent(".i-validate__field-wrapper").length){
if(b.parent(".i-validate__field-wrapper").find(".i-validate__short-error").text()==a.text())return!1}else{b.parent().find(".i-validate__field-wrapper:empty").remove();
try{var e=$('<span class="b-validate__field-wrapper i-validate__field-wrapper"></span>');b.hasClass("b-input-file")||e.width(c),b.wrap(e)}catch(f){window.console&&console.log&&console.log(f.message);
}}if(b.closest(".i-validate__field-wrapper").find(".i-validate__short-error, .i-validate__full-error").remove(),a){if($(a).addClass("b-validate__short-error i-validate__short-error"),
b.hasClass("b-input-file")){var h=b.find(".b-input-file__input").MultiFile("data");h.removeError(),b.removeClass("glamor_error_border"),h.showError(a.text());
}else $(a).insertAfter(b);var i=b.parent(".i-validate__field-wrapper"),j=$(".i-validate__short-error",i);j.css({top:b.outerHeight()}),g(i,j)&&(j.width(b.outerWidth()).addClass("b-validate__short-error_state_preview").append('<span class="b-validate__expand-error i-validate__expand-error"></span>').after('<span class="b-validate__full-error i-validate__full-error">'+a.text()+'<span class="b-validate__collapse-error i-validate__collapse-error"></span></span>'),
$(".i-validate__full-error",i).css({paddingTop:b.outerHeight()+10}),d(i,b))}}function d(a,b){var c=0,d=0;a.on("click",".i-validate__expand-error",function(){
e(a),b.focus()}),a.on("click",".i-validate__collapse-error",function(){f(a)}),b.on("click focus",function(){c=1,d=0,e(a),$(this).off("blur mouseout").on("blur",function(){
f(a),c=0})}).on("mouseover",function(){return c?!1:(d=1,e(a),void $(this).off("blur mouseout").on("mouseout",function(){f(a),d=0}))}),b.is(":focus")?e(a):f(a);
}function e(a){a.css("zIndex",100),$(".i-validate__full-error",a).show()}function f(a){a.css("zIndex",1),$(".i-validate__full-error",a).hide()}function g(a,b){
return b.width()>a.width()}var h=ru?"Анкета заполнена с ошибками":"There are errors or missing fields in the form";if($.extend(!0,$.validator.messages,{
required:ru?"Не заполнено обязательное поле":"Required field missing",remote:ru?"Пожалуйста, исправьте значение":"Please correct this value",email:ru?"Пожалуйста, введите правильный e-mail адрес":"Please pass correct e-mail",
url:ru?"Пожалуйста, введите правильный URL":"Please pass correct URL",date:ru?"Пожалуйста, введите правильную дату":"Please pass correct data",dateISO:ru?"Пожалуйста, введите правильную дату (ISO)":"Please pass correct ISO data",
number:ru?"Пожалуйста, введите правильное число":"Please pass correct number",digits:ru?"В этом поле допустимы только цифры":"This field required a digits",
equalTo:ru?"Пожалуйста, введите то же значение снова":"Please, type the same value again",accept:ru?"Пожалуйста, проверьте значение поля":"Please, check this value",
ascii:ru?"Пожалуйста, введите поле по-английски":"Please, type the field in latin",reqrus:ru?"Пожалуйста, введите поле по-русски":"Please, type the field in cyrillic",
onlyrus:ru?"Пожалуйста, введите только русские буквы":"Please, type the field only in cyrillic",creditcard:ru?"Пожалуйста, введите правильный номер кредитной карты":"Please, type correct credit card number",
maxlength:$.validator.format(ru?"Пожалуйста, введите не более {0} символов":"Please enter no more than {0} characters"),minlength:$.validator.format(ru?"Пожалуйста, введите не менее {0} символов":"Please enter no less than {0} characters"),
range:$.validator.format(ru?"Пожалуйста, введите число от {0} до {1}":"Please, enter a number between {0} and {1}"),max:$.validator.format(ru?"Пожалуйста, введите число, не превышающее {0}":"Please enter a number less than {0}"),
min:$.validator.format(ru?"Пожалуйста, введите число, превышающее {0}":"Please, enter a number more than {1}"),rangelength:$.validator.format(ru?"Пожалуйста, введите слово длиной от {0} до {1} символов":"Please enter no more than {0} and no less than {1} characters"),
valid_ip:"Неправильно указан IP-адрес",dname:"Неправильно указано имя домена",real_ip:"Неправильно указан белый IP-адрес"}),$.fn.get_clear_value=function(a){
return name_value=$(this).attr("placeholder"),a==name_value?"":a},$.fn.optional_ok=function(a){return a.length?0:$(this).filter("[class $= required]").length?0:1;
},jQuery.validator.addMethod("dname",function(a,b){return $(b).optional_ok(a)?1:$(b).hasClass("allow_multi")?$(b).hasClass("no_idn")?/xn\-\-/i.test(a)?0:/^((\*\.){0,1}([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,8)}$/i.test(a):/^((\*\.){0,1}([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,8})$/i.test(a):$(b).hasClass("no_idn")?/xn\-\-/i.test(a)?0:/^(([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,8})$/i.test(a):/^(([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,8})$/i.test(a);
}),jQuery.validator.addMethod("real_ip",function(b,c){return $(c).optional_ok(b)?1:!/^10(\.[0-9]+){3}$/i.test(b)&&!/^172\.(1[6-9]|2[0-9]|3[01])(\.[0-9]+){2}$/i.test(b)&&!/^192\.168(\.[0-9]+){2}$/i.test(b)&&a(b);
}),jQuery.validator.addMethod("valid_ip",function(b,c){if($(c).optional_ok(b))return 1;if($(c).hasClass("allow_ipv6")){var d=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/i.test(b);
if(d)return 1}return a(b)}),jQuery.validator.addMethod("required",function(a,b,c){if(!this.depend(c,b))return"dependency-mismatch";if($(b).attr("placeholder")&&$(b).attr("placeholder")===a)return!1;
if("select"===b.nodeName.toLowerCase()){var d=$(b).val();return d&&d.length>0}return this.checkable(b)?this.getLength(a,b)>0:$.trim(a).length>0}),jQuery.validator.setDefaults({
errorClass:"glamor_error_border",validClass:"glamor_border",errorElement:"span",ignoreTitle:!0,errorPlacement:function(a,d){if(a){var e=b($(d));c(a,e)}
return 1},success:function(a){},submitHandler:function(a){$(a).unbind("submit").submit()},highlight:function(a,c){var d=b($(a));d.addClass(c),$(".i-validate__header-error-wrapper",$(this.currentForm)).length&&!$(".i-validate__header-error",$(this.currentForm)).length&&$(".i-validate__header-error-wrapper",$(this.currentForm)).append('<span class="b-validate__header-error i-validate__header-error">'+h+"</span>");
},unhighlight:function(a,c,d){var e=b($(a));e.removeClass(c).nextAll(".i-validate__short-error, .i-validate__full-error").remove(),!$("."+c,$(this.currentForm)).length&&$(".i-validate__header-error",$(this.currentForm)).length&&$(".i-validate__header-error",$(this.currentForm)).remove();
}}),Site.ValidationErrors){var i=Site.ValidationErrors,j=i.length;j&&$(".i-validate__header-error-wrapper").length&&!$(".i-validate__header-error").length&&$(".i-validate__header-error-wrapper").append('<span class="b-validate__header-error i-validate__header-error">'+h+"</span>");
for(var k=0;j>k;k++)$(i[k].id).addClass("glamor_error_border"),c($("<span>"+i[k].text+"</span>"),$(i[k].id))}$(".i-validate_init_default").each(function(){
$(this).validate()})}),function(window,a){function b(){function b(){$.when(i).then(function(){m=grecaptcha.render(n,o)})}function c(){$.when(i).then(function(){
grecaptcha.reset(m)})}function d(){var a=new Site.App.Auth.Modules.Loader,b=!1;setTimeout(function(){1!=b&&i.reject("load fail")},h),a.load("https://www.google.com/recaptcha/api.js?hl="+lang+"&render=explicit&onload=captchaMainResolveCallback").done(function(a,c,d){
"success"==c&&(b=!0)})}function e(){l=!0,i.resolve()}function f(){var b=window.captchaMainResolveCallback;if(b&&b.resolveCallbacksList){for(var c=b.resolveCallbacksList,d=c.length,f=0;d>f;f++)c[f]();
try{delete window.captchaMainResolveCallback}catch(g){window.captchaMainResolveCallback=a}}e()}function g(){window.captchaMainResolveCallback?window.captchaMainResolveCallback.resolveCallbacksList.push(e):(f.resolveCallbacksList=[],
window.captchaMainResolveCallback=f)}var h=6e3,i=$.Deferred(),j=null,k=!1,l=!1,m=null,n=null,o={sitekey:Site.Config.Recaptcha.Key};return this.state=i.promise(),
this.load=function(){return this.isLoaded()||d(),this},this.options=function(a){return o=$.extend(o,a),this},this.renderTo=function(a){return n=a,j=$("#"+n),
this.show(),null===m?b():c(),this},this.show=function(){return j.show(),k=!0,this},this.hide=function(){return j.hide(),k=!1,this},this.isShown=function(){
return k},this.isLoaded=function(){return l},this.restore=function(){return m=null,this},g(),this}Site.namespace("Site.App.Auth.Modules.Recaptcha",b)}(this),
function(){function a(){}var b=new Site.App.Auth.Modules.Loader,c,d;a.prototype.authorizeScriptLoad=function(a){var d=$.Deferred();return a?d.resolve():(c=b.load(Site.Config.JS.Auth),
$.when.apply(null,[c]).then(function(a){d.resolve()}).fail(function(a){d.reject()})),d.promise()},Site.namespace("Site.App.Auth.Modules.AuthorizeFormLoader",a);
}(),function(){Site.namespace("Site.App.Auth.Modules.AuthorizeFormHelper",{setActiveTab:function(a){this.clearFormErrors(),a&&a.length||(a="login"),"register"===a?$(".b-tabs__item-title",".b-tabs-auth").eq(0).click().next().find(".b-registration-form__field-email").focus():"login"===a&&$(".b-tabs__item-title",".b-tabs-auth").eq(1).click().next().find(".b-authorize-form__field-login").focus();
},setSmsSession:function(a){$(".b-authorize-sms__session-id").html(a.sms_session_id),$(".b-authorize-sms__field-session-id").val(a.sms_session_id)},setSmsSessionLoader:function(a){
$(".b-authorize-sms__session-id").html(a),$(".b-authorize-sms__field-session-id").val("")},refreshAfterLogin:function(a,b){$(".b-authorize__popup").hasClass("no-reload")||(b&&b.redirect?window.location.href=b.redirect:window.location.reload(!0)),
$(".b-authorize__popup").removeClass("no-reload")},beforeFormSubmit:function(){$(".i-auth-sms__resend-button").attr("disabled","disabled")},disableBtn:function(a){
$(a).prop({disabled:!0})},enableBtn:function(a){$(a).prop({disabled:!1})},hasSession:function(){return 1==$.cookie("is_authorized")},isAuthRoute:function(a,b){
if(/^(?:javascript\:|mailto\:)/.test(b))return!1;if(/^#.*?/.test(b))return!1;for(var c=auth_paths.length-1;-1!=c;c--){var d=auth_paths[c],e=new RegExp(d+"($|\\?)","gi"),f=e.exec(a);
if(null!==f)return!0}return!1},checkCookieLoginStateAndMutateDOM:function(a){var b=1==$.cookie("ever_login")?"login":"register",c=$(".b-authorize__popup");
this.setActiveTab(b),a?c.addClass("no-reload"):c.removeClass("no-reload")},locationToHrefByEl:function(a){var b=a.get(0).href;if(REGRU.is_production){var c=/^http\:(.+)/.exec(b);
null!==c&&(b="https:"+c[1])}window.location.href=b},formPropertiesMutateAndSubmit:function(a){if(a.addClass("no-auth"),REGRU.is_production){var b=a.get(0).action,c=/^http\:(.+)/.exec(b);
null!==c&&(b="https:"+c[1],a.attr("action",b))}if(a.attr("onsubmit")){var d=$("<input type='submit' style='display:none' />");a.append(d),d.trigger("click");
}else setTimeout(function(){a.submit()},15)},clearFormErrors:function(){return $(".b-authorize-form__errors,.b-registration-form__errors,.b-authorize-social__bind-errors,.b-authorize-social__registration-errors").empty();
},renderFormErrors:function(a){$(".b-authorize-form__errors,.b-registration-form__errors,.b-authorize-social__bind-errors,.b-authorize-social__registration-errors").append(a);
},translateCancelAuthToEl:function(a){$("body").one("cancel.auth",function(){a.trigger("cancel.auth")})},authCaptchaSuccessfulSubmit:function(){authorize_config.auth_disabled||$(".b-authorize-form__submit-btn").prop({
disabled:!1})},isAuthForm:function(){return $(".b-authorize-form").length},isSmsForm:function(){return $(".b-authorize-sms").length},isSocialForm:function(){
return $(".b-authorize-social").length},createValidateError:function(a){return $('<div class="b-authorize-form__error-item">'+a+"</div>")},errorTextMapper:function(a){
return Site.App.Auth.Modules.AuthorizeFormHelper.createValidateError(a.text)},placeholderFallback:function(a){Modernizr.input.placeholder||"undefined"==typeof $.fn.placeholder||a.placeholder();
},createStaticForm:function(){var a=$(".b-authorize__popup");Site.App.Auth.Modules.AuthorizeForm.getInstance().setActiveForm(REGRU.mode),$(".b-content__floated-wrapper").append(a),
a.addClass("b-authorize__popup_type_static").show(),Site.App.Auth.Modules.AuthorizeFormHelper.placeholderFallback(a)},getRandom:function(a){return Math.floor(Math.random()*(a?a:10001));
},getNoCache:function(){return"?nocache="+this.getRandom()},clearCookie:function(){$.cookie("auth_need_recaptcha",null,{path:"/",expires:-1}),$.cookie("auth_ban_timeout",null,{
path:"/",expires:-1})},serializeForm:function(a){var b=$(a).serializeArray(),c=_.object(_.pluck(b,"name"),_.pluck(b,"value"));return c},sendErrorToGA:function(a){
Site&&Site.Analytics.IsEnabled.google&&ga&&ga("send","event","form-errors","www.reg.ru",a.code)},showError:function(){alert(t("common.SERVER_ERROR"))}});
}(),function(){function a(){this.init()}var b=Site.App.Auth.Modules.AuthorizeFormHelper,c=null,d=null;a.prototype.init=function(){this.loader=new Site.App.Auth.Modules.AuthorizeFormLoader,
this.initHandlers()},a.prototype.loadAuthorizeForm=function(){var a=$.Deferred(),b=this.formIsLoaded();return b?a.resolve():this.loader.authorizeScriptLoad(b).then(this.initAuthorizeForm.bind(this)).then(function(){
a.resolve()}).fail(function(){a.reject()}),a.then(function(){return this.formIsLoaded()&&c.init(),!0}.bind(this)),a.promise()},a.prototype.initAuthorizeForm=function(){
return c=Site.App.Auth.Modules.AuthorizeForm.getInstance(),d=Site.App.Auth.Modules.AuthorizeSocial.getInstance(),!0},a.prototype.formIsLoaded=function(){
return c&&d},a.prototype.initHandlers=function(){var a=this;$(".i-auth__open-registr-tab").on("click",this.handleClickOpenPopup.bind(this,"register")),
$(".i-auth__open-login-tab").on("click",this.handleClickOpenPopup.bind(this,"login")),$(".i-auth-show").on("click",function(){return a.showAuthForm(),!1;
}),$("body").on("click","a:not(.no-auth,.i-post-link)",function(b){a.anchorClick(this,b)}),$("body").on("submit","form:not(.no-auth)",function(b){a.formSubmit(this,b);
}),$(".b-authorize__popup .b-popup__trigger-close").on("click",this.clearPopupForm),this.prefetchAuthorizeScript()},a.prototype.prefetchAuthorizeScript=function(){
Site.Config.JS.Auth&&Site.Config.JS.Auth.length&&$("<link>").attr("rel","prefetch").attr("href",Site.Config.JS.Auth).appendTo("head")},a.prototype.clearPopupForm=function(){
$(".b-authorize__content-wrapper").html("")},a.prototype.showAuthPopup=function(a){var b=$.Deferred();return REGRU.mode=a,"on"==$("#block_popup").data("status")?b.reject().promise():(this.loadAuthorizeForm().then(function(){
return c.showForm(),!0}).then(function(){b.resolve()}),b.promise())},a.prototype.showAuthForm=function(){this.loadAuthorizeForm().then(function(){c.showAuthForm();
})},a.prototype.anchorClick=function(a,d){var e=$(a),f=!b.hasSession()&&(b.isAuthRoute(a.href,e.attr("href"))||e.hasClass("need-auth"));return this.loadAuthorizeForm().then(function(){
c.anchorClick(a,d)}),f?(d.preventDefault(),!1):void 0},a.prototype.formSubmit=function(a,d){var e=$(a),f=a.action;return this.loadAuthorizeForm().then(function(){
c.formSubmit(a,d)}),f&&""!==f||(f=window.location.href),b.hasSession()||!b.isAuthRoute(f,e.attr("action"))&&!e.hasClass("need-auth")?void 0:(d.preventDefault(),
!1)},a.prototype.authorized=function(a){var b=$.Deferred();return this.loadAuthorizeForm().then(function(){var d=c;d.authorized().then(d.conditionShowForm.bind(d,a)).then(function(){
b.resolve()})}),b.promise()},a.prototype.handleClickOpenPopup=function(a,b){return this.showAuthPopup(a),!1},Site.namespace("Site.App.Auth.Managers.AuthorizeFormManager",new a);
}(),function(a){a.fn.extend({complexify:function(b,c){function d(a,b){for(var c=a.length-1;c>=0;c--)if(b[0]<=a.charCodeAt(c)&&a.charCodeAt(c)<=b[1])return b[1]-b[0]+1;
return 0}function e(c){if("strict"===b.banmode){for(var d=0;d<b.bannedPasswords.length;d++)if(-1!==b.bannedPasswords[d].indexOf(c))return!0;return!1}return a.inArray(c,b.bannedPasswords)>-1?!0:!1;
}function f(){var f=a(this).val(),g=0,i=!1,j=0;if(e(f))g=1;else for(var k=h.length-1;k>=0;k--)g+=d(f,h[k]);g=Math.log(Math.pow(g,f.length))*(1/b.strengthScaleFactor),
g=g/b.maxComplexity*100,g=g>100?100:g,g>30&&60>=g?j=1:g>60&&80>=g?j=2:g>80&&(j=3),c.call(this,{Status:g>b.minComplexity&&f.length>=b.minimumChars,Grade:{
Complexity:g,Level:j},Trigger:{Length:f.length<b.minimumChars,Complexity:g<b.minComplexity}})}var g=g||[],h=[[48,57],[65,90],[97,122],[33,47],[58,64],[91,96],[123,126],[128,255],[256,383],[384,591],[592,687],[688,767],[768,879],[880,1023],[1024,1279],[1328,1423],[1424,1535],[1536,1791],[1792,1871],[1920,1983],[2304,2431],[2432,2559],[2560,2687],[2688,2815],[2816,2943],[2944,3071],[3072,3199],[3200,3327],[3328,3455],[3456,3583],[3584,3711],[3712,3839],[3840,4095],[4096,4255],[4256,4351],[4352,4607],[4608,4991],[5024,5119],[5120,5759],[5760,5791],[5792,5887],[6016,6143],[6144,6319],[7680,7935],[7936,8191],[8192,8303],[8304,8351],[8352,8399],[8400,8447],[8448,8527],[8528,8591],[8592,8703],[8704,8959],[8960,9215],[9216,9279],[9280,9311],[9312,9471],[9472,9599],[9600,9631],[9632,9727],[9728,9983],[9984,10175],[10240,10495],[11904,12031],[12032,12255],[12272,12287],[12288,12351],[12352,12447],[12448,12543],[12544,12591],[12592,12687],[12688,12703],[12704,12735],[12800,13055],[13056,13311],[13312,19893],[19968,40959],[40960,42127],[42128,42191],[44032,55203],[55296,56191],[56192,56319],[56320,57343],[57344,63743],[63744,64255],[64256,64335],[64336,65023],[65056,65071],[65072,65103],[65104,65135],[65136,65278],[65279,65279],[65280,65519],[65520,65533]],i={
minComplexity:20,maxComplexity:150,minimumChars:8,strengthScaleFactor:1,bannedPasswords:g,banmode:"strict"};return a.isFunction(b)&&!c&&(c=b,b={}),b=a.extend(i,b),
this.each(function(){a(this).bind("keyup focus",f)})}})}(jQuery);var PassMeter=function(){var a=function(a,b,c){this.elem=a,this.form=b,this.$elem=$(a),
this.$form=$(b),this.$body=$("body"),this.password_check_status=!0,this.$unmet="",this.popup_template=JST.passmeter(),this.$popup=$(this.popup_template),
this.hideClass="pass-meter-unmet-len_visibility_hidden",this.ru=c.ru,this.password_min_length=c.password_min_length||6,this.password_scale_factor=c.password_scale_factor||.8,
this.password_min_level=c.password_min_level||20,this.password_max_level=c.password_max_level||150,this.status_callback=c.status_callback||function(){},
this.$popup.appendTo(this.$form),this.submit_handler=function(a){return a.preventDefault(),!1},this.real_submit=c.on_real_submit||this.submit_handler,this.fake_submit=c.on_fake_submit||this.submit_handler,
this.popover_level_desc=[t("passmeter.weak"),t("passmeter.average"),t("passmeter.strong"),t("passmeter.very_strong")],this.popover_unmet_length=[t("passmeter.minimum_of"),this.password_min_length,t("passmeter.characters_at_least"),this.password_min_level].join(" ")+t("passmeter.in_complexity"),
this.popover_title=t("passmeter.password_strength"),this.popover_complexity=t("passmeter.complexity")};return a.prototype={constructor:a,attach_checkup:function(){
return this.$popup.find(".b-passmeter__title").html(this.popover_title),this.$unmet=this.$popup.find(".pass-meter-unmet-len").html(this.popover_unmet_length),
this.$elem.complexify({strengthScaleFactor:this.password_scale_factor,minimumChars:this.password_min_length,minComplexity:this.password_min_level,maxComplexity:this.password_max_level
},_.bind(this.check_cb,this)),this.grant_submit(this.password_check_status),this},check_cb:function(a){return this.password_check_status=a.Status,this.$popup.find(".pass-meter-status").text(this.popover_level_desc[a.Grade.Level]+" ("+this.popover_complexity+" "+Math.round(a.Grade.Complexity)+"%)"),
a.Trigger.Length||a.Trigger.Complexity?this.$unmet.removeClass(this.hideClass):this.$unmet.addClass(this.hideClass),this.$popup.find(".pass-meter-bar").css({
width:a.Grade.Complexity+"%"}).removeClass().addClass("pass-meter-bar pass-meter-lvl"+a.Grade.Level),this.grant_submit(a.Status),this},grant_submit:function(a){
return a?this.$form.find(".button-green-forward[type=submit]").removeAttr("disabled"):this.$form.find(".button-green-forward[type=submit]").attr("disabled","disabled"),
this.status_callback(a),this.$form.off("submit").on("submit",a?this.real_submit:this.fake_submit),this},set_real_submit:function(a){return this.real_submit=a,
this},refresh:function(){return this.$elem.trigger("keyup"),this}},a}();!function(){function a(a,b,c){var d=a,e=".b-validate-inline",f="b-validate-inline_status_ok",g="b-validate-inline_status_error",h=b.html().length;
c.removeClass("glamor_error_border"),h?c.closest(d).find(e).addClass(g).removeClass(f):c.closest(d).find(e).removeClass(g).addClass(f)}function b(a){var b=$(a+" .b-validate-inline");
b.length||$(a).append($("<div>",{"class":"b-validate-inline"}))}Site.namespace("Site.App.Validator.Inline",{create:function(c,d,e){var f=$(c);b(d),f.validate({
ignore:[],rules:e,onsubmit:!1,onkeyup:function(){f.valid()},errorPlacement:function(b,c){a(d,b,c)},invalidHandler:function(a){return a.preventDefault(),
a.stopPropagation(),!1}})}})}();var emailRegexp=/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,loginRegexp=/^[a-zA-Z0-9_.-]+$/;jQuery.validator.addMethod("reg_valid_email",function(a,b){
return emailRegexp.test(a)},t("authorize.auth.uncorrect_email")),jQuery.validator.addMethod("auth_valid_email_login",function(a,b){return emailRegexp.test(a)||loginRegexp.test(a);
},t("authorize.auth.uncorrect_email_or_login")),jQuery.validator.addMethod("auth_valid_login",function(a,b){return loginRegexp.test(a)},t("authorize.auth.uncorrect_login")),
jQuery.validator.addMethod("password_length",function(a,b){return 6<=a.length&&a.length<=32},t("authorize.auth.uncorrect_login")),Site.namespace("Site.App.Validator.Rules",{
password:{password:{required:!0,password_length:!0}},authorizeForm:{login:{required:!0,auth_valid_email_login:!0},password:{required:!0}},forgotPasswordForm:{
email:{required:!0,auth_valid_email_login:!0}},registrationForm:{email:{required:!0,reg_valid_email:!0}}}),$(function(){function a(){Site.App.Validator.Inline.create(".b-user-password__form",".b-user-password__wrap-new-pwd",Site.App.Validator.Rules.password);
}function b(){var a=0-Math.round($(".b-passmeter").outerHeight()/2);$(".b-passmeter").css("margin-top",a)}var c=new PassMeter("#change-password-new","#newpass",{
ru:ru,on_real_submit:function(){},status_callback:function(a){var c=$("#newpass button[type=submit]");a?c.removeAttr("disabled"):c.attr("disabled","disabled"),
b()}});c.attach_checkup().refresh(),a(),$(".b-passmeter_type_popover").addClass("b-user-password__popover")}),function(){function a(){}function b(){var a=JST["b-loading"]({
wrapped:!0,bgColor:"invert"});$(".b-welcome-popup__window").prepend(a)}var c=null;a.getInstance=function(){return c||(c=new a),c},a.prototype.init=function(a){
this.options=a,this.$popup=$('<div class="b-welcome-popup">'),$("body").append(this.$popup)},a.prototype.initHandlers=function(){this.$popup.on("click",".b-welcome-popup__btn",this.hide.bind(this));
},a.prototype.show=function(){this.$popup.html(JST["b-welcome-popup"](this.options)),this.initHandlers()},a.prototype.hide=function(){this.$popup.find(".b-popup").remove();
},a.prototype.handleClickContinueBtn=function(){"/"==document.location.pathname?(b(),document.location.href="/user"):this.hide()},Site.namespace("Site.App.Views.WelcomePopup",{
getInstance:a.getInstance})}(),function(){function a(){this.init()}var b=null,c=null;a.getInstance=function(){return b||(b=new a),b},a.prototype.init=function(){
this.loader=new Site.App.Auth.Modules.Loader,this.initHandlers(),this.prefetchBugReporterScript()},a.prototype.loadBugReporterAsync=function(){var a=this,b=$.Deferred();
return this.isReporterLoaded()?b.resolve():this.loader.customLoad(Site.Config.JS.BugReporter).then(function(){a.initBugReporter(),b.resolve()}).fail(function(){
b.reject()}),b.then(function(){c.init(a.getSelectionText(),a.getSelectionContext())}),b.promise()},a.prototype.initBugReporter=function(){return c=Site.App.BugReporter.Core.getInstance(),
!0},a.prototype.isReporterLoaded=function(){return!!c},a.prototype.initHandlers=function(){var a=this;$("body").on("keyup",function(b){return b.ctrlKey&&13===b.keyCode?a.keyHandler(b):void 0;
}).on("keydown",function(b){return b.metaKey&&13===b.keyCode?a.keyHandler(b):void 0})},a.prototype.keyHandler=function(a){return null===a.target.className.match("ctrl-enter-submit")&&this.openPopup(),
!1},a.prototype.getSelectionText=function(){var a="";return window.getSelection?a=window.getSelection().toString():document.selection&&"Control"!==document.selection.type&&(a=document.selection.createRange().text),
a},a.prototype.getSelectionContext=function(){var a,b,c,d,e,f=!1,g=200;return window.getSelection?(a=window.getSelection(),a.anchorNode?(c=a.anchorNode.compareDocumentPosition(a.focusNode),
(!c&&a.anchorOffset>a.focusOffset||c===Node.DOCUMENT_POSITION_PRECEDING)&&(f=!0),f?(d=a.focusOffset>=g?-g:0,e=a.anchorNode.length-a.anchorOffset>=g?a.anchorOffset+g:a.anchorNode.length,
b=document.createRange(),b.setStart(a.focusNode,d),b.setEnd(a.anchorNode,e)):(d=a.anchorOffset>=g?-g:0,e=a.focusNode.length-a.focusOffset>=g?a.focusOffset+g:a.focusNode.length,
b=document.createRange(),b.setStart(a.anchorNode,d),b.setEnd(a.focusNode,e)),b.toString()):""):document.selection&&"Control"!==document.selection.type?(b=document.selection.createRange(),
b.moveStart("character",-g),b.moveEnd("character",g),b.text):void 0},a.prototype.prefetchBugReporterScript=function(){Site.Config.JS.BugReporter&&Site.Config.JS.BugReporter.length&&$("<link>",{
rel:"prefetch",href:Site.Config.JS.BugReporter}).appendTo("head")},a.prototype.openPopup=function(){this.loadBugReporterAsync().then(function(){c.showReporter();
})},Site.namespace("Site.App.BugReporter.Manager",{getInstance:a.getInstance}),Site.App.BugReporter.Manager.getInstance()}(),function(){function a(a){this.validateSource(a),
this.exceptionCases(a),this.index=b(a)}function b(a){for(var b={},c=a.messages||a.errors||[],d=c.length,e=0;d>e;e++)b[c[e].code]=c[e];return b}a.prototype.validateSource=function(a){
a.constructor===Object?this.source=a:this.source={success:0}},a.prototype.isSuccessful=function(){return!!this.source.success},a.prototype.isFailure=function(){
return!this.source.success},a.prototype.errorMap=function(a){for(var b=[],c=this.source.errors||[],d=c.length,e=0;d>e;e++)b.push(a(c[e]));return b},a.prototype.map=function(a,b){
for(var c=[],d=this.source.messages||[],e=d.length,f=0;e>f;f++)b&&b!=d[f].type||c.push(a(d[f]));return c},a.prototype.reduce=function(){return this.source.messages.reduce(arguments);
},a.prototype.hasErrorCode=function(a){return a in this.index},a.prototype.hasMessageCode=function(a){return a in this.index},a.prototype.getErrorByCode=function(a){
return this.index[a]||null},a.prototype.getMessageByCode=function(a){return this.index[a]||null},a.prototype.getSource=function(){return this.source},a.prototype.get=function(a){
return this.source[a]||null},a.prototype.exceptionCases=function(){if("success"in this.source||(this.source.success=1),this.result_code&&"ok"==this.result_code&&(this.source.success=1),
this.source.error_code&&this.source.error_code.length){this.source.success=0;var a={code:this.source.error_code,text:this.source.error_text};this.source.errors&&this.source.errors.length?this.source.errors.push(a):this.source.errors=[a];
}},Site.namespace("Site.App.Auth.Modules.ResponseValidator",{create:function(b){return new a(b)}})}(),function(){function a(){}function b(a){return $.ajax({
type:a.type||"POST",url:a.url,data:a.data||{}})}function c(a){$(".b-confirmation-email__message-item").empty().bMessage(a.text,"done","",{no_indent:1}),
$(".b-confirmation-email__message-item .b-message").removeClass("l-margin_bottom-normal")}function d(a){$(".b-confirmation-email__errors").empty().append(a);
}function e(a,b){return"error"==b.type&&a.push($('<div class="b-confirmation-email__error-item">'+b.text+"</div>")),a}function f(){var a=JST["b-loading"]({
wrapped:!0,bgColor:"invert"});$(".b-confirmation-email__window").prepend(a)}function g(){$(".b-loading").remove()}var h=null,i=Site.App.Auth.Modules.ResponseValidator;
a.getInstance=function(){return h||(h=new a),h},a.prototype.init=function(){var a=$(".b-confirmation-email");return a.length?this.$popup=a:(this.$popup=$('<div class="b-confirmation-email">'),
$("body").append(this.$popup)),this.initHandlers(),this.show()},a.prototype.initHandlers=function(){this.$popup.off("click").on("click",".b-confirmation-email__confirm-btn",this.handleClickConfirmBtn.bind(this));
},a.prototype.handleClickConfirmBtn=function(){var a=this;f(),b({url:"/user/resend_confirmation_letter"}).done(this.confirmationRequestDone.bind(this)).fail(function(b){
a.defer.reject(b)})},a.prototype.confirmationRequestDone=function(a){var b=i.create(a),f=null;b.isSuccessful()?(f=b.getMessageByCode("EMAIL_CONFIRMAION_TOKEN_WAS_SENT"),
f&&c(f),this.defer.resolve()):d(b.reduce(e,[])),g()},a.prototype.show=function(){return this.defer=$.Deferred(),this.$popup.html(JST["b-confirmation-email"]()),
this.defer.promise()},a.prototype.hide=function(){this.$popup.find(".b-popup").remove()},Site.namespace("Site.App.Views.ConfirmationEmail",{getInstance:a.getInstance
})}(),$(function(){Site.Analytics&&Site.Analytics.EventHandlers||Site.namespace("Site.Analytics.EventHandlers"),$(document).on("submit",".i-analytics",function(){
var a=$(this),b=Object.keys(Site.Analytics.EventHandlers),c=[];return _.each(b,function(b){a.hasClass("i-analytics_event_"+b)&&c.push(Site.Analytics.EventHandlers[b](a));
}),$.when.apply(null,c).always(function(){a.removeClass("i-analytics").submit()}),!1}).on("click",".i-analytics",function(){var a=$(this),b=Object.keys(Site.Analytics.EventHandlers),c=[],d="_blank"===a.attr("target"),e=a.attr("href"),f,g="submit"===a.attr("type");
if(!a.attr("disabled")&&!a.is("form"))return g&&(f=a.closest("form"),g=!!f.length),_.each(b,function(b){a.hasClass("i-analytics_event_"+b)&&Site.Analytics.EventHandlers[b]&&c.push(Site.Analytics.EventHandlers[b](a));
}),$.when.apply(null,c).always(function(){d||(g?f.submit():e&&(document.location=e))}),d})}),Site.Analytics.EventHandlers.google=function(a){var b=$.Deferred(),c={
hitCallback:function(){b.resolve()}};if(!Site.Analytics.IsEnabled.google)return b.reject().promise();var d=a.data("category")||a.data("utm_source"),e=a.data("action")||a.data("utm_medium"),f=a.data("label")||a.data("utm_campaign"),g=a.data("value");
return a.data("utm_term")&&(f="undefined"!=typeof f?f+":"+a.data("utm_term"):a.data("utm_term")),d&&e&&f?("undefined"!=typeof g?ga("send","event",d,e,f,g,c):ga("send","event",d,e,f,c),
b.promise()):b.reject().promise()},Site.Analytics.EventHandlers.ecommerce=function(a){var b=$.Deferred();if(!Site.Analytics.IsEnabled.ecommerce)return b.reject().promise();
var c=a.data("ecommerce-id"),d=Site.Analytics.Ecommerce.addProduct[c];return d?(ga("ec:addProduct",d),ga("ec:setAction","click",{list:d.list}),ga("send","event","Ecommerce","click","Choose",{
hitCallback:function(){b.resolve()}})):b.reject(),b.promise()},Site.Analytics.EventHandlers.seldon=function(a){var b=$.Deferred();return Site.Analytics.IsEnabled.seldon?(ga("send","event","seldon","click",window.location.href,{
hitCallback:function(){b.resolve()}}),b.promise()):b.reject().promise()},function(){window.confirmDialog=function(a,b){if(b.__confirmDialog)return!1;if(a.hasClass("i-data-confirm")||a.data("confirm-message")){
var c=(a.data("confirm-message")||"").replace(/\\n/g,"\n");return b.__confirmDialog=!0,confirm(c)}return!0},window.confirmDialogPromise=function(a,b){var c=$.Deferred(),d=(a.data("confirm-message")||"").replace(/\\n/g,"\n");
return b.__confirmDialog?(c.reject(),c.promise()):(a.hasClass("i-data-confirm")||a.data("confirm-message")?(b.__confirmDialog=!0,glamor_confirm(d,{ok:function(){
c.resolve(),this.close()},cancel:function(){c.reject(),this.close()}},t("common.attention"))):c.resolve(),c.promise())},$("form.i-data-confirm").on("submit",function(a){
return confirmDialog($(this),a)?!0:!1}),$('[type="submit"].i-data-confirm').on("click",function(a){return confirmDialog($(this),a)?!0:(a.preventDefault(),
!1)})}();var inherit=function(){var a=function(){};return function(b,c){a.prototype=c.prototype,b.prototype=new a,b.uber=c.prototype,b.prototype.constructor=b;
}}();window.addEventListener?window.addEventListener("load",buildKeyboardInputs,!1):window.attachEvent&&window.attachEvent("onload",buildKeyboardInputs),
function(a){a(function(){a("body").on("click",".i-post-link",function(b){var c=a(this),d=c.attr("href");return stopEvent(b),confirmDialogPromise(c,b).done(function(){
a('<form method="post" action="'+d+'"><input type="hidden" name="_csrf" value="'+a('meta[name="_csrf"]').attr("content")+'" /></form>').appendTo("body").submit();
}),!1})})}(jQuery),function(a){function b(){var b=a.Deferred(),c=a(".i-webchat__frame").length,d;return c?b.resolve().promise():window.parent!=window?b.reject().promise():(d=a("<img />").attr({
"class":"i-webchat__ping",src:e+"/ping"}).on("error",function(){d&&d.length&&(d.remove(),d=null),b.reject()}).on("load",function(){d&&d.length&&(d.remove(),
d=null),b.resolve()}).appendTo("body"),b.promise())}function c(){var f=d(b),g=d.call(window.Raven||window,(new window.Site.App.Auth.Modules.Loader).load),h=e+"/srs/js/builder.js";
a.when(f()).then(function(){return a.ajax({url:e+"/client/?area=getPostfix",dataType:"jsonp"})}).then(function(a){return g(h+a.postfix)}).fail(function(){
setTimeout(c,5e3)})}var d=window.Raven?window.Raven.wrap:function(a){return a},e=window.REGRU.chat_url.replace(/\/$/,"");return e?void a(document).ready(function(){
window.pm.bind("open_iframe",function(){throw new Error("listeners not ready")}),window.pm.bind("start_minichat",function(){window.Site.Analytics.IsEnabled.google&&ga("send","event","webchat","open","chat",{
nonInteraction:1})}),window.pm.bind("send_minichat",function(){window.Site.Analytics.IsEnabled.google&&ga("send","event","webchat","send")}),c()}):!1}(jQuery),
$(function(){"1"==$.cookie("transition_needs_saving")&&setTimeout(function(){var a=window.currentClient;$.ajax({url:"/misc/referral_transition",data:{os:a.os,
device:a.deviceType,language:navigator.language.replace(/-.+/,"").toUpperCase(),browser:a.browser}})},2e3)}),$(function(){!function(){0!==$(".google-src-text").length&&$(".button-18, .button-20, .button-24, .button-40").each(function(){
var a=$(this).text();$(this).html('<b title="'+a+'">'+a+"</b>")})}(),$("a[rel~=disabled]").live("click",function(){return!1}),$("#docs_download li div").hide(),
$(".docs_ltitle").click(function(){var a=$(this).parent().children("div");"active"===a.attr("class")?a.removeClass("active").hide():a.addClass("active").show();
}),"undefined"!=typeof $(".tooltip").Tooltip&&$(".tooltip").Tooltip({show_delay:250,hide_delay:500,fade:200,top:5,left:5}),$(".extPopUp").click(function(){
return extPopUpIE($(this).attr("href")),!1}),$(".document_links .expanded").removeClass("expanded").addClass("collapsed"),$(".document_links h4").click(function(){
var a=$($(this).parents("td"));a.is(".collapsed")?a.removeClass("collapsed").addClass("expanded"):a.removeClass("expanded").addClass("collapsed")}),$(".document_links h4 a").click(function(){
return $(this).parents("h4").click(),!1})}),$.fn.clearTypeFix=$.browser.msie?function(){return this.each(function(){"undefined"!=this.style.filter&&this.style.removeAttribute&&this.style.removeAttribute("filter");
})}:$.noop,$.fn.delay||($.fn.delay=function(a,b){return a=jQuery.fx?jQuery.fx.speeds[a]||a:a,b=b||"fx",this.queue(b,function(){var c=this;setTimeout(function(){
jQuery.dequeue(c,b)},a)})}),$(function(){var a="4em",b="абвгдеёжзийклмнопрстуфхцчшщъыьэяю";$("body").append('<div id="__fonttable_tester__"></div>');var c=$("#__fonttable_tester__");
c.css({position:"absolute",top:0,left:"-9999em",visibility:"hidden",whiteSpace:"nowrap",fontSize:a,lineHeight:a,letterSpacing:"normal",fontWeight:"normal",
fontStyle:"normal",height:a}),c.text(b);var d=c.width()/b.length/c.height();c.remove(),d>=.15&&$("body").addClass("widefont")}),$(document).ready(function(){
var a=$("select#autorenew_flag:selected").attr("value");$("select#autorenew_flag").parent().addClass(1==a?"switch-on":"switch-off").click(function(){var a=$(this);
a.hasClass("switch-off")?($("option",a).removeAttr("selected").filter("[value = 1]").attr("selected","selected"),a.removeClass("switch-off").addClass("switch-on")):($("option",a).removeAttr("selected").filter("[value = 0]").attr("selected","selected"),
a.removeClass("switch-on").addClass("switch-off"))})}),$(function(){$("a[rel*=blank]").attr("target","_blank"),$(window).on("hashchange",function(){$("link[type*=icon]").detach().appendTo("head");
}).trigger("hashchange")}),$(function(){$(".ctrl-enter-submit").bind("keypress",function(a){!a.ctrlKey||10!=a.keyCode&&13!=a.keyCode||$(this).closest("form").submit();
}),$(".enter-submit").bind("keypress",function(a){(10==a.keyCode||13==a.keyCode)&&$(this).closest("form").submit()})}),$(function(){var a=$(".message_box_block_bg");
a.length&&(message_box_block_bg_stretch(),$(window).resize(message_box_block_bg_stretch)),$("a.remove_bid_offer_from_seller").click(function(){var a=$(this),b=a.data("dname"),c=a.data("message_id");
return a.attr("disabled")?!1:($(".b-please-wait").html(ru?"Подождите, пожалуйста.<br />Идёт отправка данных...":"Please wait.<br />Sending data...").show(),
$.ajax({url:"/shopcart/remove_lot_offering_bid",type:"GET",data:{shopcart_id:"shop",domain_name:b,message_id:c},cache:!1}).done(function(b){$(".b-please-wait").hide(),
a.attr({title:"Предложение отклонено",disabled:"disabled"}).html("Предложение отклонено"),$(".to_cart_bid_offer_from_seller").attr({href:"#",disabled:"disabled"
})}).fail(function(a){$(".b-please-wait").hide(),alert("Произошла внутренняя ошибка! Попробуйте повторить позже.")}),!1)}),$("a#message_box_title_skip_all_messages").click(function(){
return $.ajax({url:"/user/skip_all_messages",type:"GET",cache:!1}).done(function(a){$("div.message_box_to_hide").hide(),$("div.message_box_block_bg").hide();
}).fail(function(a){alert("Произошла внутренняя ошибка! Попробуйте повторить попозже.")}),!1})}),function(){function a(a){this.validateSource(a),this.exceptionCases(a),
this.index=b(a)}function b(a){for(var b={},c=a.messages||a.errors||[],d=c.length,e=0;d>e;e++)b[c[e].code]=c[e];return b}a.prototype.validateSource=function(a){
a.constructor===Object?this.source=a:this.source={success:0}},a.prototype.isSuccessful=function(){return!!this.source.success},a.prototype.isFailure=function(){
return!this.source.success},a.prototype.errorMap=function(a){for(var b=[],c=this.source.errors||[],d=c.length,e=0;d>e;e++)b.push(a(c[e]));return b},a.prototype.map=function(a,b){
for(var c=[],d=this.source.messages||[],e=d.length,f=0;e>f;f++)b&&b!=d[f].type||c.push(a(d[f]));return c},a.prototype.reduce=function(){return this.source.messages.reduce(arguments);
},a.prototype.hasErrorCode=function(a){return a in this.index},a.prototype.hasMessageCode=function(a){return a in this.index},a.prototype.getErrorByCode=function(a){
return this.index[a]||null},a.prototype.getMessageByCode=function(a){return this.index[a]||null},a.prototype.getSource=function(){return this.source},a.prototype.get=function(a){
return this.source[a]||null},a.prototype.exceptionCases=function(){if("success"in this.source||(this.source.success=1),this.result_code&&"ok"==this.result_code&&(this.source.success=1),
this.source.error_code&&this.source.error_code.length){this.source.success=0;var a={code:this.source.error_code,text:this.source.error_text};this.source.errors&&this.source.errors.length?this.source.errors.push(a):this.source.errors=[a];
}},Site.namespace("Site.App.Auth.Modules.ResponseValidator",{create:function(b){return new a(b)}})}(),function(){function a(a){this.options=a,$(document).ready(this.init.bind(this)),
this.initHandlers()}var b=Site.App.Auth.Modules.AuthorizeFormHelper,c=Site.App.Auth.Modules.ResponseValidator;a.prototype.init=function(){this.showSmsSession(this.options.sms_session_id_parameter);
var a=this.options.must_wait_parameter;this.resendSmsStatus(1e3*a,0)},a.prototype.initHandlers=function(){var a=this;$(".i-sms_confirm__form").die("submit").live("submit",function(){
return a.smsConfirmation(),!1}),$(".i-sms__resend-button").on("click",function(){$("#sms_popup [name=sms_session_id]").val(""),$("#resend_sms_flag").val("1"),
$(".i-sms_confirm__form").submit(),a.resendSmsStatus()}),$(".back_n_close").live("click",function(){return window.location.href=a.options.cancel_url,!1;
})},a.prototype.resendSmsStatus=function(a,b){var c=a||1e3*this.options.sms_confirmation_resend_time;b?$(".i-sms__resend-button").removeAttr("disabled"):($(".i-sms__resend-button").attr("disabled","disabled"),
setTimeout(function(){$(".i-sms__resend-button").removeAttr("disabled")},c))},a.prototype.smsConfirmation=function(){$("#sms_popup_errors").html(""),$(".b-please-wait").show();
for(var a={ajax:1},b=$("form.i-sms_confirm__form input"),c=0;c<b.length;c++)"checkbox"==$(b[c]).attr("type")?a[b[c].name]=$(b[c]).attr("checked")?"on":"off":a[b[c].name]=b[c].value;
var d=this.options.form_submit_url;"1"==$("#resend_sms_flag").val()&&(d=this.options.sms_send_url||this.options.form_submit_url),$("#resend_sms_flag").val("0"),
this.confirmationRequest(d,a)},a.prototype.confirmationRequest=function(a,c){$.ajax({url:REGRU.site_url_prefix_main+a,type:"POST",data:c,success:this.successConfirmationRequest.bind(this),
error:function(){$(".b-please-wait").hide(),b.showError()},dataType:"jsonp"})},a.prototype.successConfirmationRequest=function(a){var b=c.create(a);b.isFailure()?(this.addErrorText(a.error_text),
b.hasErrorCode("SMS_SEND_BLOCKED")&&setTimeout(function(){window.location.href="/user/authorize?redirect_after_login=/user/welcomepage"},1e4)):a.result_code?a.redirect_url&&setTimeout(function(){
window.location.href=a.redirect_url},2e3):a.redirect_url?window.location.href=a.redirect_url:(this.showSmsSession(a.sms_session_id),this.resendSmsStatus(1e3*a.must_wait,a.errors)),
$(".b-please-wait").hide()},a.prototype.addMessage=function(a){$("#sms_popup_messages").html('<div class="grey_border_block">\n                <p class="green">'+a+"</p>\n            </div>");
},a.prototype.addErrorText=function(a){var b=ru?"Внимание!":"Attention!";$("#sms_popup_errors").html('<div class="grey_border_block">\n                <div class="alert_box">\n                    <strong>'+b+'</strong>\n                        <p class="red">'+a+"</p>\n                </div>\n            </div>");
},a.prototype.showSmsSession=function(a){$("#sms_session_content").remove(),a&&($("#sms_confirm_content").append('<strong id="sms_session_content">(Сессия:'+a+")</strong>"),
$("#sms_popup [name=sms_session_id]").val(a))},Site.namespace("Site.App.Auth.Modules.AuthorizeSmsConfirmation",a)}(),this.JST=this.JST||{},this.JST["b-button"]=function c(a){
var b=[],c={},d,e=a||{};c.getClass=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},a.className?b.push(" "+jade.escape(null==(d=a.className)?"":d)):a.attr&&a.attr.className&&b.push(" "+jade.escape(null==(d=a.attr.className)?"":d));
},c.getAttrs=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},function(){var c=a;if("number"==typeof c.length)for(var e=0,f=c.length;f>e;e++){
var g=c[e];"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}else{var f=0;for(var e in c){f++;var g=c[e];
"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}}}.call(this)};var f="",g="span",h=e.icon_single?e.icon_single:e.icon_left,i=e.color?e.color:"primary",j=e.size?e.size:"normal";
return e.is_price?b.push('<self class="narrow">= 1</self>'):f=e.text,e.attr&&("button"==e.attr.type||"submit"==e.attr.type?g="button":e.attr.href?g="a":e.attr.tag&&(g=e.attr.tag)),
b.push("<"+jade.escape(null==(d=g)?"":d)+' class="b-button b-button_color_'+jade.escape(null==(d=i)?"":d)+" b-button_size_"+jade.escape(null==(d=j)?"":d)),
e.icon_single&&b.push(" b-button_icon_"+jade.escape(null==(d=e.icon_single)?"":d)),e.text_overflow&&b.push(" b-button_transition_off"),e.height_auto&&b.push(" b-button_height_auto"),
e.font_base&&b.push(" b-button_font_base"),e.radius_none&&b.push(" b-button_radius_none"),e.hover_off&&b.push(" b-button_hover_off"),e.block&&b.push(" b-button_style_block"),
e.narrow&&b.push(" b-button_style_narrow"),e.wide&&b.push(" b-button_style_wide"),c.getClass(e),b.push('"'),e.attr&&c.getAttrs(e.attr),b.push(">"),h&&"corner-down"==h?b.push('<i class="b-triangle b-triangle_down b-button__icon-left"></i>'):h&&b.push("<i"+jade.cls(["b-button__icon-left b-font-regicons b-font-regicons_char_"+h],[!0])+"></i>"),
e.text_overflow?b.push("<span"+jade.attr("data-title",e.text,!0,!1)+' class="b-button__text-overflow">'+(null==(d=f)?"":d)+"</span>"):b.push(null==(d=f)?"":d),
e.notifier&&b.push('<span class="b-button__notifier-placeholder"><span'+jade.cls(["b-button__notifier-absolute-wrapper"+(e.notifier_align?" b-button__notifier-absolute-wrapper_align_"+e.notifier_align:"")],[!0])+">"+(null==(d=e.notifier)?"":d)+"</span></span>"),
e.icon_right&&"corner-down"==e.icon_right?b.push('<i class="b-triangle b-triangle_down b-button__icon-right"></i>'):e.icon_right&&"corner-right"==e.icon_right?b.push('<i class="b-triangle b-triangle_right b-button__icon-right"></i>'):e.icon_right&&b.push("<i"+jade.cls(["b-button__icon-right b-font-regicons b-font-regicons_char_"+e.icon_right],[!0])+"></i>"),
e.html_block&&b.push(null==(d=e.html_block)?"":d),b.push("</"+jade.escape(null==(d=g)?"":d)+">"),b.join("")},this.JST=this.JST||{},this.JST["b-message"]=function d(a){
var b=[],c={},d,e=a||{};c.getClass=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},a.className?b.push(" "+jade.escape(null==(d=a.className)?"":d)):a.attr&&a.attr.className&&b.push(" "+jade.escape(null==(d=a.attr.className)?"":d));
},c.getAttrs=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},function(){var c=a;if("number"==typeof c.length)for(var e=0,f=c.length;f>e;e++){
var g=c[e];"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}else{var f=0;for(var e in c){f++;var g=c[e];
"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}}}.call(this)};var f=e.type?e.type:"error";if(b.push('<div class="b-message b-message_type_'+jade.escape(null==(d=f)?"":d)),
!e.no_indent,b.push(" l-margin_bottom-normal"),c.getClass(e),b.push('"'),e.attr,c.getAttrs(e.attr),b.push(">"),e.hide_close||b.push('<span class="b-message__close b-icon b-icon_style_cross-invert"></span>'),
e.title){var g=" b-title_size_"+(e.content?"medium-compact":"normal");e.content||(g+=" b-title_margin_none"),b.push("<strong"+jade.cls(["b-title b-title_color_invert "+g],[!0])+">"+(null==(d=e.title)?"":d)+"</strong>");
}return e.content&&b.push('<div class="b-message__content">'+(null==(d=e.content)?"":d)+"</div>"),b.push("</div>"),b.join("")},this.JST=this.JST||{},this.JST["b-popup"]=function e(a){
var b=[],c={},d,e=a||{};return c.getClass=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},a.className?b.push(" "+jade.escape(null==(d=a.className)?"":d)):a.attr&&a.attr.className&&b.push(" "+jade.escape(null==(d=a.attr.className)?"":d));
},c.getAttrs=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},function(){var c=a;if("number"==typeof c.length)for(var e=0,f=c.length;f>e;e++){
var g=c[e];"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}else{var f=0;for(var e in c){f++;var g=c[e];
"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}}}.call(this)},b.join("")},this.JST=this.JST||{},
this.JST["b-loading"]=function f(a){var b=[],c={},d,e=a||{},f=e.wrapped?" b-loading_type_wrapped":"",g=e.bgColor?" b-loading_bg_"+e.bgColor:"",h=e.hidden?" b-loading_display_none":"",i="b-loading"+f+g+h+(e["class"]?" "+e["class"]:""),j=e.size?" b-loading__circle-wrapper_size_"+e.size:"";
return b.push("<div"+jade.cls([i],[!0])+"><div"+jade.cls(["b-loading__circle-wrapper"+j],[!0])+'><div class="b-loading__circle b-loading__circle_delayed"></div><div class="b-loading__circle"></div>'),
e.text&&b.push('<div class="b-loading__text">'+(null==(d=e.text)?"":d)+"</div>"),b.push("</div></div>"),b.join("")},this.JST=this.JST||{},this.JST["b-dialog"]=function g(a){
var b=[],c={},d,e=a||{};c.getClass=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},a.className?b.push(" "+jade.escape(null==(d=a.className)?"":d)):a.attr&&a.attr.className&&b.push(" "+jade.escape(null==(d=a.attr.className)?"":d));
},c.getAttrs=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},function(){var c=a;if("number"==typeof c.length)for(var e=0,f=c.length;f>e;e++){
var g=c[e];"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}else{var f=0;for(var e in c){f++;var g=c[e];
"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}}}.call(this)},c.bPopup=d=function(a){var e=this&&this.block,f=this&&this.attributes||{};
if(b.push('<div class="b-popup'),c.getClass(a),a.nojs||b.push(" b-popup_js_on"),a.overlay&&b.push(" b-popup_overlayed"),a.modal&&b.push(" b-popup_modal"),
b.push('"'),a.attr&&c.getAttrs(a.attr),b.push(">"),(a.overlay||a.modal)&&b.push('<div class="b-popup__fade"></div><div class="b-popup__box">'),a.hide_top_close||b.push('<span class="b-popup__close b-popup__trigger-close b-icon b-icon_style_cross"></span>'),
a.popup_title&&b.push('<strong class="b-popup__title">'+jade.escape(null==(d=a.popup_title)?"":d)+"</strong>"),e&&e&&e(),a.show_bottom_close){b.push('<div class="b-popup__close-indent">');
var g={color:a.show_bottom_close.color?a.show_bottom_close.color:"primary",wide:1};g.attr={className:"b-button_style_wide b-popup__trigger-close"},g.text=a.show_bottom_close.text||"OK",
g.size=a.show_bottom_close.block_size||"normal",b.push((null==(d=JST["b-button"](g))?"":d)+"</div>")}(a.overlay||a.modal)&&b.push("</div>"),b.push("</div>");
};var f={popup_title:e.title};return f.attr={id:e.id,className:"b-dialog l-width_grid-7",tabindex:0},f.modal=e.modal,c.bPopup.call({block:function(){b.push('<div class="b-text">'+(null==(d=e.message)?"":d)+"</div>");
var a=e.buttons_align||"right";b.push("<div"+jade.cls(["b-dialog__actions l-align_"+a],[!0])+"></div>")}},f),b.join("")},this.JST=this.JST||{},this.JST["b-welcome-popup"]=function h(a){
var b=[],c={},d,e=a||{};return c.getClass=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},a.className?b.push(" "+jade.escape(null==(d=a.className)?"":d)):a.attr&&a.attr.className&&b.push(" "+jade.escape(null==(d=a.attr.className)?"":d));
},c.getAttrs=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},function(){var c=a;if("number"==typeof c.length)for(var e=0,f=c.length;f>e;e++){
var g=c[e];"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}else{var f=0;for(var e in c){f++;var g=c[e];
"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}}}.call(this)},c.bPopup=d=function(a){var e=this&&this.block,f=this&&this.attributes||{};
if(b.push('<div class="b-popup'),c.getClass(a),a.nojs||b.push(" b-popup_js_on"),a.overlay&&b.push(" b-popup_overlayed"),a.modal&&b.push(" b-popup_modal"),
b.push('"'),a.attr&&c.getAttrs(a.attr),b.push(">"),(a.overlay||a.modal)&&b.push('<div class="b-popup__fade"></div><div class="b-popup__box">'),a.hide_top_close||b.push('<span class="b-popup__close b-popup__trigger-close b-icon b-icon_style_cross"></span>'),
a.popup_title&&b.push('<strong class="b-popup__title">'+jade.escape(null==(d=a.popup_title)?"":d)+"</strong>"),e&&e&&e(),a.show_bottom_close){b.push('<div class="b-popup__close-indent">');
var g={color:a.show_bottom_close.color?a.show_bottom_close.color:"primary",wide:1};g.attr={className:"b-button_style_wide b-popup__trigger-close"},g.text=a.show_bottom_close.text||"OK",
g.size=a.show_bottom_close.block_size||"normal",b.push((null==(d=JST["b-button"](g))?"":d)+"</div>")}(a.overlay||a.modal)&&b.push("</div>"),b.push("</div>");
},c.bPopup.call({block:function(){b.push('<div class="b-welcome-popup_icon_hello"></div><div class="b-welcome-popup__content"><div class="b-welcome-popup__title b-title b-title_size_big">'+(null==(d=t("common.welcome"))?"":d)+'</div><div class="b-welcome-popup__text"><span class="b-text">'+(null==(d=t("common.thank_you"))?"":d)+'</span><span class="b-text">'+(null==(d=t("common.sent_mail_for_you"))?"":d)+"<br/><strong>"+(null==(d=e.email)?"":d)+"</strong></span></div>"+(null==(d=JST["b-button"]({
attr:{className:"b-welcome-popup__btn"},size:"medium",text:t("common.continue")}))?"":d)+"</div>")}},{attr:{className:"b-welcome-popup__window"},overlay:"1"
}),b.join("")},this.JST=this.JST||{},this.JST["b-confirmation-email"]=function j(a){var b=[],c={},d,e=a||{};return c.getClass=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};
a=a||{},a.className?b.push(" "+jade.escape(null==(d=a.className)?"":d)):a.attr&&a.attr.className&&b.push(" "+jade.escape(null==(d=a.attr.className)?"":d));
},c.getAttrs=d=function(a){var c=this&&this.block,e=this&&this.attributes||{};a=a||{},function(){var c=a;if("number"==typeof c.length)for(var e=0,f=c.length;f>e;e++){
var g=c[e];"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}else{var f=0;for(var e in c){f++;var g=c[e];
"className"!=e&&"tag"!=e&&b.push(" "+jade.escape(null==(d=e)?"":d)+'="'+jade.escape(null==(d=g)?"":d)+'"')}}}.call(this)},c.bPopup=d=function(a){var e=this&&this.block,f=this&&this.attributes||{};
if(b.push('<div class="b-popup'),c.getClass(a),a.nojs||b.push(" b-popup_js_on"),a.overlay&&b.push(" b-popup_overlayed"),a.modal&&b.push(" b-popup_modal"),
b.push('"'),a.attr&&c.getAttrs(a.attr),b.push(">"),(a.overlay||a.modal)&&b.push('<div class="b-popup__fade"></div><div class="b-popup__box">'),a.hide_top_close||b.push('<span class="b-popup__close b-popup__trigger-close b-icon b-icon_style_cross"></span>'),
a.popup_title&&b.push('<strong class="b-popup__title">'+jade.escape(null==(d=a.popup_title)?"":d)+"</strong>"),e&&e&&e(),a.show_bottom_close){b.push('<div class="b-popup__close-indent">');
var g={color:a.show_bottom_close.color?a.show_bottom_close.color:"primary",wide:1};g.attr={className:"b-button_style_wide b-popup__trigger-close"},g.text=a.show_bottom_close.text||"OK",
g.size=a.show_bottom_close.block_size||"normal",b.push((null==(d=JST["b-button"](g))?"":d)+"</div>")}(a.overlay||a.modal)&&b.push("</div>"),b.push("</div>");
},c.bPopup.call({block:function(){b.push('<div class="b-confirmation-email__message-item"></div><div class="b-icon_user-reminder_email b-confirmation-email__icon"></div><div class="b-confirmation-email__content"><div class="b-confirmation-email__title b-title b-title_size_big">'+(null==(d=t("common.email_not_confirmed"))?"":d)+'</div><div class="b-confirmation-email__errors"></div><div class="b-confirmation-email__text"><span class="b-text">'+(null==(d=t("common.confirm_email_for_support"))?"":d)+"</span><br/></div>"+(null==(d=JST["b-button"]({
attr:{className:"b-confirmation-email__confirm-btn l-margin_bottom-small"},size:"medium",text:t("common.send_link_to_email")}))?"":d)+"</div>")}},{attr:{
className:"b-confirmation-email__window"},overlay:"1"}),b.join("")},this.JST=this.JST||{},this.JST["b-discount-flag"]=function k(a){var b=[],c={},d,e=a||{};
return block="b-discount-flag",b.push("<span"+jade.cls([block,e.add_class,e.css_style?""+block+"_style_css":"",e.flag_size?""+block+"_size_"+e.flag_size:""],[!0,!0,!0,!0])+"><span"+jade.cls([""+block+"__content"],[!0])+">"),
e.percent?b.push("-"+jade.escape(null==(d=e.percent)?"":d)+"%"):b.push(jade.escape(null==(d=e.content)?"":d)),b.push("</span></span>"),b.join("")},this.JST["b-select"]=function l(a){
function b(){return styles=g.styles||{},str="",function(){var a=styles;if("number"==typeof a.length)for(var b=0,c=a.length;c>b;b++){var d=a[b];str+=" "+block+"_"+b.replace("_","-")+"_"+d;
}else{var c=0;for(var b in a){c++;var d=a[b];str+=" "+block+"_"+b.replace("_","-")+"_"+d}}}.call(this),str}function c(a,b){var c="";for(var d in a)c+=" "+b+"_"+d.replace(/\_/g,"-")+"_"+a[d];
return c}var d=[],e={},f,g=a||{};return block="b-select",e.formatOption=f=function(a){var b=this&&this.block,c=this&&this.attributes||{};d.push('<div class="b-select__title">'+(null==(f=a.title||a.attr.value)?"":f)),
a.discount&&d.push(null==(f=JST["b-discount-flag"]({css_style:1,flag_size:"small",percent:a.discount}))?"":f),d.push('</div><div class="b-select__text">'+(null==(f=a.text||a.data.text)?"":f)),
a.price&&(d.push('<div class="b-select__price">'+(null==(f=a.price)?"":f)),a.price_old&&d.push('<span class="b-select__price-old">'+(null==(f=a.price_old)?"":f)+"</span>"),
d.push("</div>")),d.push("</div>")},e.formatManualInput=f=function(a){var b=this&&this.block,c=this&&this.attributes||{};d.push('<input type="text"'+jade.attr("name",g.attr.name,!0,!1)+jade.attr("placeholder",a.placeholder,!0,!1)+' class="b-select__manual-input b-input"/>');
},g.selected=g.options[0],g.attr=g.attr||{},g.current=g.current||{},g.current.data=g.current.data||{},g.current.styles=g.current.styles||{},g.list=g.list||{},
g.label=g.label||{},function(){var a=g.options;if("number"==typeof a.length)for(var b=0,c=a.length;c>b;b++){var d=a[b];d.data=d.data||{},d.attr=d.attr||{},
d.discount&&(discount_flag=JST["b-discount-flag"]({css_style:1,flag_size:"medium"==g.current.styles.font_size?"":"small",content:d.discount+"%"}),d.data.title=(d.data.title||d.title||d.attr.value)+discount_flag),
d.attr.selected&&(g.selected=d),data={"data-value":d.attr.value},function(){var a=d.data;if("number"==typeof a.length)for(var b=0,c=a.length;c>b;b++){var e=a[b];
data["data-"+b]=e}else{var c=0;for(var b in a){c++;var e=a[b];data["data-"+b]=e}}}.call(this),g.options[b].data=data}else{var c=0;for(var b in a){c++;var d=a[b];
d.data=d.data||{},d.attr=d.attr||{},d.discount&&(discount_flag=JST["b-discount-flag"]({css_style:1,flag_size:"medium"==g.current.styles.font_size?"":"small",
content:d.discount+"%"}),d.data.title=(d.data.title||d.title||d.attr.value)+discount_flag),d.attr.selected&&(g.selected=d),data={"data-value":d.attr.value
},function(){var a=d.data;if("number"==typeof a.length)for(var b=0,c=a.length;c>b;b++){var e=a[b];data["data-"+b]=e}else{var c=0;for(var b in a){c++;var e=a[b];
data["data-"+b]=e}}}.call(this),g.options[b].data=data}}}.call(this),d.push("<div"+jade.attr("data-size",g.select_size,!0,!1)+jade.cls([""+block+c(g.styles,block),g.attr.disabled?""+block+"_state_disabled":"",g.attr["class"]],[!0,!0,!0])+">"),
g.label&&g.label.title&&d.push("<label"+jade.cls([""+block+"__label",g.label["class"]],[!0,!0])+">"+(null==(f=g.label.title)?"":f)+"</label>"),d.push("<div"+jade.cls([""+block+"__wrapper"],[!0])+"><div"+jade.cls([""+block+"__current"+c(g.current.styles,""+block+"__current"),g.current["class"]],[!0,!0])+">"),
g.manualInput?e.formatManualInput(g.manualInput):e.formatOption(g.current.title?g.current:g.selected),d.push("</div><div"+jade.cls([""+block+"__list"],[!0])+">"),
function(){var a=g.options;if("number"==typeof a.length)for(var b=0,c=a.length;c>b;b++){var h=a[b];d.push("<div"+jade.attrs(jade.merge([{"class":(f=[!0,!0,!0],
jade.joinClasses([""+block+"__list-item",h.attr.selected?""+block+"__list-item_state_active":"",h.attr.disabled?""+block+"__list-item_state_disabled":""].map(jade.joinClasses).map(function(a,b){
return f[b]?jade.escape(a):a})))},h.data]),!1)+">"),e.formatOption(h),d.push("</div>")}else{var c=0;for(var b in a){c++;var h=a[b];d.push("<div"+jade.attrs(jade.merge([{
"class":(f=[!0,!0,!0],jade.joinClasses([""+block+"__list-item",h.attr.selected?""+block+"__list-item_state_active":"",h.attr.disabled?""+block+"__list-item_state_disabled":""].map(jade.joinClasses).map(function(a,b){
return f[b]?jade.escape(a):a})))},h.data]),!1)+">"),e.formatOption(h),d.push("</div>")}}}.call(this),d.push("</div>"),delete g.attr["class"],delete g.attr.size,
d.push("<select"+jade.attrs(jade.merge([{"class":(f=[!0],jade.joinClasses([""+block+"__select"].map(jade.joinClasses).map(function(a,b){return f[b]?jade.escape(a):a;
})))},g.attr]),!1)+">"),function(){var a=g.options;if("number"==typeof a.length)for(var b=0,c=a.length;c>b;b++){var e=a[b];d.push("<option"+jade.attr("value",e.attr.value,!0,!1)+jade.attr("selected",e.attr.selected||!1,!0,!1)+jade.attr("disabled",e.attr.disabled||!1,!0,!1)+">"+(null==(f=e.title||e.attr.value)?"":f)+"</option>");
}else{var c=0;for(var b in a){c++;var e=a[b];d.push("<option"+jade.attr("value",e.attr.value,!0,!1)+jade.attr("selected",e.attr.selected||!1,!0,!1)+jade.attr("disabled",e.attr.disabled||!1,!0,!1)+">"+(null==(f=e.title||e.attr.value)?"":f)+"</option>");
}}}.call(this),d.push("</select></div>"),g.error&&d.push("<div"+jade.cls([""+block+"__error"],[!0])+">"+(null==(f=g.error)?"":f)+"</div>"),d.push("</div>"),
d.join("")};