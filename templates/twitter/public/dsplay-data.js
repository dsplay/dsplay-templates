// Mock data for local development. Scenarios by URL, e.g. http://localhost:5211/?post=3&style=impact
//   post=N (1..8)  show only that post, without rotation (3 long, 4 very long, 5 text only, 6 media only, 7 video)
//   text=...  name=...  user=0 (no user)  avatar=0  empty=1 (no posts)  likes=12345  shares=0
//   media=0|1|5|video|tall|broken (replaces the pictures)  locale=en_US  debug=1
//   plus any template variable: style=neo|impact (default neo), theme=dark, background_color=%23777777, relief_strength=strong, logo_url=/test-assets/logo.svg,
//   media_fit=cover, background_image=/test-assets/background.svg, color_primary=%23B3205F, animation_enabled=false
(function () {
  var query = {};
  window.location.search.replace(/^\?/, '').split('&').forEach(function (pair) {
    if (pair) {
      var kv = pair.split('=');
      query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
  });

  function photo(n) {
    var url = '/test-assets/photo-' + n + '.svg';
    return { id: 'm' + n, type: 'image', urls: { tb: url, sm: url, md: url, lg: url } };
  }
  function video() {
    var url = '/test-assets/photo-4.svg';
    return { id: 'mv', type: 'video', urls: { tb: url, sm: url, md: url, lg: url } };
  }

  var long = 'Behind the scenes with the cast of Nightfall: three seasons, one very long summer and a crew that never slept. Thank you to everyone who watched, shared and argued about the ending with us. #NightfallSeason3 @novacast https://example.com/behind-the-scenes/season-3 +55 11 91234-5678';
  var veryLong = 'We are thrilled to announce that the Nova Network streaming app is now available on every smart TV, phone and tablet in the country, with downloads for offline viewing, profiles for the whole family and a brand new player that remembers where you stopped. Update the app today, open the new Discover tab and tell us which series you want next. #NovaApp #Streaming #Nightfall https://example.com/app-launch/download-now/2024/season-3-finale';

  var POSTS = [
    { id: '1001', text: 'New season of Nightfall premieres this Friday at 9pm ⭐ #NightfallSeason3', created: '2024-01-25T17:14:56.000Z', media: [photo(1)], likes: 109, shares: 20 },
    { id: '1002', text: 'Behind the scenes with the cast of Nightfall — can\'t wait for you to see this 🎬 #BehindTheScenes @novacast', created: '2024-01-25T14:00:00.000Z', media: [photo(2), photo(3), photo(4), photo(5), photo(1)], likes: 12345, shares: 1530 },
    { id: '1003', text: long, created: '2024-01-25T02:00:00.000Z', media: [photo(3)], likes: 848, shares: 153 },
    { id: '1004', text: veryLong, created: '2024-01-24T22:10:00.000Z', media: [photo(5)], likes: 3200, shares: 0 },
    { id: '1005', text: 'Catch up on every episode before the finale at https://example.com/watch/all-episodes 📺', created: '2024-01-24T10:30:00.000Z', media: [], likes: 67, shares: 8 },
    { id: '1006', text: '', created: '2024-01-24T08:00:00.000Z', media: [photo(2)], likes: 0, shares: 2400000 },
    { id: '1007', text: 'Premiere night! Watch the trailer 👇', created: '2024-01-23T20:00:00.000Z', media: [video()], likes: 15, shares: 3 },
    { id: '1008', text: 'RT @novapromo: Enter our giveaway for a chance to win exclusive merch! #NovaGiveaway', created: '2024-01-23T09:00:00.000Z', media: [] }
  ];
  POSTS.forEach(function (post) {
    post.link = 'https://x.com/NovaNetwork/status/' + post.id;
  });

  var posts = POSTS;
  if (query.post) {
    posts = [POSTS[Math.max(0, Math.min(POSTS.length - 1, parseInt(query.post, 10) - 1))]];
  }
  posts = posts.map(function (post) {
    var copy = {};
    Object.keys(post).forEach(function (k) { copy[k] = post[k]; });
    if (query.text !== undefined) copy.text = query.text;
    if (query.likes !== undefined) copy.likes = parseInt(query.likes, 10);
    if (query.shares !== undefined) copy.shares = parseInt(query.shares, 10);
    if (query.media === '0') copy.media = [];
    if (query.media === '1') copy.media = [photo(1)];
    if (query.media === '5') copy.media = [photo(1), photo(2), photo(3), photo(4), photo(5)];
    if (query.media === 'video') copy.media = [video()];
    if (query.media === 'tall') copy.media = [{ id: 'mt', type: 'image', urls: { md: '/test-assets/photo-tall.svg' } }];
    if (query.media === 'broken') copy.media = [{ id: 'mb', type: 'image', urls: { md: '/test-assets/missing.png' } }];
    return copy;
  });
  if (query.empty === '1') {
    posts = [];
  }

  var user = {
    id: '1000000003',
    name: query.name || 'Nova Network',
    username: 'NovaNetwork',
    location: 'United States',
    pic: query.avatar === '0' ? '' : '/test-assets/avatar.svg'
  };

  window.dsplay_config = { locale: query.locale || 'pt_BR', osVersion: 23, appVersion: 99 };

  window.dsplay_media = {
    duration: query.post ? 600000 : 40000,
    result: {
      validity: '2024-01-26T14:02:06.985Z',
      showOutdated: true,
      data: { user: query.user === '0' ? null : user, posts: posts }
    }
  };

  var template = {};
  Object.keys(query).forEach(function (key) {
    if (['post', 'text', 'name', 'avatar', 'user', 'empty', 'likes', 'shares', 'media', 'locale', 'debug'].indexOf(key) < 0) {
      template[key] = query[key];
    }
  });
  window.dsplay_template = template;
}());
