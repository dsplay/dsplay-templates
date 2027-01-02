var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for an "Economic indicators" media ("dsplay.economic-indicators/1"), with only the indicators the media
    // ticked; the player puts it here as `result`, with how long the media stays on screen (`duration`, ms). From the dev server:
    // ?show=selic (ipca, ipca12, cdi, or several separated by commas), ?duration=30000, ?locale=en (es, fr, de, it), ?empty=1.
    duration: 15000,
    // Written out, not computed: the CMS reads this object without running any code, and draws its previews from it.
    result: {
        "schema": "dsplay.economic-indicators/1",
        "indicators": [
            {
                "id": "selic", "value": 13.75, "month": "2026-12",
                "history": [
                    { "month": "2026-01", "value": 15 },
                    { "month": "2026-02", "value": 15 },
                    { "month": "2026-03", "value": 14.75 },
                    { "month": "2026-04", "value": 14.5 },
                    { "month": "2026-05", "value": 14.5 },
                    { "month": "2026-06", "value": 14.25 },
                    { "month": "2026-07", "value": 14.25 },
                    { "month": "2026-08", "value": 14 },
                    { "month": "2026-09", "value": 13.75 },
                    { "month": "2026-10", "value": 13.75 },
                    { "month": "2026-11", "value": 13.75 },
                    { "month": "2026-12", "value": 13.75 }
                ]
            },
            {
                "id": "ipca", "value": 0.36, "month": "2026-11",
                "history": [
                    { "month": "2025-12", "value": 0.33 },
                    { "month": "2026-01", "value": 0.33 },
                    { "month": "2026-02", "value": 0.7 },
                    { "month": "2026-03", "value": 0.88 },
                    { "month": "2026-04", "value": 0.67 },
                    { "month": "2026-05", "value": 0.58 },
                    { "month": "2026-06", "value": 0.16 },
                    { "month": "2026-07", "value": 0.07 },
                    { "month": "2026-08", "value": -0.32 },
                    { "month": "2026-09", "value": 0.82 },
                    { "month": "2026-10", "value": 0.14 },
                    { "month": "2026-11", "value": 0.36 }
                ]
            },
            {
                "id": "ipca12", "value": 4.82, "month": "2026-11",
                "history": [
                    { "month": "2025-12", "value": 4.26 },
                    { "month": "2026-01", "value": 4.44 },
                    { "month": "2026-02", "value": 3.81 },
                    { "month": "2026-03", "value": 4.14 },
                    { "month": "2026-04", "value": 4.39 },
                    { "month": "2026-05", "value": 4.72 },
                    { "month": "2026-06", "value": 4.64 },
                    { "month": "2026-07", "value": 4.44 },
                    { "month": "2026-08", "value": 4.22 },
                    { "month": "2026-09", "value": 4.58 },
                    { "month": "2026-10", "value": 4.63 },
                    { "month": "2026-11", "value": 4.82 }
                ]
            },
            {
                "id": "cdi", "value": 13.65, "month": "2026-12",
                "history": [
                    { "month": "2026-01", "value": 14.9 },
                    { "month": "2026-02", "value": 14.9 },
                    { "month": "2026-03", "value": 14.65 },
                    { "month": "2026-04", "value": 14.4 },
                    { "month": "2026-05", "value": 14.4 },
                    { "month": "2026-06", "value": 14.15 },
                    { "month": "2026-07", "value": 14.15 },
                    { "month": "2026-08", "value": 13.9 },
                    { "month": "2026-09", "value": 13.65 },
                    { "month": "2026-10", "value": 13.65 },
                    { "month": "2026-11", "value": 13.65 },
                    { "month": "2026-12", "value": 13.65 }
                ]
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
    var show = /[?&]show=([a-z0-9,]+)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (show) {
        var ids = show[1].split(',');
        dsplay_media.result.indicators = dsplay_media.result.indicators.filter(function (item) { return ids.indexOf(item.id) >= 0; });
    }
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]empty=1/.test(query)) dsplay_media.result = {};
})();
