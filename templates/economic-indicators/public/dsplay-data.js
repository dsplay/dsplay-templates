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
    result: (function () {
        function series(id, firstYear, firstMonth, values) {
            var history = values.map(function (value, i) {
                var m = firstMonth - 1 + i;
                var month = (m % 12) + 1;
                return { month: (firstYear + Math.floor(m / 12)) + '-' + (month < 10 ? '0' : '') + month, value: value };
            });
            return { id: id, value: values[values.length - 1], month: history[history.length - 1].month, history: history };
        }
        return {
            schema: 'dsplay.economic-indicators/1',
            indicators: [
                series('selic', 2026, 1, [15, 15, 14.75, 14.5, 14.5, 14.25, 14.25, 14, 13.75, 13.75, 13.75, 13.75]),
                series('ipca', 2025, 12, [0.33, 0.33, 0.7, 0.88, 0.67, 0.58, 0.16, 0.07, -0.32, 0.82, 0.14, 0.36]),
                series('ipca12', 2025, 12, [4.26, 4.44, 3.81, 4.14, 4.39, 4.72, 4.64, 4.44, 4.22, 4.58, 4.63, 4.82]),
                series('cdi', 2026, 1, [14.9, 14.9, 14.65, 14.4, 14.4, 14.15, 14.15, 13.9, 13.65, 13.65, 13.65, 13.65])
            ]
        };
    })()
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
