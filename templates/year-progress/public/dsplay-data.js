var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // A "Year progress" media: which periods are shown under the year. The player puts these fields here, with how long the media stays on screen (`duration`, ms).
    // From the dev server: ?month=false, ?quarter=false, ?week=false, ?duration=30000, ?locale=en (es, fr, de, it).
    duration: 15000,
    show_month: true,
    show_quarter: true,
    show_week: true
};

var dsplay_template = {};

(function () {
    // Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
    var query = window.location.search;
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    ['month', 'quarter', 'week'].forEach(function (period) {
        if (query.indexOf(period + '=false') !== -1) dsplay_media['show_' + period] = false;
    });
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
})();
