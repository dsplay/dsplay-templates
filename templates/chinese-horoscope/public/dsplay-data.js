var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 19,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a Chinese Horoscope media ("chinese-horoscope/1"); the player puts it here as `result`, with how many
    // times this media was played (`iteration`) and how long it stays on screen (`duration`, ms). Every field is filled so that the CMS preview and the
    // screenshots show the whole template.
    // To try another screen from the dev server add ?iteration=N to the URL (one animal a screen: animal N mod 12; the Duo style: pair N mod 6),
    // ?locale=en (or es, fr, de, it) for the template's own language, ?period=yearly for the yearly reading (long texts); the text of the animals is in
    // the language of the answer.
    duration: 15000,
    iteration: 7,
    result: {
        "schema": "chinese-horoscope/1",
        "period": "daily",
        "date": "2027-03-15",
        "lang": "pt",
        "generatedAt": "2027-03-15T00:05:00Z",
        "year": {
            "year": 2027,
            "animal": "goat",
            "element": "fire",
            "from": "2027-02-06",
            "to": "2028-01-25"
        },
        "animals": [
            {
                "animal": "rat",
                "element": "water",
                "years": [
                    1936,
                    1948,
                    1960,
                    1972,
                    1984,
                    1996,
                    2008,
                    2020
                ],
                "keyword": "Esperteza",
                "text": "Uma informação que parecia pequena abre um bom caminho. Guarde para usar na hora certa.",
                "love": 4,
                "work": 5,
                "health": 3,
                "luckyNumber": 9,
                "luckyColor": "blue",
                "compatible": "dragon"
            },
            {
                "animal": "ox",
                "element": "earth",
                "years": [
                    1937,
                    1949,
                    1961,
                    1973,
                    1985,
                    1997,
                    2009,
                    2021
                ],
                "keyword": "Constância",
                "text": "O dia rende para quem segue o próprio ritmo. Termine o que começou antes de abrir outra frente.",
                "love": 3,
                "work": 4,
                "health": 4,
                "luckyNumber": 6,
                "luckyColor": "green",
                "compatible": "snake"
            },
            {
                "animal": "tiger",
                "element": "wood",
                "years": [
                    1938,
                    1950,
                    1962,
                    1974,
                    1986,
                    1998,
                    2010,
                    2022
                ],
                "keyword": "Coragem",
                "text": "Sua coragem anima quem está por perto. Escolha uma batalha e dê a ela toda a atenção.",
                "love": 5,
                "work": 4,
                "health": 4,
                "luckyNumber": 27,
                "luckyColor": "orange",
                "compatible": "horse"
            },
            {
                "animal": "rabbit",
                "element": "wood",
                "years": [
                    1939,
                    1951,
                    1963,
                    1975,
                    1987,
                    1999,
                    2011,
                    2023
                ],
                "keyword": "Delicadeza",
                "text": "Um gesto gentil resolve uma conversa difícil. Deixe a pressa do lado de fora.",
                "love": 4,
                "work": 3,
                "health": 5,
                "luckyNumber": 3,
                "luckyColor": "pink",
                "compatible": "goat"
            },
            {
                "animal": "dragon",
                "element": "earth",
                "years": [
                    1940,
                    1952,
                    1964,
                    1976,
                    1988,
                    2000,
                    2012,
                    2024
                ],
                "keyword": "Ambição",
                "text": "Uma ideia grande pede o primeiro passo hoje. Convide alguém para dividir o entusiasmo.",
                "love": 5,
                "work": 5,
                "health": 3,
                "luckyNumber": 8,
                "luckyColor": "gold",
                "compatible": "monkey"
            },
            {
                "animal": "snake",
                "element": "fire",
                "years": [
                    1941,
                    1953,
                    1965,
                    1977,
                    1989,
                    2001,
                    2013,
                    2025
                ],
                "keyword": "Intuição",
                "text": "Confie no que você percebeu sem precisar explicar. A resposta chega no fim da tarde.",
                "love": 3,
                "work": 4,
                "health": 4,
                "luckyNumber": 14,
                "luckyColor": "red",
                "compatible": "rooster"
            },
            {
                "animal": "horse",
                "element": "fire",
                "years": [
                    1942,
                    1954,
                    1966,
                    1978,
                    1990,
                    2002,
                    2014,
                    2026
                ],
                "keyword": "Movimento",
                "text": "Há energia de sobra para mudar a rotina. Uma caminhada curta organiza os pensamentos.",
                "love": 4,
                "work": 3,
                "health": 5,
                "luckyNumber": 7,
                "luckyColor": "yellow",
                "compatible": "tiger"
            },
            {
                "animal": "goat",
                "element": "earth",
                "years": [
                    1943,
                    1955,
                    1967,
                    1979,
                    1991,
                    2003,
                    2015,
                    2027
                ],
                "keyword": "Harmonia",
                "text": "A calma traz um acordo que agrada a todos. Separe um momento para criar algo com as mãos.",
                "love": 5,
                "work": 3,
                "health": 4,
                "luckyNumber": 21,
                "luckyColor": "teal",
                "compatible": "pig"
            },
            {
                "animal": "monkey",
                "element": "metal",
                "years": [
                    1944,
                    1956,
                    1968,
                    1980,
                    1992,
                    2004,
                    2016
                ],
                "keyword": "Invenção",
                "text": "Uma solução improvisada funciona melhor do que o plano. Ria do imprevisto e siga.",
                "love": 3,
                "work": 5,
                "health": 3,
                "luckyNumber": 5,
                "luckyColor": "white",
                "compatible": "rat"
            },
            {
                "animal": "rooster",
                "element": "metal",
                "years": [
                    1945,
                    1957,
                    1969,
                    1981,
                    1993,
                    2005,
                    2017
                ],
                "keyword": "Clareza",
                "text": "Os detalhes falam alto e você os escuta. Diga o que pensa com cuidado nas palavras.",
                "love": 4,
                "work": 4,
                "health": 3,
                "luckyNumber": 11,
                "luckyColor": "purple",
                "compatible": "ox"
            },
            {
                "animal": "dog",
                "element": "earth",
                "years": [
                    1946,
                    1958,
                    1970,
                    1982,
                    1994,
                    2006,
                    2018
                ],
                "keyword": "Lealdade",
                "text": "Um amigo precisa da sua presença mais do que de um conselho. Escutar já ajuda muito.",
                "love": 3,
                "work": 4,
                "health": 5,
                "luckyNumber": 33,
                "luckyColor": "red",
                "compatible": "rabbit"
            },
            {
                "animal": "pig",
                "element": "water",
                "years": [
                    1947,
                    1959,
                    1971,
                    1983,
                    1995,
                    2007,
                    2019
                ],
                "keyword": "Fartura",
                "text": "Pequenos prazeres deixam o dia mais leve. Aproveite a mesa e a boa companhia.",
                "love": 5,
                "work": 3,
                "health": 4,
                "luckyNumber": 2,
                "luckyColor": "yellow",
                "compatible": "goat"
            }
        ],
        "sources": [
            {
                "text": "Horoscope written by AI for entertainment",
                "url": "https://dsplay.tv",
                "license": "Generated text, not advice and not a prediction"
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
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (iteration) dsplay_media.iteration = Number(iteration[1]);
    if (locale) dsplay_config.locale = locale[1];
    if (/[?&]period=yearly/.test(query)) {
        dsplay_media.result.period = 'yearly';
        dsplay_media.result.animals.forEach(function (animal) {
            animal.text += ' O ano pede paciência nos primeiros meses e recompensa quem cuida das relações. No trabalho, uma porta se abre perto do meio do ano para quem chega preparado. No amor, conversas sinceras valem mais do que grandes promessas. Cuide do descanso: é ele que sustenta o resto.';
        });
    }
})();
