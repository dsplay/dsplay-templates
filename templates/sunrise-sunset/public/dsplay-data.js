var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Sunrise and sunset" media ("dsplay.sunrise-sunset/1"); the player puts it here as `result`, with
    // how long the media stays on screen (`duration`, ms). On the dev server the sample days are today and tomorrow, built below.
    // From the dev server: ?moment=before (up, after), ?duration=30000, ?locale=en (es, fr, de, it), ?place=, ?empty=1.
    duration: 15000,
    result: {
        schema: 'dsplay.sunrise-sunset/1',
        place: 'Lisboa',
        // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it (the sun halfway, for years).
        days: [
            { date: '2027-01-01', until: 4102444800000, riseAt: 1000000000000, setAt: 2600000000000, rise: '07:54', set: '17:24', minutes: 570 }
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

(function () {
    var HOUR = 3600000;
    var midnight = new Date();
    midnight.setHours(0, 0, 0, 0);
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var sample = [['07:54', '17:24'], ['07:55', '17:25']];
    dsplay_media.result.days = sample.map(function (times, i) {
        var day = new Date(midnight.getTime() + i * 24 * HOUR + 12 * HOUR);
        var start = midnight.getTime() + i * 24 * HOUR;
        var at = function (time) { return start + Number(time.slice(0, 2)) * HOUR + Number(time.slice(3)) * 60000; };
        return {
            date: day.getFullYear() + '-' + two(day.getMonth() + 1) + '-' + two(day.getDate()),
            until: start + 24 * HOUR,
            riseAt: at(times[0]),
            setAt: at(times[1]),
            rise: times[0],
            set: times[1],
            minutes: (at(times[1]) - at(times[0])) / 60000
        };
    });

    // Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
    var query = window.location.search;
    var moment = /[?&]moment=(before|up|after)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    var place = /[?&]place=([^&]*)/.exec(query);
    if (moment) {
        var today = dsplay_media.result.days[0];
        var now = Date.now();
        today.riseAt = now + { before: 1, up: -3, after: -12 }[moment[1]] * HOUR;
        today.setAt = today.riseAt + 9.5 * HOUR;
        today.until = Math.max(today.until, now + HOUR);
    }
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (place) dsplay_media.result.place = decodeURIComponent(place[1]);
    if (/[?&]empty=1/.test(query)) dsplay_media.result = {};
})();
