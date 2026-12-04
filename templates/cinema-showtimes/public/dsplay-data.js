var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 19,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a Cinema showtimes media ("cinema-showtimes/1"); the player puts it here as `result`, with how many
    // times this media was played (`iteration`: each play turns the page) and how long it stays on screen (`duration`, ms).
    // To try another page from the dev server add ?iteration=N to the URL.
    duration: 30000,
    iteration: 0,
    result: {
        "schema": "cinema-showtimes/1",
        "source": "ingresso",
        "theater": { "name": "Cinema Belas Artes", "city": "São Paulo" },
        "day": "2026-12-04",
        "isToday": true,
        "films": [
            { "id": "29919", "title": "Jogos Vorazes: Amanhecer Na Colheita", "originalTitle": "The Hunger Games - Sunrise On The Reaping",
              "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/jogos-vorazes-amanhecer-na-colheita/e2aa2ec6-035a-41bf-834a-389a9dd01f4b.webp",
              "banner": null, "genres": ["Ação", "Aventura"], "rating": "16 anos", "ratingColor": "#EC1D25", "durationMin": 159,
              "ticketUrl": "https://www.ingresso.com/filme/jogos-vorazes-amanhecer-na-colheita?city=sao-paulo&partnership=home#cinema=cinema-belas-artes",
              "sessions": [
                { "time": "17:20", "tags": ["Dolby Atmos", "Dublado"], "room": "Sala 4" },
                { "time": "20:30", "tags": ["Legendado"], "room": "Sala 4" },
                { "time": "21:45", "tags": ["Dublado"], "room": "Sala 2" } ] },
            { "id": "30636", "title": "100 Dias", "originalTitle": null,
              "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/100-dias/566367c3-5e8b-4330-b1c9-57cf7faca732.webp",
              "banner": "https://festivaldorio.s3.amazonaws.com/2026/site/ingresso_com/ingresso_filme/100dias_f01cor_2026118598.jpg",
              "genres": ["Aventura", "Drama"], "rating": "12 anos", "ratingColor": "#F5A623", "durationMin": 116,
              "ticketUrl": "https://www.ingresso.com/filme/100-dias?city=sao-paulo&partnership=home#cinema=cinema-belas-artes",
              "sessions": [
                { "time": "18:00", "tags": ["Nacional"], "room": "Sala 1" },
                { "time": "20:10", "tags": ["Nacional"], "room": "Sala 1" } ] },
            { "id": "2185", "title": "O Menino E O Mundo", "originalTitle": "O Menino e o Mundo", "poster": null, "banner": null,
              "genres": ["Animação"], "rating": "Livre", "ratingColor": "#1AA84B", "durationMin": 80,
              "ticketUrl": "https://www.ingresso.com/filme/o-menino-e-o-mundo?city=sao-paulo&partnership=home#cinema=cinema-belas-artes",
              "sessions": [ { "time": "19:00", "tags": ["Nacional"], "room": "Sala 3" } ] },
            { "id": "1", "title": "A Paixão De Cristo (Relançamento)", "originalTitle": null, "poster": null, "banner": null,
              "genres": ["Drama"], "rating": "14 anos", "ratingColor": "#F26B21", "durationMin": 127, "ticketUrl": null,
              "sessions": [ { "time": "15:30", "tags": ["Legendado"], "room": "Sala 3" } ] }
        ]
    },
};

var dsplay_template = {};
