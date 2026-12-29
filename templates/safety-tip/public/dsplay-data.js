var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Safety tip" media ("safety-tip/1"); the player puts it here as `result`, with how many times
    // this media was played (`iteration`) and how long it stays on screen (`duration`, ms). From the dev server: ?iteration=N, ?duration=30000,
    // ?locale=en (es, fr, de, it) for the template's own words, ?long=3 for longer texts, ?empty=1 for an answer with no tip.
    duration: 15000,
    iteration: 0,
    result: {
        "schema": "safety-tip/1",
        "lang": "pt",
        "theme": "ppe",
        "date": "2026-12-29",
        "generatedAt": "2026-12-29T00:05:00Z",
        "tips": [
            {"id": "pt-01", "tip": "Use o capacete ajustado e preso.", "detail": "Capacete solto cai justamente na hora em que você precisa dele."},
            {"id": "pt-02", "tip": "Ao levantar peso, dobre os joelhos e mantenha a carga perto do corpo.", "detail": "Assim o esforço vai para as pernas, e não para a coluna."},
            {"id": "pt-03", "tip": "Antes da manutenção, desligue a máquina, bloqueie o acionamento e sinalize.", "detail": "Um religamento por engano pode causar ferimentos graves."},
            {"id": "pt-04", "tip": "Mantenha as saídas de emergência sempre livres.", "detail": "Numa evacuação, qualquer obstáculo custa tempo."},
            {"id": "pt-05", "tip": "Não use equipamento com fio desencapado; avise o responsável.", "detail": "O contato com a parte exposta pode causar um choque."}
        ],
        "sources": [
            { "text": "Safety tips written by AI; they do not replace your safety professional", "url": "https://dsplay.tv", "license": "Generated text" }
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
