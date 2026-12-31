var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Money tips" media ("finance-tip/1"); the player puts it here as `result`, with how many times
    // this media was played (`iteration`) and how long it stays on screen (`duration`, ms). From the dev server: ?iteration=N, ?duration=30000,
    // ?locale=en (es, fr, de, it) for the template's own words, ?long=3 for longer texts, ?empty=1 for an answer with no tip.
    duration: 15000,
    iteration: 0,
    result: {
        "schema": "finance-tip/1",
        "lang": "pt",
        "theme": "budget",
        "date": "2026-12-31",
        "generatedAt": "2026-12-31T00:05:00Z",
        "tips": [
            {
                "id": "pt-01",
                "tip": "Anote todos os gastos por um mês.",
                "detail": "Ver para onde o dinheiro vai é o primeiro passo para decidir o que mudar."
            },
            {
                "id": "pt-02",
                "tip": "Separe uma quantia assim que o salário chegar.",
                "detail": "Guardar antes de gastar torna a reserva um hábito."
            },
            {
                "id": "pt-03",
                "tip": "Antes de uma compra maior, espere um dia.",
                "detail": "A pausa separa a vontade do momento do que você precisa."
            },
            {
                "id": "pt-04",
                "tip": "Faça uma lista antes de ir ao mercado.",
                "detail": "Comprar com a lista reduz as compras por impulso."
            },
            {
                "id": "pt-05",
                "tip": "Confira a fatura do cartão todo mês.",
                "detail": "Assim você percebe cobranças que não reconhece."
            }
        ],
        "sources": [
            {
                "text": "Money tips written by AI, for education only; they are not financial advice",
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
