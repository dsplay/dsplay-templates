var dsplay_config = {
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 23,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    // What the DSPLAY player gateway answers for a "Satisfaction survey" media ("survey/1"). A player without the gateway hands over
    // `surveyUrl`, `surveyTitle`, … as fields of the media instead. From the dev server: ?logo=1, ?closed=1, ?long=1, ?locale=en.
    duration: 20000,
    result: {
        schema: 'survey/1',
        url: 'https://content.dsplay.tv/survey/123456.7890.0123456789abcdef',
        title: 'Como foi sua visita?',
        text: 'Sua opinião leva menos de um minuto.',
        lang: 'pt',
        open: true,
        colors: { background: '#1D4ED8', text: '#FFFFFF', accent: '#FBBF24' },
        logo: '',
        photo: '',
    },
};

var dsplay_template = {
    // this template has no variables: the look is the media's
};

// Dev server only: the page's own address picks the case (the player injects the real data before any script runs).
(function () {
    var query = window.location.search;
    var result = dsplay_media.result;
    var locale = /[?&]locale=([A-Za-z_-]+)/.exec(query);
    if (locale) dsplay_config.locale = result.lang = locale[1];
    if (/[?&]closed=1/.test(query)) result.open = false;
    if (/[?&]long=1/.test(query)) result.title = 'Como você avalia o atendimento que recebeu hoje em nossa loja?';
    if (/[?&]logo=1/.test(query)) {
        var canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 200;
        var context = canvas.getContext('2d');
        context.fillStyle = '#D62839';
        context.fillRect(20, 20, 160, 160);
        context.fillStyle = '#FFBE28';
        context.fillRect(200, 70, 380, 60);
        result.logo = canvas.toDataURL('image/png');
        result.colors = { background: '#D62839', text: '#FFFFFF', accent: '#FFBE28' };
    }
}());
