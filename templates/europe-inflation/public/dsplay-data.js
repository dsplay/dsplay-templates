var dsplay_config = {
    locale: 'en_us',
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
        "schema": "dsplay.europe-inflation/1",
        "country": "PT",
        "month": "2026-11",
        "value": 3.4,
        "previous": {
            "month": "2026-10",
            "value": 3.9
        },
        "others": [
            {
                "country": "IT",
                "value": 5.6
            },
            {
                "country": "ES",
                "value": 4.1
            },
            {
                "country": "EA",
                "value": 3.7
            },
            {
                "country": "FR",
                "value": 3.1
            },
            {
                "country": "NL",
                "value": 2.9
            },
            {
                "country": "DE",
                "value": 2.7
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
