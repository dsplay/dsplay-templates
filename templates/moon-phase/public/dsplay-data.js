var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Moon phase" media ("dsplay.moon-phase/1"); the player puts it here as `result`, with how long
    // the media stays on screen (`duration`, ms). From the dev server: ?phase=full (new, waxingCrescent, firstQuarter, waxingGibbous,
    // waningGibbous, lastQuarter, waningCrescent), ?hemisphere=north, ?duration=30000, ?locale=en (es, fr, de, it), ?empty=1.
    duration: 15000,
    result: {
        schema: 'dsplay.moon-phase/1',
        date: '2026-12-30',
        hemisphere: 'south',
        phase: 'lastQuarter',
        illumination: 50,
        waxing: false,
        next: [
            { phase: 'new', date: '2027-01-07' },
            { phase: 'firstQuarter', date: '2027-01-15' },
            { phase: 'full', date: '2027-01-22' },
            { phase: 'lastQuarter', date: '2027-01-29' }
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

// Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
(function () {
    var query = window.location.search;
    var phase = /[?&]phase=([A-Za-z]+)/.exec(query);
    var hemisphere = /[?&]hemisphere=(north|south)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    var shapes = {
        new: [0, true], waxingCrescent: [28, true], firstQuarter: [50, true], waxingGibbous: [82, true],
        full: [100, false], waningGibbous: [82, false], lastQuarter: [50, false], waningCrescent: [28, false]
    };
    if (phase && shapes[phase[1]]) {
        dsplay_media.result.phase = phase[1];
        dsplay_media.result.illumination = shapes[phase[1]][0];
        dsplay_media.result.waxing = shapes[phase[1]][1];
    }
    if (hemisphere) dsplay_media.result.hemisphere = hemisphere[1];
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]empty=1/.test(query)) dsplay_media.result = {};
})();
