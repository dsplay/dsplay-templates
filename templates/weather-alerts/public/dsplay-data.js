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
    // From the dev server: ?duration=30000, ?locale=pt_br (en, es, fr, de, it) for the template's own words, ?empty=1 for an answer with nothing, ?calm=1 for no alert in force.
    duration: 20000,
    // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it.
    result: {
        "schema": "dsplay.weather-alerts/1",
        "place": "Miami, FL",
        "checkedAt": "2027-01-01T09:30",
        "alerts": [
            {
                "event": "Rip Current Statement",
                "severity": "Moderate",
                "areas": "Coastal Palm Beach, Broward and Miami-Dade",
                "until": "2027-01-01T13:00",
                "instruction": "Swim near a lifeguard. If caught in a rip current, relax and float."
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
    if (/[?&]calm=1/.test(query)) dsplay_media.result.alerts = [];
    if (/[?&]empty=1/.test(query)) dsplay_media.result = {};
})();
