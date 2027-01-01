var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};


var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Recipe of the day" media ("recipe-of-the-day/1"); the player puts it here as `result`, with how
    // long it stays on screen (`duration`, ms). From the dev server: ?duration=60000, ?locale=en (es, fr, de, it) for the template's own words,
    // ?long=1 for a longer recipe, ?empty=1 for an answer with no recipe.
    duration: 30000,
    result: {
        "schema": "recipe-of-the-day/1",
        "category": "lunch",
        "lang": "pt",
        "generatedAt": "2027-01-01T00:05:00Z",
        // Written out, not computed: the CMS reads this object without running the code below, and draws its previews from it (a past date still shows).
        "days": [
            {"date": "2027-01-01", "name": "Omelete de forno", "minutes": 25, "servings": 4, "ingredients": ["4 ovos", "1 tomate", "1 abobrinha pequena", "50 g de queijo", "Sal e cheiro-verde"], "steps": ["Bata os ovos com o sal.", "Misture os legumes picados e o queijo.", "Asse a 200 °C por 20 minutos."]},
            {"date": "2027-01-02", "name": "Macarrão com tomate fresco", "minutes": 20, "servings": 2, "ingredients": ["200 g de macarrão", "3 tomates", "1 dente de alho", "Manjericão", "Azeite e sal"], "steps": ["Cozinhe o macarrão.", "Refogue o alho e os tomates no azeite.", "Misture tudo e finalize com manjericão."]}
        ],
        "sources": [
            { "text": "Recipes written by AI", "url": "https://dsplay.tv", "license": "Generated text" }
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
    if (/[?&]long=1/.test(query)) {
        result.days[0].name = 'Salada morna de grão-de-bico com legumes assados';
        result.days[0].ingredients = ['2 xícaras de grão-de-bico cozido', '1 abobrinha em cubos', '1 pimentão vermelho', '1 cebola roxa', '2 colheres de azeite', 'Suco de meio limão', 'Sal, cominho e salsinha'];
        result.days[0].steps = ['Aqueça o forno a 220 °C.', 'Espalhe os legumes, regue com azeite e asse por 20 minutos.', 'Junte o grão-de-bico e asse por mais 5 minutos.', 'Tempere com limão, cominho e salsinha.'];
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
