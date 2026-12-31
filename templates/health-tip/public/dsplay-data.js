var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Health and well-being" media ("health-tip/1"); the player puts it here as `result`, with how many times
    // this media was played (`iteration`) and how long it stays on screen (`duration`, ms). From the dev server: ?iteration=N, ?duration=30000,
    // ?locale=en (es, fr, de, it) for the template's own words, ?long=3 for longer texts, ?empty=1 for an answer with no tip.
    duration: 15000,
    iteration: 0,
    result: {
        "schema": "health-tip/1",
        "lang": "pt",
        "theme": "breaks",
        "date": "2026-12-31",
        "generatedAt": "2026-12-31T00:05:00Z",
        "tips": [
            {
                "id": "pt-01",
                "tip": "Levante e alongue os ombros a cada hora.",
                "detail": "Dois minutos em pé aliviam a tensão de quem passa o dia sentado."
            },
            {
                "id": "pt-02",
                "tip": "A cada vinte minutos, olhe para longe por vinte segundos.",
                "detail": "A pausa reduz o cansaço dos olhos diante da tela."
            },
            {
                "id": "pt-03",
                "tip": "Ajuste a cadeira para apoiar bem os pés no chão.",
                "detail": "Uma boa posição alivia a pressão nas pernas e nas costas."
            },
            {
                "id": "pt-04",
                "tip": "Deixe uma garrafa de água por perto.",
                "detail": "Ver a água ajuda a lembrar de beber ao longo do dia."
            },
            {
                "id": "pt-05",
                "tip": "Faça pausas curtas entre tarefas longas.",
                "detail": "Parar um instante ajuda a manter a atenção."
            }
        ],
        "sources": [
            {
                "text": "Health tips written by AI; they do not replace a health professional",
                "url": "https://dsplay.tv",
                "license": "Generated text"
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
    var iteration = /[?&]iteration=(\d+)/.exec(query);
    var duration = /[?&]duration=(\d+)/.exec(query);
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    var long = /[?&]long=(\d+)/.exec(query);
    if (iteration) dsplay_media.iteration = Number(iteration[1]);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (long) {
        var repeat = function (text) { return new Array(Number(long[1]) + 1).join(text + ' '); };
        dsplay_media.result.tips.forEach(function (item) {
            item.tip = repeat(item.tip);
            item.detail = repeat(item.detail);
        });
    }
    if (/[?&]empty=1/.test(query)) dsplay_media.result.tips = [];
})();
