// Mock data for local development. Scenarios by URL, e.g. http://localhost:5215/?case=long&style=impact
//   case=normal (default) | long (600-char text, 40-char name) | short | medium | textonly | mediaonly | multi (5 photos)
//   | video | noavatar | nouser | empty | nometrics | one (1 metric) | two (2 metrics) | big (numbers above 9.999)
//   posts=N  (how many posts of the case)  locale=en_US  plus any template variable (style=neo|impact, color_primary=%23D50000, theme=dark, background_color=%23777777,
//   relief_strength=strong, show_text_panel=false, logo_url=https://.../logo.png (no logo = none drawn), animation_enabled=false, background_image=...)
(function () {
  var query = {};
  window.location.search.replace(/^\?/, '').split('&').forEach(function (pair) {
    if (pair) {
      var kv = pair.split('=');
      query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
  });
  var kase = query.case || 'normal';
  var base = './test-assets/';
  var photo = function (n) {
    var url = base + 'photo-' + n + '.svg';
    return { id: 'm' + n, type: 'image', urls: { tb: url, sm: url, md: url, lg: url } };
  };
  var LONG = 'Fresh arrangements just in for spring and we could not be happier to share them with everyone who has supported our little shop over the last ten wonderful years. Visit us in store at Rua das Flores 123 or order online at https://example.com/shop/spring-collection-2026?ref=facebook and call +55 (21) 98765-4321 for custom bouquets, weddings and corporate events. Thank you @localcommunity for all the love, we are so grateful. #freshflowers #springcollection #weddings #localbusiness #flowers #bouquets #gifts #celebrate';
  var MEDIUM = 'Fresh arrangements just in for spring 🌸 Visit us in store or order online at https://example.com/shop and tell your friends about @petalstem. Open every day from 9am. #freshflowers #springcollection';
  var SHORT = 'Fresh arrangements just in for spring 🌸';
  var textByCase = { long: LONG, short: SHORT, medium: MEDIUM };
  var base1 = {
    created: '2024-01-20T13:35:03+0000',
    link: 'https://www.facebook.com/petalstem/posts/pfbid02ExamplePostIdentifier1234567890',
    reactions: { like: 84, love: 52, wow: 3 },
    comments: 9,
    shares: 12,
  };
  var makePost = function (i) {
    var post = {};
    Object.keys(base1).forEach(function (k) { post[k] = base1[k]; });
    post.id = 'p' + i;
    post.text = textByCase[kase] || MEDIUM;
    post.media = [photo(1 + (i % 5))];
    if (kase === 'multi') { post.media = [photo(1), photo(2), photo(3), photo(4), photo(5)]; }
    if (kase === 'video') { post.media = [{ id: 'v1', type: 'video', urls: { tb: base + 'photo-2.svg', lg: base + 'photo-2.svg' } }]; }
    if (kase === 'textonly') { post.media = []; }
    if (kase === 'mediaonly') { post.text = ''; }
    if (kase === 'nometrics') { post.reactions = {}; post.comments = 0; post.shares = 0; }
    if (kase === 'one') { post.comments = 0; post.shares = 0; }
    if (kase === 'two') { post.shares = 0; }
    if (kase === 'big') { post.reactions = { like: 12300, love: 4100, haha: 50, care: 9 }; post.comments = 1250; post.shares = 2300000; }
    return post;
  };
  var n = Number(query.posts || 3);
  var posts = [];
  for (var i = 0; i < n; i += 1) { posts.push(makePost(i)); }
  if (kase === 'empty') { posts = []; }

  var user = {
    id: '1000000002',
    name: kase === 'long' ? 'Petal & Stem Flowers and Gardening Supplies Ltda' : 'Petal & Stem Flowers',
    username: 'petalstem',
    pic: kase === 'noavatar' ? '' : base + 'avatar.svg',
  };
  if (kase === 'nouser') { user = null; }

  window.dsplay_config = {
    locale: query.locale || 'pt_BR',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    osVersion: 23,
    appVersion: 99,
  };
  window.dsplay_media = {
    duration: Number(query.duration || 30000),
    postCount: n,
    result: {
      validity: '2030-01-25T17:32:09.425Z',
      showOutdated: true,
      data: user ? { user: user, posts: posts } : { posts: posts },
    },
  };
  var template = {};
  Object.keys(query).forEach(function (key) {
    if (['case', 'posts', 'locale', 'duration'].indexOf(key) < 0) {
      template[key] = query[key];
    }
  });
  window.dsplay_template = template;
}());
