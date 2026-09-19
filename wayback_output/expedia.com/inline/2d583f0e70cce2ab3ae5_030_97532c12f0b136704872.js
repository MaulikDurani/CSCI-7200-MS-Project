function invokeDCTKRffid() {
      dctk.trackEvent('o', 'RFRR Action Link', {
                prop16: "EBR.GROUPREWARDS.EBRBANNER.EBRBANNERJOINLINK",
                eVar28: "EBR.GROUPREWARDS.EBRBANNER.EBRBANNERJOINLINK"          
                });
            }
    function getCookie(cookiename) {
        var b = document.cookie.match('(^|;)\\s*' + cookiename + '\\s*=\\s*([^;]+)');
        return b ? b.pop() : '';
    }
    //Sample usage
    var cookieValue1 = getCookie('pRfC');
    var cookieValue2 = getCookie('MC1').substring(5);
    if (!(cookieValue1 != null && cookieValue2 != null && cookieValue1 == cookieValue2 )) {
        var div;
        while (div = document.getElementById('ebr-join-rewards-banner')) {
            div.parentNode.removeChild(div);
        }
    }
    else{
        while (div = document.getElementById('join-rewards-banner')) {
            div.parentNode.removeChild(div);
        }
    }