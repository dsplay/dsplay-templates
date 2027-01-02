var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};


var dsplay_media = {
    // What the DSPLAY player gateway answers for an "On this day" media ("on-this-day/1"); the player puts it here as `result`, with how long it stays
    // on screen (`duration`, ms). From the dev server: ?duration=30000, ?locale=en (es, fr, de, it) for the template's own words, ?long=1 for a
    // longer fact, ?empty=1 for an answer with no fact.
    duration: 20000,
    result: {
        "schema": "on-this-day/1",
        // only this file says so: the facts are shown on any date, as an example
        "sample": true,
        "topic": "general",
        "lang": "pt",
        "generatedAt": "2027-01-01T00:05:00Z",
        // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it.
        "days": [
            {"date": "2027-01-01", "facts": [{"year": 1801, "text": "O astrônomo Giuseppe Piazzi descobre Ceres, hoje classificado como planeta anão."}, {"year": 2002, "text": "O euro passa a circular como moeda em países da União Europeia."}, {"year": 2019, "text": "A sonda New Horizons, da NASA, sobrevoa Arrokoth, no Cinturão de Kuiper."}]}
        ],
        "sources": [
            { "text": "Wikipedia", "url": "https://pt.wikipedia.org", "license": "CC BY-SA 4.0" }
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

// Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
(function () {
    var query = window.location.search;
    var result = dsplay_media.result;
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]long=1/.test(query)) {
        result.days[0].facts[0] = { year: 2019, text: 'A sonda New Horizons, da NASA, sobrevoa Arrokoth, o objeto mais distante já visitado por uma nave.' };
    }
    // the sample is shown as today's
    var two = function (n) { return n < 10 ? '0' + n : '' + n; };
    var now = new Date();
    result.days[0].date = now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate());
    if (/[?&]empty=1/.test(query)) result.days = [];
})();
