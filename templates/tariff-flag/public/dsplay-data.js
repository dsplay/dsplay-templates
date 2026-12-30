var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Tariff flag" media ("tariff-flag/1"); the player puts it here as `result`, with how long the
    // media stays on screen (`duration`, ms). From the dev server: ?flag=yellow (red1, red2, scarcity), ?duration=30000, ?locale=en (es, fr, de, it),
    // ?empty=1 for an answer with no flag.
    duration: 15000,
    result: {
        "schema": "tariff-flag/1",
        "month": "2026-12",
        "flag": "green",
        "costPer100kWh": 0,
        "history": [
            {"month": "2026-07", "flag": "yellow"},
            {"month": "2026-08", "flag": "yellow"},
            {"month": "2026-09", "flag": "yellow"},
            {"month": "2026-10", "flag": "green"},
            {"month": "2026-11", "flag": "green"},
            {"month": "2026-12", "flag": "green"}
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

// Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
(function () {
    var query = window.location.search;
    var flag = /[?&]flag=(green|yellow|red1|red2|scarcity)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    var costs = { green: 0, yellow: 1.885, red1: 4.463, red2: 7.877, scarcity: 14.2 };
    if (flag) {
        var result = dsplay_media.result;
        result.flag = flag[1];
        result.costPer100kWh = costs[flag[1]];
        result.history[result.history.length - 1].flag = flag[1];
    }
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]empty=1/.test(query)) dsplay_media.result = {};
})();
