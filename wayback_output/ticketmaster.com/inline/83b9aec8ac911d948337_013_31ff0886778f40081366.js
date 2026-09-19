var promise_memberData_dataLoaded = undefined;

var _MEMBER_DATA = undefined;(function () {
    var member_id = window.GetCookie ? window.GetCookie('MID') : undefined;
    if (member_id) {
        var success_handler = function (data, status, xhr) {
            _MEMBER_DATA = data.member;
        };
        var fail_handler = function (xhr, message, error_odject) {
            _MEMBER_DATA = null;
        };
        promise_memberData_dataLoaded = jQuery.ajax({
            url:      '/json/member',
            dataType: 'json',
            success:  success_handler,
            fail:     fail_handler
        }).promise();
    } else {
        _MEMBER_DATA = null;
    }
})();