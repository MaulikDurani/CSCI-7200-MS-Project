;
"use strict";
var isIE11 = !!window.MSInputMethodContext && !!document.documentMode;
var funnelstep = 0, funneldetails;
var logRegFunnel = MatchCore.CPX.Logging.logRegFunnel;
var logRegError = MatchCore.CPX.Logging.logRegError;
var logRegEvent = MatchCore.CPX.Logging.logRegEvent;
var dataLayer = dataLayer || window.dataLayer || [],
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

    
    setupPlaceholders();

      var cleanPagePath = function () {
        var pageID = "https://www.match.com/cpx/en-us/match/IndexPage/";
        var slash1 = /^\/s+/;
        var slash2 = /\/$/;
        var path = pageID.replace(slash1, "").replace(slash2, "");
        return path;
    }

    $('.Login_sift').click(function (e) {
        e.preventDefault();
        var url = "https://www.match.com/login/?regflow="  + cleanPagePath();
        logRegEvent(0,'{ redirect: "Login" }');
        window.location.href=url;
      });


    $(".button-submit").click(function () {
        var _container = $(".form-registration");
        var errors = [];
        var _ggs = $("SELECT[name='ggs']").val();
        var _postalCode = $("INPUT[name='postalCode']", _container).val();

        if (_ggs === "0") {                
            var errMsg = "Please make a relationship selection";
            errors.push({ "Field": "ggs", "Text": errMsg });
        } 
        if (_postalCode === ""){
            var errMsg = "Please enter a zip/postal code";
            errors.push({ "Field": "postcode", "Text": errMsg });
        }
        else if (!MatchCore.CPX.Validation.isValidPostalCode(_postalCode)) {
            var errMsg = "Please enter a valid zip/postal code";
            errors.push({ "Field": "postcode", "Text": errMsg });
        }

        if(errors.length > 0) {
            showErrors(errors)
        }else{
            MatchCore.CPX.Registration.validate.apply(this);
        }

    });

    $(document).keypress(function (e) {
        if (e.which == 13) {
            if ($("#form").css("display") != "none") { $(".button-submit").click(); return false; }
            e.preventDefault();
        }
    });  

    $("select").on('change', function () {
        hideErrors();
    })

    $("[name='postalCode']").on('keyup', function () {
        if (MatchCore.CPX.Validation.isValidPostalCode(this.value)) {
            hideErrors();
            var zipVal = $(this).val();
            //show bgcheck msg for IL/NJ/CT
            var ILZIP = (zipVal >= 60001 && zipVal <= 62999);
            var NJZIP = (zipVal >= 7001 && zipVal <= 8989);
            var CTZIP = ((zipVal >= 6001 && zipVal <= 6389) || (zipVal >= 6401 && zipVal <= 6928));
            if (ILZIP || NJZIP || CTZIP) {
                $('.bgcheck').show(); return
            }
        }
        $('.bgcheck').hide();
    });   
    
    funneldetails = '{Page Loads}';
    logRegFunnel(funnelstep, funneldetails);

});
MatchCore.CPX.Registration.onValid(function (response) {      
    funneldetails = '{Redirect to Reg Flow}'
    logRegFunnel(funnelstep, funneldetails);
    _redirectURL = RedirectionURL();
    // return
    window.location.href = _redirectURL + "&pc=" + encodeURIComponent(pc);
   
});
MatchCore.CPX.Registration.onInvalid(function (response) {
    hideErrors();
    showErrors(response[0].Messages);
});

function hideErrors(){
    MatchCore.CPX.Messaging.reset();
    $(".errorMessageSummary").fadeOut("fast").attr('role', null);
}

function showErrors(errors){
    MatchCore.CPX.Messaging.show(errors);
    $('.errorMessageSummary').attr('role','alert');
    $('.errorMessageSummary').focus();
    errors.forEach(function (error) {
        var details = '{error : ' + error.Text + '}';//funnel logic
        var value = error.Value
        logRegError(funnelstep, details, value);//funnel logic 
    });
}



function setupPlaceholders(){
    if(isIE11){
        $('input[type="text"], input[type="datable"], input[type="password"]').attr('placeholder', '');
        $('.placeholder').show();
        $('input[type="text"], input[type="datable"], input[type="password"]').on('keyup', function(){
            var $this = $(this);
            var $placeholder = $this.siblings('.placeholder');
            if($this.val() !== ''){
                $placeholder.hide();
            }else{
                $placeholder.show();
            }
        })
    }
}

function RedirectionURL() {
    if ($('INPUT[name="postalCode"]').val() == "") {
        var zipFromIP = $('INPUT[name="pcode"]').val();
        if (MatchCore.CPX.Validation.isValidPostalCode(zipFromIP)) {
            $('INPUT[name="hpc"]').val("0");
            $('INPUT[name="postalCode"]').val(zipFromIP);
        }
    }
    var uri = decodeURIComponent(window.location.href.split("?")[1]);
    querystring = ((uri != null) && uri != "undefined") ? uri : "";       
    pc = ($("INPUT[name='postalCode']").val() != "") ? $("INPUT[name='postalCode']").val() : $("INPUT[name='zpcode']").val();
    var _lage = $('select[name="lage"] option:selected').val();
    var _uage = $('select[name="uage"] option:selected').val();
    var _hpc = $('INPUT[name="hpc"]').val();
    var ggs = calculateGGS();      
    var _gender = ggs[0];
    var _genderSeek = ggs[1];
    var _redirectURL=""
    if (querystring == ""){
        _redirectURL = "/cpx/en-us/match/registration?gc=" + _gender + "&tr=" + _genderSeek + "&lage=" + _lage + "&uage=" + _uage + "&po=1" + "&dist=25" + "&hpc=" + _hpc;
    }else{
        _redirectURL = "/cpx/en-us/match/registration?" + querystring +"&gc=" + _gender + "&tr=" + _genderSeek  + "&lage=" + _lage + "&uage=" + _uage + "&po=1" + "&dist=25" + "&hpc=" + _hpc;
    
    }
    var consentParam = ""
    if($.readCookie("test_consent")){
        consentParam = "&consent=true";
    }
    return _redirectURL + consentParam;        
}

function calculateGGS() {
    var ggs = parseInt($("SELECT[name='ggs']").val());
    var _gender= 2, // Female (Gender)
        _genderSeek= 1;  // Male   (GenderSeek)

    if (ggs > 0 && ggs < 5) {
        // heterosexual
        if (ggs % 2 == 0) {
            if (ggs / 2 == 1) {
                _gender = 1;
                _genderSeek = 2;
            }
            else {
                _gender = 2;
                _genderSeek = 1;
            }
        } else {
            // Same gender    
            if (ggs / 3 == 1) {
                _gender = 2;
                _genderSeek = 2;
            }
            else {
                _gender = 1;
                _genderSeek = 1;
            }
        }
    }else if(ggs === 5){
        _gender = 0;
        _genderSeek = 3;
    }
    
    return [_gender, _genderSeek];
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
        var nextFields =  ['dob']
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