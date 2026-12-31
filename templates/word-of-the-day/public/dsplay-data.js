var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Word of the day" media ("word-of-the-day/1"); the player puts it here as `result`, with how long
    // it stays on screen (`duration`, ms). From the dev server: ?duration=30000, ?locale=en (es, fr, de, it) for the template's own words,
    // ?foreign=1 for a word being learned (with a translation), ?long=1 for longer texts, ?empty=1 for an answer with no word.
    duration: 15000,
    result: {
        "schema": "word-of-the-day/1",
        "theme": "general",
        "lang": "pt",
        "wordLang": "pt",
        "foreign": false,
        "generatedAt": "2026-12-31T00:05:00Z",
        // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it (a past date still shows).
        "days": [
            {"date": "2026-01-01", "word": "Resiliência", "pron": "re·si·li·ên·cia", "cls": "substantivo", "meaning": "Capacidade de se adaptar e se recuperar depois de uma dificuldade.", "example": "A equipe mostrou resiliência quando o sistema saiu do ar.", "translation": null},
            {"date": "2026-01-02", "word": "Empatia", "pron": "em·pa·ti·a", "cls": "substantivo", "meaning": "Capacidade de entender o que a outra pessoa sente.", "example": "Ouvir com empatia resolve metade do problema.", "translation": null}
        ],
        "sources": [
            { "text": "Words written by AI", "url": "https://dsplay.tv", "license": "Generated text" }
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
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (duration) dsplay_media.duration = Number(duration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]foreign=1/.test(query)) {
        result.wordLang = 'en';
        result.foreign = true;
        result.days = [{ date: '2026-01-01', word: 'Deadline', pron: '/ˈded.laɪn/', cls: 'substantivo', meaning: 'Prazo final', example: 'The deadline for the report is Friday.', translation: 'O prazo do relatório é sexta-feira.' }];
    }
    // ?study=ja, zh or ar: words of another script
    var study = /[?&]study=(ja|zh|ar)/.exec(query);
    if (study) {
        var samples = {
            ja: ['勉強', 'benkyō', '毎朝、三十分日本語を勉強してから仕事に行きます。'],
            zh: ['爱', 'ài', '我们全家人都很爱喝这种茶，每天早上都要喝一杯。'],
            ar: ['مكتبة', 'maktaba', 'أذهب إلى المكتبة كل يوم لأقرأ كتابا جديدا مع أصدقائي.'],
        };
        var sample = samples[study[1]];
        result.wordLang = study[1];
        result.foreign = true;
        result.days = [{ date: '2026-01-01', word: sample[0], pron: sample[1], cls: 'substantivo', meaning: 'Significado de exemplo', example: sample[2], translation: 'Tradução de exemplo da frase.' }];
    }
    if (/[?&]long=1/.test(query)) {
        result.days[0].word = 'Responsabilidade';
        result.days[0].pron = 'res·pon·sa·bi·li·da·de';
        result.days[0].cls = 'substantivo feminino';
        result.days[0].meaning = 'Obrigação de responder pelos próprios atos e de cumprir com cuidado o que foi assumido com outras pessoas.';
        result.days[0].example = 'Cuidar do equipamento que todos usam é uma responsabilidade de cada pessoa da equipe.';
    }
    // the sample days start today, so the screen turns at midnight like the real one
    result.days.forEach(function (day, offset) {
        var date = new Date();
        date.setDate(date.getDate() + offset);
        var two = function (n) { return n < 10 ? '0' + n : '' + n; };
        day.date = date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate());
    });
    if (/[?&]empty=1/.test(query)) result.days = [];
})();
