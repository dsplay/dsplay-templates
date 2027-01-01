var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};


var dsplay_media = {
    // What the DSPLAY player gateway answers for this media ("space-photo-of-the-day/1"); the player puts it here as `result`, with how long it stays on screen
    // (`duration`, ms), and with the image already on the device. From the dev server: ?duration=30000, ?locale=en (es, fr, de, it) for the
    // template's own words, ?long=1 for a longer caption, ?image=<url> for another picture, ?empty=1 for an answer with no image.
    duration: 20000,
    result: {
        "schema": "space-photo-of-the-day/1",
        "lang": "pt",
        "generatedAt": "2027-01-01T00:05:00Z",
        // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it.
        "days": [
            {"date": "2027-01-01", "title": "Um retrato de Saturno", "text": "Um grande mosaico em cores naturais de Saturno e seus anéis, montado com imagens da sonda Cassini de outubro de 2004.", "credit": "NASA/JPL/Space Science Institute", "image": "https://images-assets.nasa.gov/image/PIA06193/PIA06193~medium.jpg"}
        ],
        "sources": [ {"text": "NASA Image and Video Library", "url": "https://images.nasa.gov", "license": "NASA media usage guidelines"} ]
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
    var image = /[?&]image=([^&]+)/.exec(query);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (image) result.days[0].image = decodeURIComponent(image[1]);
    if (/[?&]long=1/.test(query)) {
        var longer = {"title": "A nuvem das Pleiades vista em infravermelho pelo telescópio Spitzer", "text": "O aglomerado conhecido como Sete Irmãs parece flutuar sobre um leito de poeira, que envolve as estrelas em véus visíveis apenas em luz infravermelha."};
        for (var key in longer) result.days[0][key] = longer[key];
    }
    // the sample is shown as today's
    var two = function (n) { return n < 10 ? '0' + n : '' + n; };
    var now = new Date();
    result.days[0].date = now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate());
    if (/[?&]empty=1/.test(query)) result.days = [];
})();
