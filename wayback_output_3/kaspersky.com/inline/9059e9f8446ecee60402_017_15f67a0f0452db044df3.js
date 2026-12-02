// Copyright 2006-2017 ClickTale Ltd., US Patent Pending
// PID: 78
// WR destination: www11
// WR version: latest
// Recording ratio: 1
// Generated on: 1/29/2017 6:08:53 AM (UTC 1/29/2017 12:08:53 PM)
(function (){
	var dependencyCallback;
        var scriptSyncTokens = ["wr"];
        var dependencies = scriptSyncTokens.slice(0);
	var ct2Callback, isRecorderReady;
    var clickTaleOnReadyList = window.ClickTaleOnReadyList || (window.ClickTaleOnReadyList = []);
    function isValidToken(token) {
        if (scriptSyncTokens.indexOf(token) > -1) {
			var index = dependencies.indexOf(token);

			if (index > -1) {
				dependencies.splice(index, 1);
				return true;
			}
        }

        return false;
    }

    clickTaleOnReadyList.push(function () {
        if (ct2Callback) {
            ct2Callback();
        }

        isRecorderReady = true;
    });

    window.ClickTaleGlobal = window.ClickTaleGlobal || {};
    ClickTaleGlobal.scripts = ClickTaleGlobal.scripts || {};
    ClickTaleGlobal.scripts.dependencies = {
        setDependencies: function (deps) {
            scriptSyncTokens = deps;
        },
        onDependencyResolved: function (callback) {
            dependencyCallback = callback;
        },
        notifyScriptLoaded: function (token) {
            if (isValidToken(token)) {
                if (dependencies.length === 0 && typeof dependencyCallback === "function") {
                    dependencyCallback();
                }
            }
        }
    };

	ClickTaleGlobal.scripts.integration = {
		onReady: function (callback) {
			if (isRecorderReady) {
				callback();
			}
			else {
				ct2Callback = callback;
			}
		}
    };
})();



function ClickTaleCDNHTTPSRewrite(u)
{
	try
	{
		var scripts = document.getElementsByTagName('script');
		if(scripts.length)
		{
			var script = scripts[ scripts.length - 1 ], s='https://clicktalecdn.sslcs.cdngc.net/';
			if(script.src && script.src.substr(0,s.length)==s )
				return u.replace('https://cdnssl.clicktale.net/',s);
		}
	}
	catch(e)
	{
	}
	return u;
} 

var ClickTaleIsXHTMLCompliant = true;
if (typeof (ClickTaleCreateDOMElement) != "function")
{
	ClickTaleCreateDOMElement = function(tagName)
	{
		if (document.createElementNS)
		{
			return document.createElementNS('http://www.w3.org/1999/xhtml', tagName);
		}
		return document.createElement(tagName);
	}
}

if (typeof (ClickTaleAppendInHead) != "function")
{
	ClickTaleAppendInHead = function(element)
	{
		var parent = document.getElementsByTagName('head').item(0) || document.documentElement;
		parent.appendChild(element);
	}
}

if (typeof (ClickTaleXHTMLCompliantScriptTagCreate) != "function")
{
	ClickTaleXHTMLCompliantScriptTagCreate = function(code)
	{
		var script = ClickTaleCreateDOMElement('script');
		script.setAttribute("type", "text/javascript");
		script.text = code;
		return script;
	}
}	

var pccScriptElement = ClickTaleCreateDOMElement('script');
pccScriptElement.type = "text/javascript";
pccScriptElement.src = (document.location.protocol=='https:'?
ClickTaleCDNHTTPSRewrite('https://cdnssl.clicktale.net/www11/pcc/e287ff1e-6be7-43e2-9ad8-9a2ec514b71e.js?DeploymentConfigName=Release_10282016&Version=5'):
'http://cdn.clicktale.net/www11/pcc/e287ff1e-6be7-43e2-9ad8-9a2ec514b71e.js?DeploymentConfigName=Release_10282016&Version=5');
document.body.appendChild(pccScriptElement);
	
var ClickTalePrevOnReady;
if(typeof ClickTaleOnReady == 'function')
{
	ClickTalePrevOnReady=ClickTaleOnReady;
	ClickTaleOnReady=undefined;
}

if (typeof window.ClickTaleScriptSource == 'undefined')
{
	window.ClickTaleScriptSource=(document.location.protocol=='https:'
		?ClickTaleCDNHTTPSRewrite('https://cdnssl.clicktale.net/www/')
		:'http://cdn.clicktale.net/www/');
}


// Start of user-defined pre WR code (PreLoad)b
window.ClickTaleSettings = window.ClickTaleSettings || {};
window.ClickTaleSettings.PTC = window.ClickTaleSettings.PTC || {};
window.ClickTaleIncludedOnWindowLoad = true;
window.ClickTaleIncludedOnDOMReady = true;
window.ClickTaleSettings.PTC.EnableChangeMonitor = false;
window.ClickTaleSettings.PTC.UseTransport = true;
window.ClickTaleSettings.CookieName = "__CT_Data_78";

window.ClickTaleSettings.CheckAgentSupport = function (f, v) {
    if (v.t == v.IE && v.v <= 8) {
        window.ClickTaleSettings.PTC.okToRunPCC = false;
        return false;
    }
    else {
        if (!(v.m || v.t == v.IE && v.v <= 10)) {
            window.ClickTaleSettings.PTC.EnableChangeMonitor = true;
            window.ClickTaleSettings.PTC.ConfigChangeMonitor();
        }
        var fv = f(v);
        window.ClickTaleSettings.PTC.okToRunPCC = fv;
        return fv;
    }
};

window.ClickTaleSettings.PTC.RulesObj = [{
    selector: "input[type=\"text\"], input[type=\"tel\"], input[type=\"email\"]",
    changeMon: {
        Attributes: ['value'],
        Text: false
    },
    rewriteApi: {
        Attributes: ['value'],
        Text: false
    }
}];

window.ClickTaleSettings.PTC.RulesObjRemoveEls = [
];

; (function () {
    if (typeof window.ClickTalePIISelector === 'string' && window.ClickTalePIISelector != '') {
        try {
            var domNodes = document.querySelectorAll(window.ClickTalePIISelector);
            if (domNodes) {
                window.ClickTaleSettings.PTC.RulesObj.push({
                    selector: window.ClickTalePIISelector,
                    changeMon: {
                        Attributes: ['value'],
                        Text: true
                    },
                    rewriteApi: {
                        Attributes: ['value'],
                        Text: true
                    }
                });
            }
        }
        catch (err) {
        }
    }
})();

window.ClickTaleSettings.PTC.cloneNodeIE9 = function (node) {
    var clone = node.nodeType === 3 ? document.createTextNode(node.nodeValue) : node.cloneNode(false);

    var child = node.firstChild;
    while (child) {
        if (child.nodeName !== 'SCRIPT') {
            clone.appendChild(window.ClickTaleSettings.PTC.cloneNodeIE9(child));
        }
        else {
            var script = document.createElement('script');
            clone.appendChild(script);
        }
        child = child.nextSibling;
    }

    return clone;
};

window.ClickTaleSettings.PTC.ConfigChangeMonitor = function () {

    if (window.ClickTaleSettings.PTC.EnableChangeMonitor) {
        window.ClickTaleSettings.XHRWrapper = {
            Enable: false
        };

        var script = document.createElement("SCRIPT");
        script.src = (document.location.protocol === "https:" ? "https://cdnssl." : "http://cdn.") + "clicktale.net/www/ChangeMonitor-latest.js";
        document.body.appendChild(script);

        window.ClickTaleSettings.ChangeMonitor = {
            Enable: true,
            LiveExclude: true,
            AddressingMode: "id",
            OnReadyHandler: function (changeMonitor) {
                changeMonitor.observe();
                changeMonitor.exclude(".banner_cnt");
                changeMonitor.exclude(".banner_slider");
                changeMonitor.exclude(".caroufredsel_wrapper");
                changeMonitor.exclude(".gray-overlay");
                changeMonitor.exclude({ selector: ".hero-header-inner", multiple: true });
               

                var CMRemrule = window.ClickTaleSettings.PTC.RulesObjRemoveEls;
                if (CMRemrule) {
                    for (var i = 0; i < CMRemrule.length; i++) {
                        var rule = CMRemrule[i];
                        var CMlocation = rule['location'];
                        if ((!CMlocation || (CMlocation && document.location[CMlocation['prop']].toLowerCase().search(CMlocation.search) === -1))) {
                            if (rule.changeMon) {
                                changeMonitor.exclude(rule.changeMon);
                            }
                            if (rule.changeMonLive) {
                                changeMonitor.exclude({ selector: rule.changeMonLive, multiple: true });
                            }
                        }
                    }
                }
            },
            OnBeforeReadyHandler: function (settings) {
                settings.Enable = window.ClickTaleGetUID ? !!ClickTaleGetUID() : false;
                return settings;
            },
            Filters: {
                MaxBufferSize: 500000,
                MaxElementCount: 10000
            },
            PII: {
                Text: [],
                Attributes: []
            }
        }



        var RulesObj = window.ClickTaleSettings.PTC.RulesObj;
        if (RulesObj) {
            window.ClickTaleSettings.ChangeMonitor.PII.Text = window.ClickTaleSettings.ChangeMonitor.PII.Text || [];
            window.ClickTaleSettings.ChangeMonitor.PII.Attributes = window.ClickTaleSettings.ChangeMonitor.PII.Attributes || [];
            for (var i = 0; i < RulesObj.length; i++) {
                var CMrule = RulesObj[i]['changeMon'];
                var CMlocation = RulesObj[i]['location'];
                if (!CMrule || (CMlocation && document.location[CMlocation['prop']].toLowerCase().search(CMlocation.search) === -1)) {
                    continue;
                }
                var selector = RulesObj[i]['selector'];
                var attributesArr = CMrule.Attributes;
                if (attributesArr instanceof Array) {
                    for (var u = 0; u < attributesArr.length; u++) {
                        var attr = attributesArr[u];
                        window.ClickTaleSettings.ChangeMonitor.PII.Attributes.push({
                            selector: selector,
                            transform: (function (attr) {
                                return function (el) {
                                    var attrs = el.attributes;
                                    var attrsToReturn = {}
                                    for (var i = 0; i < attrs.length; i++) {
                                        var name = attrs[i].nodeName;
                                        attrsToReturn[name] = attrs[i].nodeValue;
                                    }
                                    var attrib = el.getAttribute(attr);;
                                    if (typeof attrib === 'string') {
                                        attrsToReturn[attr] = attrib.replace(/\w/g, '-');
                                    }
                                    return attrsToReturn;
                                }
                            })(attr)
                        });
                    }
                }
                if (CMrule.Text) {
                    window.ClickTaleSettings.ChangeMonitor.PII.Text.push({
                        selector: selector,
                        transform: function (el) {
                            return el.textContent.replace(/\w/g, '-');
                        }
                    });
                }
            }
        }
    }
};

window.ClickTaleSettings.Compression = {
	Method: function () {
		return "deflate";
	}
};

window.ClickTaleSettings.Transport = {
	Legacy: false,
	MaxConcurrentRequests: 5
};

window.ClickTaleSettings.RewriteRules = {
    OnBeforeRewrite: function (rewriteApi) {
        var bodyClone = ((document.documentMode && document.documentMode <= 9) ? ClickTaleSettings.PTC.cloneNodeIE9(document.body) : document.body.cloneNode(true));

        if (window.ClickTaleSettings.PTC.RulesObj) {
            rewriteApi.add(function (buffer) {


                var RulesObj = window.ClickTaleSettings.PTC.RulesObj;
                for (var i = 0; i < RulesObj.length; i++) {
                    var rewriteApirule = RulesObj[i]['rewriteApi'];
                    var rewriteApilocation = RulesObj[i]['location'];
                    if (!rewriteApirule || (rewriteApilocation && document.location[rewriteApilocation['prop']].toLowerCase().search(rewriteApilocation.search) === -1)) {
                        continue;
                    }
                    var selector = RulesObj[i]['selector'];
                    var elements = bodyClone.querySelectorAll(selector);

                    Array.prototype.forEach.call(elements, function (el, ind) {
                        var attributesArr = rewriteApirule.Attributes;
                        if (attributesArr instanceof Array) {

                            for (var u = 0; u < attributesArr.length; u++) {
                                var attr = attributesArr[u];
                                var attrib = el.getAttribute(attr);
                                if (typeof attrib === 'string') {
                                    el.setAttribute(attr, attrib.replace(/\w/g, '-'));
                                }
                            }

                        }
                        if (rewriteApirule.Text) {
                            var children = el.childNodes;
                            Array.prototype.forEach.call(children, function (child) {
                                if (child && child.nodeType === 3) {
                                    child.textContent = child.textContent.replace(/\w/g, '-');
                                }
                            });
                        }
                    });
                }

                //work on body
                var RulesObjRemoveEls = window.ClickTaleSettings.PTC.RulesObjRemoveEls;
                if (RulesObjRemoveEls) {
                    for (var i = 0; i < RulesObjRemoveEls.length; i++) {
                        if (RulesObjRemoveEls[i].rewriteApi) {
                            var elementsToRemove = bodyClone.querySelectorAll(RulesObjRemoveEls[i].rewriteApi);
                            Array.prototype.forEach.call(elementsToRemove, function (el, ind) {
                                if (el.parentNode) {
                                    el.parentNode.removeChild(el);
                                }
                            });
                        }
                        if (RulesObjRemoveEls[i].rewriteApiReplace) {
                            var elementsToReplace = bodyClone.querySelectorAll(RulesObjRemoveEls[i].rewriteApiReplace);
                            Array.prototype.forEach.call(elementsToReplace, function (el, ind) {
                                if (el.parentNode) {
                                    var comment = document.createComment(el.outerHTML);
                                    el.parentNode.replaceChild(comment, el);
                                }
                            });
                        }
                    }
                }

                buffer = buffer.replace(/(<body[^>]*>)[\s\S]*?<\/body>/gi, function (m, g1) {
                    if (g1) {
                        return g1 + bodyClone.innerHTML.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, '<script><\/script>').replace(/(<div id="?ClickTaleDiv"?[^>]+>)\s*<script[^>]+><\/script>\s*(<\/div>)/i, '$1$2') + '<\/body>';
                    }
                    return m;
                });

                return buffer;
            });
        }
        rewriteApi.add({
            pattern: /(<head[^>]*>)/i,
            replace: '$1<script type="text\/javascript" class="cm-ignore" src="http:\/\/dummytest.clicktale-samples.com\/GlobalResources\/jquery.js"><\/script>'
        });

        rewriteApi.add({
            pattern: /(<base href=")(\/)("[^>]*>)/i,
            replace: '$1https://www.kaspersky.com\/$3'
        });

        function generateSftpPath() {
            var currentDate = new Date();
            var scrapeNumToday = (currentDate.getHours() >= 12) ? 2 : 1;
            var yearMonthDayFormat = currentDate.toISOString().substring(0, 10).replace(new RegExp('-', 'g'), '');
            return ("http://dummytest.clicktale-samples.com/Kaspersky/" + yearMonthDayFormat);
        }
        function yyyymmdd(currentDate) {
            var mm = currentDate.getMonth() + 1; // getMonth() is zero-based
            var dd = currentDate.getDate();
            mm = mm < 10 ? "0" + mm : mm;
            dd = dd < 10 ? "0" + dd : dd;
            return [currentDate.getFullYear(), mm, dd].join(''); // padding
        };	
        if (window.location.href.indexOf("kaspersky.com/enterprise-security") > -1) {
            rewriteApi.add(function (buffer) {
                buffer = buffer.replace(/(href=")(.*?)(\.css)/igm, function (m, g1, g2, g3) {
                    if (g2 && g3 && !/dummytest.clicktale-samples.com/.test(g2)) {
                        return g1 + generateSftpPath() + g2 + g3;
                    }
                    return m;
                });
                return buffer;
            }); 
        }
    }
};
// End of user-defined pre WR code


var ClickTaleOnReady = function()
{
	var PID=78, 
		Ratio=1, 
		PartitionPrefix="www11";
	
	if (window.navigator && window.navigator.loadPurpose === "preview") {
       return; //in preview
	};
		
	
	// Start of user-defined header code (PreInitialize)
	if (((
    (location.href.toLowerCase().indexOf('http://www.kaspersky.com/total-security') == 0 ) ||
    (location.href.toLowerCase().indexOf('http://www.kaspersky.com/total-security-multi-device') == 0 ) ||
    (location.href.toLowerCase().indexOf('http://www.kaspersky.com/home-security') == 0 )
    ) && (typeof ClickTaleGetUID === 'function' && (ClickTaleGetUID() === '0' || ClickTaleGetUID() === null)) || document.cookie.indexOf('WRUID_KAS549') != -1)) {
    window.ClickTaleUIDCookieName = 'WRUID_KAS549';
    Ratio = 1;
}

if (typeof ClickTaleSetAllSensitive === "function") {
    ClickTaleSetAllSensitive();
}

// Check if clint has already created "EventStr" event. 
if (!window["EventStr"]) {
    window["EventStr"] = '';
}
else {
    if (typeof ClickTaleEvent === 'function') {
        ClickTaleEvent(window["EventStr"]);
    }
}

// Location flag.
window["amIPcc"] = false;
// Integration with Maxymizer
if (typeof window['jQuery'] === 'function' && typeof window['jQuery']['fn']['on'] === 'function') {
    // Registed to MMReady custom event.
    jQuery(window).on('MMReady.ctCustomEvent', function (e) {
        // If pcc is running, un-register from MMReady event.
        if (window["amIPcc"]) {
            jQuery(window).unbind("MMReady.ctCustomEvent");
            return;
        }
            // If pcc has not started running yet, un-register from MMReady event.
        else {
            // Check if first argument exists
            if (arguments[1]) {
                // Concatenate current argument to the previous arguments
                if (typeof ClickTaleEvent === "function") {
                    // Throw clicktale event with argument's string.
                    ClickTaleEvent(arguments[1]);
                    // Throw clicktale event with Concatenated arguments.
                    ClickTaleEvent(window["EventStr"]);

                    if (typeof ClickTaleStop === "function" && typeof ClickTaleUploadPage === "function" && typeof ClickTaleStop === "function" && typeof ClickTaleLogical === "function") {
                        ClickTaleStop();
                        window['ClickTaleIncludedOnDomReady'] = true;
                        window['ClickTaleIncludedOnWindowLoad'] = true;
                        ClickTaleUploadPage();
                        ClickTaleLogical(document.location.href);
                        ClickTaleEvent(arguments[1]);
                        // Fire "MMReady" event.
                        ClickTaleEvent(window["EventStr"]);

                    }
                }
            }
        }
    });
}

function doUpload(){
    ClickTaleUploadPage();
    window.ClickTaleSSL = 1;
    ClickTale(PID, Ratio, PartitionPrefix);
    if((typeof ClickTalePrevOnReady == 'function') && (ClickTaleOnReady.toString() != ClickTalePrevOnReady.toString())){
        ClickTalePrevOnReady();
    }
};
 
function isReadyToRecord(){
    var ctPathName = document.location.pathname.toLowerCase();
    if (ctPathName.indexOf('/home-security')!=-1){
        return document.querySelector('#prod-1');
    }
    else if(ctPathName.indexOf('/total-security')!=-1){
        return document.querySelector('#dr-tab-panels');
    }
    else if (ctPathName === "/"){
        return document.querySelector('div.page-btn > div.dot');
    }
    return true;
}
 
function doOnlyWhen (toDoHandler, toCheckHandler, interval, times, failHandler) {
    if ((!toDoHandler) || (!toCheckHandler)) return;
    if (typeof interval == "undefined") interval = 1000;
    if (typeof times == "undefined") times = 20;
    if (--times < 0) {
        if (typeof failHandler === 'function') {
            failHandler();
        }
        return;
    }
    if (toCheckHandler()) {
        toDoHandler();
        return;
    }
    setTimeout(function () { doOnlyWhen(toDoHandler, toCheckHandler, interval, times, failHandler); }, interval);
};
 
if (typeof ClickTaleUploadPage === 'function' && window.ClickTaleSettings.PTC.UseTransport) {
    if(window.ClickTaleSettings.PTC.EnableChangeMonitor){
        if (typeof ClickTaleEvent === "function") {
            ClickTaleEvent("CM");
        }
    }  
    doOnlyWhen(doUpload, isReadyToRecord, 300, 20, doUpload);
    return; 
}
	// End of user-defined header code (PreInitialize)
    
	
	window.ClickTaleIncludedOnDOMReady=true;
	
	ClickTale(PID, Ratio, PartitionPrefix);
	
	if((typeof ClickTalePrevOnReady == 'function') && (ClickTaleOnReady.toString() != ClickTalePrevOnReady.toString()))
	{
    	ClickTalePrevOnReady();
	}
	
	
	// Start of user-defined footer code
	
	// End of user-defined footer code
	
};

 
(function() {
	var div = ClickTaleCreateDOMElement("div");
	div.id = "ClickTaleDiv";
	div.style.display = "none";
	document.body.appendChild(div);

	
	
	var externalWrScript = ClickTaleCreateDOMElement("script");
	var wrSrc = (document.location.protocol=='https:'?'https://cdnssl.clicktale.net/www/' : 'http://cdn.clicktale.net/www/') + 'tc/WR-latest.js';
	externalWrScript.src = (window.ClickTaleCDNHTTPSRewrite?ClickTaleCDNHTTPSRewrite(wrSrc):wrSrc);
	externalWrScript.type = 'text/javascript';
		externalWrScript.async = true;
		document.body.appendChild(externalWrScript);
})();





!function(){function t(){window.addEventListener&&addEventListener("message",e,!1)}function e(t){var e,n=new RegExp("(clicktale.com|ct.test)($|:)"),i=new RegExp("ct.test"),c=!1,l=t.origin;try{e=JSON.parse(t.data)}catch(d){return}n.test(t.origin)!==!1&&(window.ct_ve_parent_window=t.source,i.test(t.origin)===!0&&(c=!0),"CTload_ve"===e["function"]&&"function"==typeof ClickTaleGetPID&&null!==ClickTaleGetPID()&&o(l,c))}function n(t){return document.createElementNS?document.createElementNS("http://www.w3.org/1999/xhtml",t):document.createElement(t)}function o(t,e){var o=n("script");o.setAttribute("type","text/javascript"),o.setAttribute("id","ctVisualEditorClientModule");var i;i=e?document.location.protocol+"//ct.test/VisualEditor/Client/dist/veClientModule.js":document.location.protocol+"//"+t.match(/subs\d*/)[0]+".app.clicktale.com/VisualEditor/Client/dist/veClientModule.js",o.src=i,document.getElementById("ctVisualEditorClientModule")||document.body.appendChild(o)}try{var i=window.chrome,c=window.navigator&&window.navigator.vendor;null!==i&&void 0!==i&&"Google Inc."===c&&t()}catch(l){}}();