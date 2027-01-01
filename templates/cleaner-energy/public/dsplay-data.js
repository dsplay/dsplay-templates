var dsplay_config = {
    locale: 'en_gb',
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
        "schema": "dsplay.cleaner-energy/1",
        "region": 12,
        "intensity": 199,
        "index": "high",
        "from": "2027-01-01T16:00Z",
        "to": "2027-01-01T16:30Z",
        "mix": [
            {
                "fuel": "gas",
                "percent": 43.5
            },
            {
                "fuel": "imports",
                "percent": 34.6
            },
            {
                "fuel": "wind",
                "percent": 13
            },
            {
                "fuel": "biomass",
                "percent": 5.4
            },
            {
                "fuel": "nuclear",
                "percent": 2.2
            },
            {
                "fuel": "solar",
                "percent": 1.3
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
