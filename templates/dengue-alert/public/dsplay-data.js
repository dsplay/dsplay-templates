var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};


var dsplay_media = {
    // What the DSPLAY player gateway answers for this media; the player puts it here as `result`, with how long it stays on screen (`duration`, ms).
    // From the dev server: ?duration=30000, ?locale=pt_br (en, es, fr, de, it) for the template's own words, ?empty=1 for an answer with nothing.
    duration: 20000,
    // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it.
    result: {
        "schema": "dsplay.dengue-alert/1",
        "city": "São Paulo",
        "state": "SP",
        "level": 2,
        "from": "2026-12-20",
        "to": "2026-12-26",
        "cases": 1547,
        "per100k": 12.7,
        "trend": "down",
        "trendWeeks": 2,
        "weeks": [
            {
                "week": 44,
                "cases": 1873,
                "level": 1
            },
            {
                "week": 45,
                "cases": 1684,
                "level": 3
            },
            {
                "week": 46,
                "cases": 2091,
                "level": 3
            },
            {
                "week": 47,
                "cases": 2152,
                "level": 3
            },
            {
                "week": 48,
                "cases": 2269,
                "level": 3
            },
            {
                "week": 49,
                "cases": 2174,
                "level": 3
            },
            {
                "week": 50,
                "cases": 1774,
                "level": 1
            },
            {
                "week": 51,
                "cases": 1547,
                "level": 2
            }
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

// Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
(function () {
    var query = window.location.search;
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]empty=1/.test(query)) dsplay_media.result = {};
})();
