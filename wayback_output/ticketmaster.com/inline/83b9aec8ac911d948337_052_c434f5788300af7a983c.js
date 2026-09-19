/*<[CDATA[*/
var prev_arrow = '<img src="https://s1.ticketm.net/tm/en-us/img/sys/1000/cal_prev.gif" alt="previous month" />';
var next_arrow = '<img src="https://s1.ticketm.net/tm/en-us/img/sys/1000/cal_next.gif" alt="next month" />';
function buildCalendarPicker(){
    var dpck	= new DatePicker({
        relative	: 'calendar_from_input',
        relativeAppend : true,
        language	: 'en',
        disablePastDate : true,
        disableFutureDate : false,
        relativePosition : true,
        topOffset: -4,
        leftOffset: 92,
        zindex: 11,
        
        /*enableCloseEffect : false,*/
        enableShowEffect : false,
        enableCloseEffect : false
        /*showEffect	: 'appear'*/
    });
    dpck.setDateFormat([ "mm", "dd", "yyyy" ], "/");

    var dpck2	= new DatePicker({
        relative	: 'calendar_to_input',
        relativeAppend : true,
        language	: 'en',
        disablePastDate : true,
        disableFutureDate : false,
        relativePosition : true,
        zindex: 11,
                topOffset: -4,
        leftOffset: 92,        
        /*enableCloseEffect : false,*/
        enableShowEffect : false,
        enableCloseEffect : false
        /*showEffect	: 'appear'*/
    });
    dpck2.setDateFormat([ "mm", "dd", "yyyy" ], "/");
}
/*]]>*/