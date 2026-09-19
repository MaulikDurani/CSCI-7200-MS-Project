(function (notifications, $, undefined) {
    var debug = 0;
    var notificationsLoaded = false;
    var notificationsCacheTime = (1 * 60);
    var notificationsLastUpdated = null;

    notifications.Ack = function (id, callback) {
        $("li[data-notification-id='" + id + "']").slideUp(250, function () {
            var numDisplayed = $(".notif:visible").length;
            if (numDisplayed == 0) {
                $("#notification-dropdown").removeClass("open");
            }
            $("#notification-count").html('' + numDisplayed + ' Total');
        });
        var url = AddCacheBuster("/api/notification/acknowledge?id=" + encodeURIComponent(id));
        $.getJSON(url, function (data) {
            if (typeof (callback) != 'undefined') {
                callback();
            }
        });
    };
    notifications.DeclineInvitation = function (id, cid) {
        var url = AddCacheBuster("/api/notification/declineinvitation?id=" + encodeURIComponent(id) + "&cid=" + encodeURIComponent(cid));
        $.getJSON(url, function (data) {
            if (data[0] == 'OK') {
                notifications.Ack(id);
            }
            else {
                alert('There was a problem declining the invitation!');
            }
        });
    };
    notifications.RemoveNotification = function (id) {
        var url = AddCacheBuster("/api/notification/remove?id=" + encodeURIComponent(id));
        $.getJSON(url, function (data) {
            if (data[0] == 'OK') {
                notifications.Ack(id);
            }
            else {
                console.log('There was a problem removing the notification');
            }
        });
    };
    notifications.UpdateNotificationCount = function () {
        var url = AddCacheBuster("/api/notification/count");
        $.getJSON(url, function (data) {
            var numUnread = data[0];
            var currentUnread = $("#notification-badge").text();
            if (numUnread != currentUnread) {
                if (numUnread == '0') {
                    $("#notification-badge").html('');
                }
                else {
                    $("#notification-badge").html(numUnread);
                    $("#notification-badge").myshake();
                }
            }
        });
    };

    notifications.Activate = function () {
        trackEvent("Notifications Opened");
        var currentDateAsSeconds = new Date().getTime() / 1000;
        if(notificationsLastUpdated && ((currentDateAsSeconds - notificationsCacheTime) < notificationsLastUpdated)) {
            return false;
        }
        notificationsLastUpdated = currentDateAsSeconds;
        $("#notification-badge").html('');
        $.ajax({
            url: AddCacheBuster("/notifications/list"),
            beforeSend: function before(e) {
                var prehtml = '<li class="arrow"></li>';
                prehtml += '<li class="notif New notification-loading"><div style="padding: 10px;"><center>Loading...</center></div></li>';
                $("#notification").html(prehtml);
            },
            complete: function after(e) {
            },
            //I don't think I want to build the notification HTML on the client.
            //In general, I think we overuse the pattern of creating HTML by appending JS
            //strings.
            //It's more complicated, harder to edit than having a simple
            //Razor view per notification type, and likely slower than just retrieving
            //an HTML payload.
            success: function process(result) {
                $("#notification").click(function (e) {
                    e.stopPropagation();
                });
                var nhtml = '';
                var anyNotifications = false;
                $(".notification-loading").remove();
                $("#notification").html('<div id="notification-container">' + result + '</div><div id="notification-view-more" style="float:right;padding-right: 10px;"><span id="notification-count"></span></div>');
                $(".notif-remove").click(function () {
                    var notificationId = $(this).attr('data-notification-id');
                    notifications.Ack(notificationId);
                    return false;
                });
                $(".accept-contest").click(function() {
                    var contestId = $(this).attr('data-contest-id');
                    localStorage.setItem("notificationId", $(this).attr("data-notification-id"));
                    $("#notification-dropdown").removeClass("open");
                    window.location.href = '/contest/draftteam/' + contestId + '/?bypassChallPop=true';
                    });
                $(".accepted-contest").click(function () {
                    var contestId = $(this).attr('data-contest-id');
                    $("#notification-dropdown").removeClass("open");
                    window.location.href = '/contest/redirecttocontestpage/' + contestId;
                });
                $(".decline-contest").click(function () {
                    var contestId = $(this).attr('data-contest-id');
                    var notificationId = $(this).attr('data-notification-id');
                    notifications.DeclineInvitation(notificationId, contestId);
                });
                $(".invite-more-contest").click(function () {
                    var contestId = $(this).attr('data-contest-id');
                    var notificationId = $(this).attr('data-notification-id');
                    $("#notification-dropdown").removeClass("open");
                    draftKingsMain.DirectChallengeInviteToContestPop(contestId);
                    return false;
                });
                $(".send-challenge").click(function () {
                    var userId = $(this).attr('data-referral-userid');
                    $("#notification-dropdown").removeClass("open");
                    draftKingsMain.DirectChallengePop('create', { PrefillUserIds: [userId] });
                    return false;
                });
                $(".general-action").click(function () {
                    var actionUrl = $(this).attr('data-action-url');
                    $("#notification-dropdown").removeClass("open");
                    window.location.href = actionUrl;
                });

                var numNotifications = 0;
                $(".notification-created-date").each(function () {
                    if ($(this).attr('data-created-date') != '') {
                        numNotifications++;
                        $(this).html(moment($(this).attr('data-created-date') + " UTC").fromNow());
                    }
                });
                $("#notification-count").html('(' + numNotifications + ' Total)');
                $(".notif").mouseenter(function () {
                    $(this).addClass('hover');
                    $(".notif-remove", $(this)).show();
                }).mouseleave(function () {
                    $(this).removeClass('hover');
                    $(".notif-remove", $(this)).hide();
                });
                $('.notif-remove').qtip(qtipOrange);
            },
            error: function (xhr, ajaxOptions, thrownError) {
            }
        });
    };

    notifications.Init = function () {
        debug = window.location.toString().indexOf('debug=1') >= 0;

        $('#notification-dropdown').on('show.bs.dropdown', function () { notifications.Activate(); });
        $('#notification-hover-dropdown').on('mouseover', function () { if (!notificationsLoaded) { notificationsLoaded = true; notifications.Activate(); } }); // raptor
        $('#notification-hover-dropdown').on('mouseleave', function () { notificationsLoaded = false; });
    };

}(window.notifications = window.notifications || {}, jQuery));
jQuery.fn.myshake = function (steps, duration, amount, vertical) {
    var s = steps || 4;
    var d = duration || 250;
    var a = amount || 4;
    var v = vertical || false;
    var cur = parseInt(this.css(v ? "top" : "left"), 10);
    if (isNaN(cur))
        cur = 0;

    var ds = d / s;

    if (v) {
        for (i = 0; i < s; i++)
            this.animate({ "top": cur + a + "px" }, ds).animate({ "top": cur - a + "px" }, ds);
        this.animate({ "top": cur }, 20);
    }
    else {
        for (i = 0; i < s; i++)
            this.animate({ "left": cur + a }, ds).animate({ "left": cur - a + "px" }, ds);
        this.animate({ "left": cur }, 20);
    }

    return this;
}
