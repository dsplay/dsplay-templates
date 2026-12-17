import { describe, it, expect, afterEach, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';

// the lib reads window.dsplay_* once at import time, so its hooks are replaced by ones reading `current`; Loader just shows its children
const current = { template: {}, config: {}, media: {}, fonts: [] };
vi.mock('@dsplay/react-template-utils', () => ({
  Loader: ({ children, fonts }) => {
    current.fonts = fonts;
    return children;
  },
  useConfig: () => current.config,
  useMedia: () => current.media,
  useTemplate: () => current.template,
  useTemplateVal: (key, fallback) => (current.template[key] ? current.template[key] : fallback),
  useTemplateBoolVal: (key, fallback) => (key in current.template ? String(current.template[key]) === 'true' : fallback),
}));

const { default: App } = await import('.');

const photo = (n) => ({ id: `p${n}`, type: 'image', urls: { md: `https://example.com/${n}.jpg` } });
const post = (n, extra = {}) => ({
  id: `post-${n}`, text: `Post number ${n} #tag`, created: '2024-01-12T13:36:11.000Z', media: [photo(n)], link: `https://example.com/p/${n}`, likes: 1234, comments: 7, ...extra,
});

function mount({
  posts, user, template = {}, locale = 'en_US',
}) {
  current.config = { locale };
  current.template = template;
  current.media = {
    duration: 60000,
    postCount: posts.length,
    result: { data: { user, posts } },
  };
  return render(<App />);
}

const user = { name: 'The Daily Grind Cafe', username: 'dailygrind', pic: '' };

afterEach(cleanup);

describe.each(['neo', 'impact'])('instagram screen, style %s', (style) => {
  const withStyle = (template = {}) => ({ style, ...template });
  const userChip = style === 'neo' ? '.user-chip' : '.user-block';

  it('shows the first post: user, text, metrics and the network name', () => {
    const { container } = mount({ posts: [post(1), post(2)], user, template: withStyle() });
    expect(container.querySelector('.app').className).toContain(`style-${style}`);
    expect(container.textContent).toContain('The Daily Grind Cafe');
    expect(container.textContent).toContain('@dailygrind');
    expect(container.textContent).toContain('Post number 1');
    expect(container.textContent).toContain('1.2K');
    expect(container.textContent).not.toContain('Post number 2');
    expect(container.querySelectorAll('.media-well img')).toHaveLength(1);
    expect(container.querySelector('.qr-tile svg')).not.toBeNull();
  });

  it('says there are no posts, in the screen language', () => {
    const { container } = mount({
      posts: [], user, locale: 'pt_BR', template: withStyle(),
    });
    expect(container.textContent).toContain('Sem publicações no momento');
  });

  it('a post without media has no well and the text goes to the text area', () => {
    const { container } = mount({ posts: [post(1, { media: [] })], user, template: withStyle() });
    expect(container.querySelector('.media-well')).toBeNull();
    expect(container.textContent).toContain('Post number 1');
  });

  it('hides what the show_* variables turn off', () => {
    const { container } = mount({
      posts: [post(1)], user, template: withStyle({ show_qr_code: 'false', show_metrics: 'false', show_user: 'false', show_date: 'false' }),
    });
    expect(container.querySelector('.qr-tile')).toBeNull();
    expect(container.querySelector('.chips')).toBeNull();
    expect(container.querySelector('.header')).toBeNull();
    expect(container.querySelector('.date')).toBeNull();
  });

  it('display_mode image_only fills the screen with the photo and skips the posts without media', () => {
    const { container } = mount({
      posts: [post(1, { media: [] }), post(2)], user, template: withStyle({ display_mode: 'image_only' }),
    });
    expect(container.querySelector('.image-only-post')).not.toBeNull();
    expect(container.querySelector('.card')).toBeNull();
    expect(container.querySelector('.photo-fill img').getAttribute('src')).toContain('2.jpg');
    expect(container.textContent).not.toContain('Post number');
    expect(container.querySelector(userChip).textContent).toContain('The Daily Grind Cafe');
  });

  it('image_only with no post that has media is the "no posts" screen', () => {
    const { container } = mount({
      posts: [post(1, { media: [] })], user, template: withStyle({ display_mode: 'image_only' }),
    });
    expect(container.querySelector('.image-only-post')).toBeNull();
    expect(container.textContent).toContain('No posts at the moment');
  });

  it('the legacy keys of instagram-basic are not read', () => {
    const { container } = mount({
      posts: [post(1)], user, template: withStyle({ show_info: 'false', show_user_info: 'false', primary_color: '#ff0000' }),
    });
    expect(container.querySelector('.qr-tile')).not.toBeNull();
    expect(container.querySelector('.header')).not.toBeNull();
  });

  it('profile_picture and user_screen_name are not variables: the account of the media always wins', () => {
    const { container } = mount({
      posts: [post(1)],
      user: { ...user, pic: 'https://example.com/account.jpg' },
      template: withStyle({ user_screen_name: 'Frank Castle', profile_picture: 'https://example.com/me.jpg' }),
    });
    expect(container.querySelector('.header .name').textContent).toBe('The Daily Grind Cafe');
    expect(container.querySelector('.header .avatar img').getAttribute('src')).toBe('https://example.com/account.jpg');
    expect(container.textContent).not.toContain('Frank Castle');
  });

  it('an empty link draws no QR, even with show_qr_code on', () => {
    const { container } = mount({ posts: [post(1, { link: '' })], user, template: withStyle() });
    expect(container.querySelector('.qr-tile')).toBeNull();
  });

  it('there is no default logo: nothing is drawn without the operator\'s logo, and show_logo is not read', () => {
    const none = mount({ posts: [post(1)], user, template: withStyle({ show_logo: 'true' }) });
    expect(none.container.querySelector('.logo-tile')).toBeNull();
    expect(none.container.querySelector('img[src*="dsplay-logo"]')).toBeNull();
    cleanup();
    const given = mount({ posts: [post(1)], user, template: withStyle({ logo: 'https://example.com/logo.png' }) });
    expect(given.container.querySelector('.logo-tile')).not.toBeNull();
  });

  it('the variables of the other style are read and ignored, without error', () => {
    const other = style === 'neo'
      ? { color_primary: '#D50000' }
      : {
        theme: 'dark', background_color: '#777777', relief_strength: 'strong', show_text_panel: 'false',
      };
    const { container } = mount({ posts: [post(1)], user, template: withStyle(other) });
    expect(container.textContent).toContain('Post number 1');
  });
});

describe('style neo', () => {
  it('is the default when style is empty or unknown', () => {
    expect(mount({ posts: [post(1)], user }).container.querySelector('.app').className).toContain('style-neo');
    cleanup();
    expect(mount({ posts: [post(1)], user, template: { style: 'banana' } }).container.querySelector('.app').className).toContain('style-neo');
  });

  it('draws the card (relief) and nothing of the impact skin', () => {
    const { container } = mount({ posts: [post(1)], user, template: { style: 'neo' } });
    expect(container.querySelector('.card')).not.toBeNull();
    expect(container.querySelector('.style-impact')).toBeNull();
    const html = container.innerHTML;
    expect(html).not.toMatch(/border: 0\.6rem solid/);
  });

  it('the theme paints the base; background_color overrides it', () => {
    expect(mount({ posts: [post(1)], user, template: { theme: 'dark' } }).container.querySelector('.app').style.backgroundColor).toBe('rgb(35, 39, 46)');
    cleanup();
    expect(mount({ posts: [post(1)], user, template: { background_color: '#777777' } }).container.querySelector('.app').style.backgroundColor).toBe('rgb(119, 119, 119)');
  });
});

describe('style impact', () => {
  it('the plate is color_primary; an empty or invalid color falls back to the Instagram orange', () => {
    const red = mount({ posts: [post(1)], user, template: { style: 'impact', color_primary: '#D50000' } });
    expect(red.container.querySelector('.app').style.backgroundColor).toBe('rgb(213, 0, 0)');
    cleanup();
    const bad = mount({ posts: [post(1)], user, template: { style: 'impact', color_primary: 'banana' } });
    expect(bad.container.querySelector('.app').style.backgroundColor).toBe('rgb(255, 149, 0)');
    cleanup();
    const empty = mount({ posts: [post(1)], user, template: { style: 'impact' } });
    expect(empty.container.querySelector('.app').style.backgroundColor).toBe('rgb(255, 149, 0)');
  });

  it('draws no relief: no card and no blurred shadow in any inline style', () => {
    const { container } = mount({ posts: [post(1)], user, template: { style: 'impact' } });
    expect(container.querySelector('.card')).toBeNull();
    expect(container.querySelector('.style-neo')).toBeNull();
    const shadows = Array.from(container.querySelectorAll('[style]')).map((el) => el.getAttribute('style')).filter((s) => /box-shadow/.test(s));
    shadows.forEach((s) => expect(s).not.toMatch(/box-shadow:[^;]*\d+(\.\d+)?rem \d+(\.\d+)?rem [1-9]/));
  });
});

describe('fonts by style', () => {
  it('the Loader waits only for the faces of the active style', () => {
    mount({ posts: [post(1)], user, template: { style: 'neo' } });
    expect(current.fonts.map((f) => `${f.family} ${f.weight}`)).toEqual(['Roboto 400', 'Roboto 700']);
    cleanup();
    mount({ posts: [post(1)], user, template: { style: 'impact' } });
    expect(current.fonts.map((f) => `${f.family} ${f.weight}`)).toEqual(['Oswald 700', 'Roboto 700']);
  });
});
