var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Quote of the day" media ("quote-of-the-day/1"); the player puts it here as `result`, with how long
    // it stays on screen (`duration`, ms). From the dev server: ?duration=30000, ?locale=en (es, fr, de, it) for the template's own words,
    // ?long=1 for a longer quote, ?original=1 for quotes with no author, ?empty=1 for an answer with no quote.
    duration: 15000,
    result: {
        "schema": "quote-of-the-day/1",
        "kind": "authored",
        "lang": "pt",
        "theme": "persistence",
        "generatedAt": "2026-12-31T00:05:00Z",
        // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it (a past date still shows).
        "days": [
            {"date": "2026-01-01", "text": "Não é por serem difíceis que não ousamos; é por não ousarmos que são difíceis.", "author": "Sêneca"},
            {"date": "2026-01-02", "text": "Pequenos golpes derrubam grandes carvalhos.", "author": "Benjamin Franklin"}
        ],
        "sources": [
            { "text": "Quotes by authors in the public domain, translated by DSPLAY", "url": "https://dsplay.tv", "license": "Public domain originals" }
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

// Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
(function () {
    var query = window.location.search;
    // the sample days become today and tomorrow, so the screen turns at midnight like the real one
    dsplay_media.result.days.forEach(function (day, offset) {
        var date = new Date();
        date.setDate(date.getDate() + offset);
        var two = function (n) { return n < 10 ? '0' + n : '' + n; };
        day.date = date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate());
    });
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]long=1/.test(query)) dsplay_media.result.days[0].text = 'Se você construiu castelos no ar, seu trabalho não precisa se perder: é lá que eles devem estar. Agora ponha os alicerces debaixo deles.';
    if (/[?&]original=1/.test(query)) dsplay_media.result.days.forEach(function (day) { day.author = null; });
    if (/[?&]empty=1/.test(query)) dsplay_media.result.days = [];
})();
