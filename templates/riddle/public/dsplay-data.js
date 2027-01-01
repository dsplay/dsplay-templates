var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};


var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Riddle" media ("riddle/1"); the player puts it here as `result`, with how long it stays on screen
    // (`duration`, ms) and how many times it was already shown (`iteration`). From the dev server: ?duration=30000, ?iteration=1,
    // ?locale=en (es, fr, de, it) for the template's own words, ?long=1 for longer texts, ?empty=1 for an answer with no riddle.
    duration: 20000,
    iteration: 0,
    result: {
        "schema": "riddle/1",
        "lang": "pt",
        "generatedAt": "2027-01-01T00:05:00Z",
        "riddles": [
            {"id": "pt-1", "question": "Qual é o próximo número: 2, 6, 12, 20, 30…?", "answer": "42. As diferenças crescem de 2 em 2."},
            {"id": "pt-2", "question": "Em uma corrida, você ultrapassa quem está em segundo lugar. Em que posição você fica?", "answer": "Em segundo: você toma o lugar de quem ultrapassou."}
        ],
        "sources": [
            { "text": "Riddles written by AI", "url": "https://dsplay.tv", "license": "Generated text" }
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
    var iteration = /[?&]iteration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (iteration) dsplay_media.iteration = Number(iteration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]long=1/.test(query)) {
        result.riddles[0].question = 'Você tem um balde de 5 litros e outro de 3 litros, sem marcas. Como medir exatamente 4 litros de água?';
        result.riddles[0].answer = 'Encha o de 5 e passe para o de 3: sobram 2. Esvazie o de 3, ponha os 2 nele, encha o de 5 e complete o de 3: ficam 4.';
    }
    if (/[?&]empty=1/.test(query)) result.riddles = [];
})();
