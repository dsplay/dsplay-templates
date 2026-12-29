var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Did you know?" media ("did-you-know/1"); the player puts it here as `result`, with how many times
    // this media was played (`iteration`) and how long it stays on screen (`duration`, ms). From the dev server: ?iteration=N, ?duration=30000,
    // ?locale=en (es, fr, de, it) for the template's own words, ?long=3 for longer texts, ?empty=1 for an answer with no fact.
    duration: 15000,
    iteration: 0,
    result: {
        "schema": "did-you-know/1",
        "lang": "pt",
        "theme": "science",
        "date": "2026-12-29",
        "generatedAt": "2026-12-29T00:05:00Z",
        "facts": [
            {"id": "pt-01", "fact": "Um polvo tem três corações.", "detail": "Dois levam o sangue às brânquias e o terceiro ao resto do corpo."},
            {"id": "pt-02", "fact": "Um dia em Vênus dura mais que um ano em Vênus.", "detail": "O planeta gira tão devagar que completa a volta ao Sol antes de dar um giro em torno de si."},
            {"id": "pt-03", "fact": "A Torre Eiffel cresce alguns centímetros no verão.", "detail": "O ferro se dilata com o calor e encolhe de novo quando esfria."},
            {"id": "pt-04", "fact": "O wombat faz cocô em forma de cubo.", "detail": "As fezes empilhadas não rolam e ajudam a marcar o território."},
            {"id": "pt-05", "fact": "As impressões digitais do coala se parecem com as humanas.", "detail": "Vistas ao microscópio, são difíceis de distinguir das nossas."},
            {"id": "pt-06", "fact": "A luz do Sol leva cerca de oito minutos para chegar à Terra.", "detail": "Ela percorre quase 150 milhões de quilômetros pelo espaço."}
        ],
        "sources": [
            { "text": "Facts written by AI for entertainment", "url": "https://dsplay.tv", "license": "Generated text" }
        ]
    }
};

var dsplay_template = {
    // this template has no variables
};

// Dev server only: the page's own address picks the screen (the player never sets these; it injects the real data before any script runs).
(function () {
    var query = window.location.search;
    var iteration = /[?&]iteration=(\d+)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    var long = /[?&]long=(\d+)/.exec(query);
    if (iteration) dsplay_media.iteration = Number(iteration[1]);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (long) {
        var repeat = function (text) { return new Array(Number(long[1]) + 1).join(text + ' '); };
        dsplay_media.result.facts.forEach(function (item) {
            item.fact = repeat(item.fact);
            item.detail = repeat(item.detail);
        });
    }
    if (/[?&]empty=1/.test(query)) dsplay_media.result.facts = [];
})();
