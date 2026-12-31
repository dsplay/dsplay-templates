var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Digital security" media ("digital-security-tip/1"); the player puts it here as `result`, with how many times
    // this media was played (`iteration`) and how long it stays on screen (`duration`, ms). From the dev server: ?iteration=N, ?duration=30000,
    // ?locale=en (es, fr, de, it) for the template's own words, ?long=3 for longer texts, ?empty=1 for an answer with no tip.
    duration: 15000,
    iteration: 0,
    result: {
        "schema": "digital-security-tip/1",
        "lang": "pt",
        "theme": "phishing",
        "date": "2026-12-31",
        "generatedAt": "2026-12-31T00:05:00Z",
        "tips": [
            {
                "id": "pt-01",
                "tip": "Desconfie de mensagens que pedem pressa.",
                "detail": "Golpistas criam urgência para você clicar antes de conferir quem enviou."
            },
            {
                "id": "pt-02",
                "tip": "Use uma senha diferente em cada serviço.",
                "detail": "Se uma vazar, as outras contas continuam protegidas."
            },
            {
                "id": "pt-03",
                "tip": "Bloqueie a tela ao sair da mesa.",
                "detail": "Ninguém usa o que é seu enquanto você está longe."
            },
            {
                "id": "pt-04",
                "tip": "Ative a verificação em duas etapas.",
                "detail": "A senha sozinha deixa de bastar para entrar na sua conta."
            },
            {
                "id": "pt-05",
                "tip": "Confirme pedidos de dinheiro por outro canal.",
                "detail": "Uma conta de um conhecido pode ter sido invadida."
            }
        ],
        "sources": [
            {
                "text": "Digital security tips written by AI; follow your company's own policy",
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
