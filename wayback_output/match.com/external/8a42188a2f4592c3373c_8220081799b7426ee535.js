;
"use strict";
var funnelstep, funneldetails;
var logRegFunnel = MatchCore.CPX.Logging.logRegFunnel;
var logRegError = MatchCore.CPX.Logging.logRegError;
var logRegEvent = MatchCore.CPX.Logging.logRegEvent;
var dataLayer = dataLayer || window.dataLayer,
    flow = {
        steps: [
            { fields: ['ggs', 'lage', 'uage', 'zip']  }
        ]
    },
    formData = {
        tr: '',
        gc: ''
};



(function ($) {


    pushDataLayer(0, flow);

$(document).ready(function () {
    var form = $("#form");
    var body = $("body");
    var ggs = "";
    var genderCodes = {};
    // var CanadianPostalCodeRegex = /^[ABCEGHJKLMNPRSTVXY][0-9][A-Z][\s]*[0-9][A-Z][0-9]$/;
    if (!(body.is('.ie6, .ie7, .ie8'))) {
        $('.cs').customSelect();
    }

    form.on("submit", function () {
        ggs = this.ggs;

        if (ggs) {
            genderCodes = genderGenderSeekConverter(ggs.value);

            this.gc.value = genderCodes.gc;
            this.tr.value = genderCodes.tr;
        }


        //if match.com is at Canadian IP, detect it and set postal code so that Canada search results are displayed on SearchReskin
        if ($('INPUT[name="pc"]').val() == "") {
            var zipFromIP = $('INPUT[name="pcode"]').val();

            if (MatchCore.CPX.Validation.isValidPostalCode(zipFromIP)) {
                $('INPUT[name="hpc"]').val("0");
                $('INPUT[name="pc"]').val(zipFromIP);
            }
        }
    });

    $("INPUT[name='postalCode']").focus();

    // var uri = decodeURIComponent(window.location.href.split("?")[1]);
    // var querystring = ((uri != null) ? uri : "");

    $('p.img').click(function (e) {
        e.preventDefault();
        var url = $(this).find('a').attr('href');
        var imgPath = $(this).find('img').attr('src');
        imgPath = imgPath.split('/');
        imgPath = imgPath.slice(imgPath.length-2).join('/');
        logRegEvent(0,'{ action: "click bg photo '+ imgPath + '" }');
        calculateGGS();
        createSearchCookie();
        window.location.href=url;
      });

    $(".button-primary").click(function () {
        funnelstep = 1;
        if ($("SELECT[name='ggs']").val() === "0") {                
            var error = '{error : Please make a relationship selection}';
            logRegError(funnelstep, error);
            var errors = [];
            errors.push({ "Field": "ggs", "Text": "Please make a relationship selection" });
            MatchCore.CPX.Messaging.show(errors);
        } else {
            funneldetails = '{Redirect to Reg Flow}'
            logRegFunnel(funnelstep, funneldetails);
            var _container = $(".form-registration");
            _handle = $("INPUT[name='handle']", _container).val();
            _password = $("INPUT[name='password']", _container).val();
            _email = $("INPUT[name='email']", _container).val();
            _postalCode = $("INPUT[name='postalCode']", _container).val();
            _birthDay = $("SELECT[name='birthDay']", _container).val();
            _birthMonth = $("SELECT[name='birthMonth']", _container).val();
            _birthYear = $("SELECT[name='birthYear']", _container).val();
            _ageSeekLow = ($("SELECT[name='ageSeekLow']", _container).length == 1) ? $("SELECT[name='ageSeekLow']", _container).val() : $("INPUT[name='ageSeekLow']", _container).val();
            _ageSeekHigh = ($("SELECT[name='ageSeekHigh']", _container).length == 1) ? $("SELECT[name='ageSeekHigh']", _container).val() : $("INPUT[name='ageSeekHigh']", _container).val();
            _countryCode = $("Input[name='countryCode']", _container).val("1");
            _stateCode = $("SELECT[name='stateCode']", _container).val();
            _cityCode = $("SELECT[name='cityCode']", _container).val();
            MatchCore.CPX.Registration.validate.apply(this);
        }
    });

    $(document).keypress(function (e) {
        if (e.which == 13) {
            if ($("#form").css("display") != "none") { $(".button-primary").click(); return false; }
            e.preventDefault();
        }
    });  
    
    funnelstep = 0;
    funneldetails = '{Page Loads}';
    logRegFunnel(funnelstep, funneldetails);

});
MatchCore.CPX.Registration.onValid(function (response) {  
    _redirectURL = RedirectionURL();
    var formData = {
        tr: _genderSeek,
        gc: _gender
    }
    setFormData(formData);
    // return
    window.location.href = _redirectURL + "&pc=" + encodeURIComponent(pc);
   
});
MatchCore.CPX.Registration.onInvalid(function (response) {
    _redirectURL = RedirectionURL();
    var formData = {
        tr: _genderSeek,
        gc: _gender
    }
    
    setFormData(formData);
    window.location.href = _redirectURL + "&pc2=" + encodeURIComponent(pc);
});

function updateGCTRVal() {
    var gc = new RegExp("gc=\\d+");
    var tr = new RegExp("tr=\\d+");
    var _gc = new RegExp("&gc=\\d+");
    var _tr = new RegExp("&tr=\\d+");
    var Url = window.location.href;
    var newURL = Url.replace(_gc, '').replace(_tr, '').replace(gc, '').replace(tr, '');
    return newURL;
}
function RedirectionURL() {
    if ($('INPUT[name="postalCode"]').val() == "") {
        var zipFromIP = $('INPUT[name="pcode"]').val();
        if (MatchCore.CPX.Validation.isValidPostalCode(zipFromIP)) {
            $('INPUT[name="hpc"]').val("0");
            $('INPUT[name="postalCode"]').val(zipFromIP);
        }
    }
    var new_url = updateGCTRVal();
    uri = decodeURIComponent(new_url.split("?")[1]);
    querystring = ((uri != null) && uri != "undefined") ? uri : "";       
    pc = ($("INPUT[name='postalCode']").val() != "") ? $("INPUT[name='postalCode']").val() : $("INPUT[name='zpcode']").val();
    lage = $('select[name="lage"] option:selected').val();
    uage = $('select[name="uage"] option:selected').val();
    var hpc = $('INPUT[name="hpc"]').val();
    calculateGGS();      
    var _redirectURL=""
    if (querystring == "")
        _redirectURL = "/cpx/en-us/match/registration?gc=" + _gender + "&tr=" + _genderSeek + "&lage=" + lage + "&uage=" + uage + "&po=1" + "&dist=25" + "&hpc=" + hpc;
    else
        _redirectURL = "/cpx/en-us/match/registration?" + querystring +"&gc=" + _gender + "&tr=" + _genderSeek  + "&lage=" + lage + "&uage=" + uage + "&po=1" + "&dist=25" + "&hpc=" + hpc;
    return _redirectURL;        
}

function calculateGGS() {
    genderSeek = parseInt($("SELECT[name='ggs']").val());
        _gender= 2, // Female (Gender)
        _genderSeek= 1  // Male   (GenderSeek)

    if (genderSeek > 0 && genderSeek < 5) {
        // heterosexual
        if (genderSeek % 2 == 0) {
            if (genderSeek / 2 == 1) {
                _gender = 1;
                _genderSeek = 2;
            }
            else {
                _gender = 2;
                _genderSeek = 1;
            }
        } else {
            // Same gender    
            if (genderSeek / 3 == 1) {
                _gender = 2;
                _genderSeek = 2;
            }
            else {
                _gender = 1;
                _genderSeek = 1;
            }
        }
    }
}

function createSearchCookie() {
    var basicSearchCookieKeys = [];
    basicSearchCookieKeys['K01'] = _gender.toString();
    basicSearchCookieKeys['K02'] = _genderSeek.toString();
    basicSearchCookieKeys['K03'] = $("SELECT[name='lage']").val();
    basicSearchCookieKeys['K04'] = $("SELECT[name='uage']").val();
    $.eraseCookie('dMatchSearch2');
    $.createCookie('MatchSearch2', basicSearchCookieKeys, false, true);
    $.createCookie('dMatchSearch2', basicSearchCookieKeys, false, true);
}

function genderGenderSeekConverter(genderSeek) {
    var parameters = {
        gc: 2, // Female (Gender)
        tr: 1  // Male   (GenderSeek)
    };

    if (genderSeek > 0 && genderSeek < 5) {
        // heterosexual
        if (genderSeek % 2 == 0) {
            if (genderSeek / 2 == 1) {
                parameters.gc = 1;
                parameters.tr = 2;
            }
            else {
                parameters.gc = 2;
                parameters.tr = 1;
            }
        } else {
            // Same gender    
            if (genderSeek / 3 == 1) {
                parameters.gc = 2;
                parameters.tr = 2;
            }
            else {
                parameters.gc = 1;
                parameters.tr = 1;
            }
        }
    }
    return parameters;
}

function setFormData(form){
    var formDataUpdate = {
        tr: form.tr,
        gc: form.gc
    };
    formData = formDataUpdate;
}


function pushDataLayer(step, flow){
    
    var stepData = flow.steps
    var fields = stepData[step].fields.join(' | ');
    var data = {
    'cpStep': step,//sync with logging
    'cpFields': fields,
    }
    if(step > 0){
        data['cpPrevFields'] = stepData[step-1].fields.join(' | ');
    }else{
        data['cpPrevFields'] = 'none';
    }
    if(step < stepData.length-1){
        data['cpNextFields'] = stepData[step+1].fields.join(' | ');
    }else{
        var nextFields =  ['zip', 'email', 'password', 'dob']
        data['cpNextFields'] = nextFields.join(' | ');
    }

    if(data['cpPrevFields'].indexOf('ggs') !== -1){
        data['genderseek'] = formData.tr;
        data['selfgender'] = formData.gc;
    }

    data['device'] = 'd';

    dataLayer.push(data);
    dataLayer.push({'event': 'registrationProgress'})

}

})(jQuery);