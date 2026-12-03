import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';

const current = { template: {} };
vi.mock('@dsplay/react-template-utils', () => {
  const val = (key, fallback) => (current.template[key] ? current.template[key] : fallback);
  return {
    useTemplate: () => current.template,
    useTemplateVal: val,
    useTemplateBoolVal: (key, fallback) => (key in current.template ? String(current.template[key]) === 'true' : fallback),
  };
});

const { default: useSettings } = await import('./use-settings');

const read = (template) => {
  current.template = template;
  return renderHook(() => useSettings()).result.current;
};

describe('variables', () => {
  it('defaults: style neo, light theme, everything shown, no logo, contain', () => {
    const s = read({});
    expect(s).toMatchObject({
      style: 'neo', showUser: true, showQrCode: true, showDate: true, showMetrics: true, showNetworkIcon: true, hasLogo: false, mediaFit: 'contain', animationEnabled: true,
    });
    expect(s.theme.base).toBe('#E4E9F0');
    expect(s.theme.primary).toBe('#1F5FA3');
    expect(s.plate).toBe('');
    expect(s.logoBackground).toBe('#FFFFFF');
  });

  it('style: impact is the only other value, anything else is neo', () => {
    expect(read({ style: 'impact' }).style).toBe('impact');
    expect(read({ style: 'brutalist' }).style).toBe('neo');
  });

  it('there is no default logo: the tile exists only with an upload or a link', () => {
    expect(read({ logo: 'https://x.test/a.png' }).hasLogo).toBe(true);
    expect(read({ logo_url: 'https://x.test/a.png' }).hasLogo).toBe(true);
    expect(read({ logo_url: 'javascript:alert(1)' }).hasLogo).toBe(false);
    expect(read({ show_logo: 'true' })).not.toHaveProperty('showLogo');
  });

  it('neo: dark theme and a custom base', () => {
    expect(read({ theme: 'dark' }).theme.primary).toBe('#6DB3F2');
    expect(read({ background_color: '#000000' }).theme.base).toBe('#000000');
  });

  it('neo: an accent that does not read on the base is replaced by the text color for glyphs and links', () => {
    const t = read({ color_primary: '#EEEE00' }).theme;
    expect(t.accentText).toBe(t.text);
  });

  it('impact: yellow plate by default; a valid color_primary wins, an invalid one falls back', () => {
    expect(read({ style: 'impact' }).plate).toBe('#FFD600');
    expect(read({ style: 'impact', color_primary: '#D50000' }).plate).toBe('#D50000');
    expect(read({ style: 'impact', color_primary: 'banana' }).plate).toBe('#FFD600');
    expect(read({ style: 'impact' }).theme).toBeNull();
  });

  it('impact: theme, background_color and relief_strength are read and ignored (same result, no error)', () => {
    const plain = read({ style: 'impact' });
    const neoOnly = read({
      style: 'impact', theme: 'dark', background_color: '#000000', relief_strength: 'strong', show_text_panel: 'false',
    });
    expect(neoOnly).toEqual(plain);
  });

  it('color_primary filled is the accent of neo and the plate of impact', () => {
    expect(read({ color_primary: '#D50000' }).theme.primary).toBe('#D50000');
    expect(read({ style: 'impact', color_primary: '#FFFFFF' }).plate).toBe('#FFFFFF');
  });

  it('legacy keys of twitter-basic are not read', () => {
    ['neo', 'impact'].forEach((style) => {
      const plain = read({ style });
      const old = read({
        style, primary_color: '#ff0000', secondary_color: '#00ff00', bg_horizontal: 'x.png', overlay: 'y.png', sponsor_logo: 'old.png',
      });
      expect(old).toEqual(plain);
    });
  });

  it('media_fit cover', () => {
    expect(read({ media_fit: 'cover' }).mediaFit).toBe('cover');
  });
});
