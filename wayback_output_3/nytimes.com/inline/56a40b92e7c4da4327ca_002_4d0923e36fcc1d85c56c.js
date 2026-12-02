document.addEventListener('DOMContentLoaded', function () {
        var now = new Date();
        var previewTime = (now.getHours() * 100) + now.getMinutes();
        if (!window.NYTD) {
            window.NYTD = {};
        }
        window.NYTD.displayBriefings = function (time) {
            var timedBriefings = document.getElementsByClassName('timedBriefing');
            if (!timedBriefings.length) {
                return;
            }
            var attrClass, attrStart, attrEnd, startTime, endTime;
            var reFormat = /^\d{2}:\d{2}$/;
            var reHide = / timedBriefingHide/i;

            for (var i = 0; i < timedBriefings.length; i++) {
                attrClass = timedBriefings[i].getAttribute('class');
                attrStart = timedBriefings[i].getAttribute('data-start-time');
                attrEnd = timedBriefings[i].getAttribute('data-end-time');
                if (attrStart && attrEnd && reFormat.test(attrStart) && reFormat.test(attrEnd)) {
                    startTime = Number.parseInt(attrStart.replace(':',''), 10);
                    endTime = Number.parseInt(attrEnd.replace(':',''), 10);

                    // need to account for when the time span is across midnight
                    if (startTime > endTime) {
                        if (((time >= startTime) || (time < endTime)) && reHide.test(attrClass)) {
                            timedBriefings[i].setAttribute('class', attrClass.replace(reHide, ''));
                        }
                        if (((time < startTime) && (time >= endTime)) && !reHide.test(attrClass)) {
                            timedBriefings[i].setAttribute('class', (attrClass + ' timedBriefingHide'));
                        }
                    } else {
                        if ((time >= startTime) && (time < endTime) && reHide.test(attrClass)) {
                            timedBriefings[i].setAttribute('class', attrClass.replace(reHide, ''));
                        }
                        if (((time < startTime) || (time >= endTime)) && !reHide.test(attrClass)) {
                            timedBriefings[i].setAttribute('class', (attrClass + ' timedBriefingHide'));
                        }
                    }
                }
            }
        };
        var rePreviewTime = /previewTime=(\d*)/;
        var matches = window.location.search.match(rePreviewTime);
        if (matches && matches.length > 1) {
            previewTime = Number.parseInt(matches[1]);
        }

        window.NYTD.displayBriefings(previewTime);
    });