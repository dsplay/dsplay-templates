var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a Quiz media ("quiz/1"); the player puts it here as `result`, with how many times this media was
    // played (`iteration`) and how long it stays on screen (`duration`, ms). The question waits for 55% of the duration (between 5 and 15 seconds),
    // then the answer is revealed. From the dev server: ?iteration=N, ?duration=30000, ?locale=en (es, fr, de, it) for the template's own words,
    // ?long=3 for longer texts, ?empty=1 for an answer with no question.
    duration: 20000,
    iteration: 0,
    result: {
        "schema": "quiz/1",
        "lang": "pt",
        "theme": "general",
        "date": "2026-12-28",
        "generatedAt": "2026-12-28T00:05:00Z",
        "questions": [
            {"id": "pt-01", "question": "Qual é o maior planeta do Sistema Solar?", "options": ["Saturno", "Júpiter", "Netuno", "Terra"], "answer": 1, "explanation": "Júpiter tem mais massa que todos os outros planetas juntos."},
            {"id": "pt-02", "question": "Quantos ossos tem o corpo de um adulto?", "options": ["186", "206", "226", "246"], "answer": 1, "explanation": "São 206 ossos; um bebê nasce com mais, que se unem com o tempo."},
            {"id": "pt-03", "question": "Qual é o maior oceano da Terra?", "options": ["Atlântico", "Índico", "Ártico", "Pacífico"], "answer": 3, "explanation": "O Pacífico cobre cerca de um terço da superfície do planeta."},
            {"id": "pt-04", "question": "Que gás as plantas absorvem na fotossíntese?", "options": ["Gás carbônico", "Oxigênio", "Nitrogênio", "Hélio"], "answer": 0, "explanation": "As plantas absorvem gás carbônico e liberam oxigênio."},
            {"id": "pt-05", "question": "Em que continente fica o Egito?", "options": ["Ásia", "Europa", "África", "Oceania"], "answer": 2, "explanation": "A maior parte do Egito fica no nordeste da África."},
            {"id": "pt-06", "question": "Quantos lados tem um hexágono?", "options": ["Cinco", "Seis", "Sete", "Oito"], "answer": 1, "explanation": "O prefixo hexa vem do grego e significa seis."}
        ],
        "sources": [
            { "text": "Quiz written by AI for entertainment", "url": "https://dsplay.tv", "license": "Generated text" }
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
        dsplay_media.result.questions.forEach(function (q) {
            q.question = repeat(q.question);
            q.options = q.options.map(repeat);
            q.explanation = repeat(q.explanation);
        });
    }
    if (/[?&]empty=1/.test(query)) dsplay_media.result.questions = [];
})();
