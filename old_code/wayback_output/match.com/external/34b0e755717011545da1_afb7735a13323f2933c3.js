var consentAccepted = window.consentAccepted || false;
var lastClick, lastClickTarget;
var modalOpened = false;
var personalizedConsent = false;
var logMessages = {
    DEFAULT_ACCEPT_ALL: '{ Main Modal: Accept All }',
    PERSONALIZE: '{ Main Modal: Personalize }',
    PERSONALIZE_REJECT_ALL: '{ Personalize Modal: Reject All }',
    PERSONALIZE_ALLOW_ALL: '{ Personalize Modal: Allow All }',
    PERSONALIZE_ALLOW_ADS: '{ Personalize Modal: Confirm with ad }',
    PERSONALIZE_REJECT_ADS: '{ Personalize Modal: Confirm without ad }',
    REG_STARTED: '{ Action Executed: Main CTA }',
    SIGN_IN: '{ Action Executed: Sign In }',
    MODAL_DISPLAYED: '{ Modal Displayed }',
    MODAL_CLOSED: '{ Modal Closed }',
    TRIGGER_REG_STARTED: '{ Trigger Action: Main CTA }',
    TRIGGER_SIGN_IN: '{ Trigger Action: Sign In }'
}

function acceptConsentCallback(){
    if(personalizedConsent){
        //... do logic to match purposeIds between the userPrefs and groups, then log status as desired.
        var update = OneTrust.GetDomainData();
        var choices = update.ConsentIntegrationData.consentPayload.purposes
        var confirmed = []
        var groups = update.Groups;
        choices.forEach(function(choice){
            if(choice.TransactionType == "CONFIRMED"){
                groups.forEach(function(group){
                    if(group.PurposeId == choice.Id){
                        confirmed.push(group);
                    }
                })
            }
        });
        // console.log('confirmed', confirmed);
        if(confirmed.length == (choices.length - 1)){
            logRegEvent(0, logMessages.PERSONALIZE_ALLOW_ALL);
        }else if(confirmed.length == 0){
            logRegEvent(0, logMessages.PERSONALIZE_REJECT_ALL);
        }else{
            var ads = false;
            confirmed.forEach(function(category){
                if(category.GroupName == 'Advertising Cookies'){
                    ads = true;
                }
            })
            if(ads){
                logRegEvent(0, logMessages.PERSONALIZE_ALLOW_ADS);
            }else{
                logRegEvent(0, logMessages.PERSONALIZE_REJECT_ADS);
            }
        }
    }
    logRegEvent(0, logMessages.MODAL_CLOSED);
    if(lastClick == 'buttonPrimary'){
        logRegEvent(0, logMessages.REG_STARTED);
    }
    else if(lastClick == 'loginLink'){
        logRegEvent(0, logMessages.SIGN_IN);
    }
    $jq(lastClickTarget)[0].click();
    
}

(function ($) {
    $(document).on('mousedown', '#onetrust-pc-btn-handler', function(e){
        personalizedConsent = true
        logRegEvent(0, logMessages.PERSONALIZE);
    });
    $(document).on('mousedown', '#onetrust-accept-btn-handler', function(e){
        logRegEvent(0, logMessages.DEFAULT_ACCEPT_ALL);
    });

    $(document).ready(function () {
        $('.button-primary').on('mousedown', function(e){
            if(!consentAccepted){
                e.preventDefault();
                lastClick = 'buttonPrimary';
                lastClickTarget = e.currentTarget;
                logRegEvent(0, logMessages.TRIGGER_REG_STARTED);
                logRegEvent(0, logMessages.MODAL_DISPLAYED);
                $('#onetrust-consent-sdk').show();
                modalOpened = true;
                $('input').blur();
                $('input').attr('autofocus', false);
            }
        })

        $('.Login_sift').on('mousedown', function(e){
            if(!consentAccepted){
                e.preventDefault();
                lastClick = 'loginLink';
                lastClickTarget = e.currentTarget;
                logRegEvent(0, logMessages.TRIGGER_SIGN_IN);
                logRegEvent(0, logMessages.MODAL_DISPLAYED);
                $('#onetrust-consent-sdk').show();
                modalOpened = true;
                $('input').blur();
                $('input').attr('autofocus', false);
            }
        })

        $(document).on('keydown', function (e) {
            if (e.which == 13) {
                if(!consentAccepted){
                    e.preventDefault();
                }
                if(!consentAccepted && !modalOpened){
                    lastClick = 'buttonPrimary';
                    lastClickTarget = $('.button-primary')[0];
                    logRegEvent(0, logMessages.TRIGGER_REG_STARTED);
                    logRegEvent(0, logMessages.MODAL_DISPLAYED);
                    $('#onetrust-consent-sdk').show();
                    modalOpened = true;
                    $('input').blur();
                    $('input').attr('autofocus', false);
                }
            }
        });  

    });
})(jQuery);