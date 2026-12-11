// Mock data for local development. Scenarios by URL, e.g. http://localhost:5213/?text=long&media=none
//   n=1..6 (posts shown; default 4)   only=1..6 (start at that post and show only it)   text=short|medium|long|280|hashtags|none
//   media=none|1|5|video|wide   name=long   noavatar=1   nouser=1 (no user at all)   nolink=1   nolikes=1   empty=1 (no posts)
//   locale=en_US   bg=1 / bgp=1 (background images)
//   style=neo|impact (default neo)   logo=1 (an operator logo; there is no default logo)   pic=1 (profile_picture/user_screen_name in the template: must be IGNORED)
//   plus any template variable: display_mode=image_only, theme=dark, background_color=%23777777, color_primary=%23FF0000,
//   relief_strength=strong, logo_url=..., animation_enabled=false, show_qr_code=false ...
(function () {
  var query = {};
  window.location.search.replace(/^\?/, '').split('&').forEach(function (pair) {
    if (pair) {
      var kv = pair.split('=');
      query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
  });

  var photo = function (i) {
    var url = './test-assets/photo-' + i + '.svg';
    return { id: url, type: 'image', urls: { tb: url, sm: url, md: url, lg: url } };
  };

  var texts = {
    short: 'Fresh brew, fresh start #freshbrew',
    medium: 'Thank you to everyone who joined our weekend tasting event! Tag a friend who needs to try this and come back next Saturday for the new roasts @localfoodie #weekendvibes #coffee',
    long: 'New seasonal menu is here! Check it out at https://example.com/menu/autumn/2024?ref=instagram and tell us which one is your favorite. Our baristas worked for months on these recipes, with beans from three small farms, and every cup comes with a story behind it. Swing by before 9am for happy hour pricing and bring a friend, because the second drink is on us until the end of the month. We love seeing you here every morning! #fallflavors #newmenu #coffee #latteart #barista #specialtycoffee #localbusiness',
    hashtags: 'Weekend special at the cafe: two for one on all filter coffees until noon, all weekend long, no coupon needed #coffee #weekend #brunch #specialty #latteart #espresso #filter #cafe',
  };
  var base = 'Questions about catering? Call us at +55 (11) 91234-5678 or send a DM @dailygrindcafe 📞 #catering #smallbusiness';
  texts['280'] = (base + ' ' + texts.medium + ' ' + texts.medium).slice(0, 280);

  var defaults = [
    'Fresh brew, fresh start ☕ Swing by before 9am for happy hour pricing! #freshbrew #mondaymotivation',
    'Thank you to everyone who joined our weekend tasting event 🎉 Tag a friend who needs to try this! @localfoodie #weekendvibes',
    'New seasonal menu is here! Check it out at https://example.com/menu 🍂 #fallflavors #newmenu',
    base,
    'Behind the scenes with our baristas this morning 🌅 #teamwork #baristalife',
    'Best latte art competition results are in! Congrats to our winner 🏆 #latteart #competition',
  ];

  var posts = [];
  for (var i = 1; i <= 6; i += 1) {
    var media = [photo(i)];
    if (i === 2 || i === 5) {
      media.push(photo(((i + 1) % 6) + 1));
    }
    if (query.media === 'none') media = [];
    if (query.media === '1') media = [photo(i)];
    if (query.media === '5') media = [1, 2, 3, 4, 5].map(function (k) { return photo(k); });
    if (query.media === 'video') {
      media = [{ id: 'v' + i, type: 'video', urls: { tb: './test-assets/photo-' + i + '.svg', md: './test-assets/photo-' + i + '.svg' } }];
    }
    if (query.media === 'wide') {
      var wide = './test-assets/photo-wide.svg';
      media = [{ id: wide, type: 'image', urls: { tb: wide, md: wide, lg: wide } }];
    }
    var text = defaults[i - 1];
    if (query.text && query.text !== 'none') text = texts[query.text] || text;
    if (query.text === 'none') text = '';
    posts.push({
      id: 'example-post-00' + i,
      text: text,
      created: '2024-01-' + (10 + i) + 'T13:36:11.000Z',
      media: media,
      link: query.nolink === '1' ? '' : 'https://www.instagram.com/p/Cexample00' + i + '/',
      tags: [],
      likes: query.nolikes === '1' ? undefined : 139 * i,
      comments: query.nolikes === '1' ? undefined : 17 + i * 3,
    });
  }
  if (query.only) {
    posts = [posts[Number(query.only) - 1]];
  } else {
    posts = posts.slice(0, Number(query.n || 4));
  }
  if (query.empty === '1') posts = [];

  var user = {
    id: '1000000001',
    name: query.name === 'long' ? 'The Daily Grind Cafe and Roastery of Downtown São Paulo' : 'The Daily Grind Cafe',
    username: 'dailygrindcafe',
    pic: query.noavatar === '1' ? '' : './test-assets/avatar.svg',
  };

  window.dsplay_config = { locale: query.locale || 'pt_BR', osVersion: 23, appVersion: 99 };

  window.dsplay_media = {
    duration: Number(query.duration || 50000),
    postCount: posts.length || 1,
    result: {
      validity: '2024-01-25T11:34:42.778Z',
      showOutdated: true,
      data: query.nouser === '1' ? { posts: posts } : { user: user, posts: posts },
    },
  };

  var skip = ['n', 'only', 'text', 'media', 'name', 'noavatar', 'nouser', 'nolink', 'nolikes', 'empty', 'locale', 'pic', 'logo', 'bg', 'bgp', 'duration'];
  var template = {};
  if (query.pic === '1') {
    template.profile_picture = './test-assets/photo-4.svg';
    template.user_screen_name = 'Frank Castle';
  }
  if (query.logo === '1') template.logo = './test-assets/logo.svg';
  if (query.bg === '1') template.background_image = './test-assets/bg-grain.svg';
  if (query.bgp === '1') template.background_image_portrait = './test-assets/bg-grain.svg';
  Object.keys(query).forEach(function (key) {
    if (skip.indexOf(key) < 0) {
      template[key] = query[key];
    }
  });
  window.dsplay_template = template;
}());
