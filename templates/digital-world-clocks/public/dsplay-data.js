var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // A "World clocks (digital)" media: its cities (up to eight, `Local` is the screen's own time), how the hour is written ("auto", "24h", "12h")
    // and an optional logo address. The player puts these fields here, with how long the media stays on screen (`duration`, ms).
    // From the dev server: ?cities=London,Tokyo, ?format=12h, ?duration=30000, ?locale=en (es, fr, de, it).
    duration: 15000,
    city_01: 'São Paulo',
    city_02: 'New York',
    city_03: 'London',
    city_04: 'Tokyo',
    city_05: 'Dubai',
    city_06: 'Lisbon',
    city_07: '',
    city_08: '',
    hour_format: 'auto',
    logo_url: ''
};

var dsplay_template = {
    // optional company logo (an uploaded image)
    brand: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png'
};

(function () {
    // Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
    var query = window.location.search;
    var cities = /[?&]cities=([^&]*)/.exec(query);
    var format = /[?&]format=(auto|24h|12h)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (cities) {
        var names = decodeURIComponent(cities[1]).split(',');
        for (var i = 1; i <= 8; i += 1) dsplay_media['city_0' + i] = names[i - 1] || '';
    }
    if (format) dsplay_media.hour_format = format[1];
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
})();
