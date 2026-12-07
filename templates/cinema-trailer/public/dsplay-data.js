var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 19,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a Cinema showtimes media ("cinema-showtimes/2"); the player puts it here as `result`, with how many
    // times this media was played (`iteration`: each play takes the next film with a trailer) and how long it stays on screen (`duration`, ms).
    // To try another film from the dev server add ?iteration=N to the URL.
    duration: 30000,
    iteration: 0,
    result: {
        "schema": "cinema-showtimes/2",
        "source": "ingresso",
        "city": { "name": "São Paulo" },
        "chain": { "name": "Cinemark", "logo": "https://ingresso-a.akamaihd.net/prd/img/cinema/avatar/avatarcorporation_1.svg", "color": "#DD0000" },
        "ticketSite": { "name": "Ingresso.com", "logo": "https://ingresso-a.akamaihd.net/catalog/img/ingresso-logo-v1-desktop-final.svg", "color": "#1f1f1f" },
        "films": [
            { "id": "29919", "title": "Jogos Vorazes: Amanhecer Na Colheita", "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/jogos-vorazes-amanhecer-na-colheita/e2aa2ec6-035a-41bf-834a-389a9dd01f4b.webp", "banner": "https://ingresso-a.akamaihd.net/prd/img/movie/jogos-vorazes-amanhecer-na-colheita/6ae0b7e6-6bf1-418b-9f9c-d9f5f1679f5f.webp", "genres": ["Ação", "Aventura"], "rating": "16 anos", "ratingColor": "#EC1D25", "durationMin": 159,
              "trailer": { "provider": "youtube", "id": "c6pRE7JfJkY" },
              "ticketUrl": "https://www.ingresso.com/filme/jogos-vorazes-amanhecer-na-colheita?city=sao-paulo&partnership=home",
                "synopsis": "Uma sinopse de exemplo: dois ou três parágrafos curtos sobre o filme, com o que ele conta e o que o espectador pode esperar da sessão.",
                "cast": ["Atriz Exemplo", "Ator Exemplo", "Atriz Convidada", "Ator Convidado"] },
            { "id": "32983", "title": "Enfeitiçadas: Bem-Vindos A Hexe", "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/enfeiticadas-bem-vindos-a-hexe/32420f84-f27f-486e-88f0-2f9ce20e2b56.webp", "banner": "https://ingresso-a.akamaihd.net/prd/img/movie/enfeiticadas-bem-vindos-a-hexe/d3ddd26a-3abf-45b5-929a-4a19fbcf7c76.webp", "genres": ["Animação"], "rating": "10 anos", "ratingColor": "#0095DA", "durationMin": 103,
              "trailer": { "provider": "youtube", "id": "aqz-KE-bpKQ" },
              "ticketUrl": "https://www.ingresso.com/filme/enfeiticadas-bem-vindos-a-hexe?city=sao-paulo&partnership=home",
                "synopsis": "Uma sinopse de exemplo: dois ou três parágrafos curtos sobre o filme, com o que ele conta e o que o espectador pode esperar da sessão.",
                "cast": ["Atriz Exemplo", "Ator Exemplo", "Atriz Convidada", "Ator Convidado"] },
            { "id": "30651", "title": "Entrando Numa Grande Fria", "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/entrando-numa-grande-fria/af61855d-32f9-4064-94d9-f05d9f82224e.webp", "banner": "https://ingresso-a.akamaihd.net/prd/img/movie/entrando-numa-grande-fria/909d8bc4-2d66-4466-8586-784fe964bb84.webp", "genres": ["Comédia"], "rating": "12 anos", "ratingColor": "#FBC115", "durationMin": 105,
              "ticketUrl": "https://www.ingresso.com/filme/entrando-numa-grande-fria?city=sao-paulo&partnership=home",
                "synopsis": "Uma sinopse de exemplo: dois ou três parágrafos curtos sobre o filme, com o que ele conta e o que o espectador pode esperar da sessão.",
                "cast": ["Atriz Exemplo", "Ator Exemplo", "Atriz Convidada", "Ator Convidado"] },
            { "id": "34541", "title": "Homem-Aranha: Um (Novo) Novo Dia (Versão Estendida)", "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/homem-aranha-um-novo-novo-dia-versao-estendida/578a5893-54ab-427c-bab5-2e265daaf5ac.webp", "banner": "https://ingresso-a.akamaihd.net/prd/img/movie/homem-aranha-um-novo-novo-dia-versao-estendida/d6c32e27-c45b-4cb4-b46a-7b3dfd11491a.webp", "genres": ["Ação", "Aventura", "Fantasia", "Ficção Científica"], "rating": "12 anos", "ratingColor": "#FBC115", "durationMin": 151,
              "ticketUrl": "https://www.ingresso.com/filme/homem-aranha-um-novo-novo-dia-versao-estendida?city=sao-paulo&partnership=home",
                "synopsis": "Uma sinopse de exemplo: dois ou três parágrafos curtos sobre o filme, com o que ele conta e o que o espectador pode esperar da sessão.",
                "cast": ["Atriz Exemplo", "Ator Exemplo", "Atriz Convidada", "Ator Convidado"] },
            { "id": "31958", "title": "O Nascimento De Cristo: Zero D.C", "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/o-nascimento-de-cristo-zero-d-c/4107e0c6-365c-4e3f-9715-baa41f5f3412.webp", "banner": "https://ingresso-a.akamaihd.net/prd/img/movie/o-nascimento-de-cristo-zero-d-c/3f9bb918-0ed9-4a3e-922c-6ba871c81c77.webp", "genres": ["Drama", "Suspense"], "rating": "12 anos", "ratingColor": "#FBC115", "durationMin": 105,
              "ticketUrl": "https://www.ingresso.com/filme/o-nascimento-de-cristo-zero-d-c?city=sao-paulo&partnership=home",
                "synopsis": "Uma sinopse de exemplo: dois ou três parágrafos curtos sobre o filme, com o que ele conta e o que o espectador pode esperar da sessão.",
                "cast": ["Atriz Exemplo", "Ator Exemplo", "Atriz Convidada", "Ator Convidado"] },
            { "id": "31536", "title": "Noite Ainda Mais Infeliz", "poster": "https://ingresso-a.akamaihd.net/prd/img/movie/noite-ainda-mais-infeliz/00e1008c-0b36-481b-90e5-1ba7ec2a52c0.webp", "banner": "https://ingresso-a.akamaihd.net/prd/img/movie/noite-ainda-mais-infeliz/14188c0a-9904-4358-9733-f47a088b52f9.webp", "genres": ["Ação", "Comédia"], "rating": "16 anos", "ratingColor": "#EC1D25", "durationMin": 110,
              "ticketUrl": "https://www.ingresso.com/filme/noite-ainda-mais-infeliz?city=sao-paulo&partnership=home",
                "synopsis": "Uma sinopse de exemplo: dois ou três parágrafos curtos sobre o filme, com o que ele conta e o que o espectador pode esperar da sessão.",
                "cast": ["Atriz Exemplo", "Ator Exemplo", "Atriz Convidada", "Ator Convidado"] }
        ]
    },
};

var dsplay_template = {};
