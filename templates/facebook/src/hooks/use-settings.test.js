import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';

// the lib reads window.dsplay_template once at import time, so the hooks are replaced by ones reading `current`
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

describe('useSettings', () => {
  it('neo by default, the accent of the style when color_primary is empty', () => {
    const s = read({});
    expect(s.style).toBe('neo');
    expect(s.theme.primary).toBe('#1F5FA3');
    expect(read({ theme: 'dark' }).theme.primary).toBe('#6DB3F2');
  });
  it('impact: the plate is color_primary, yellow when empty; the neo-only variables are ignored', () => {
    expect(read({ style: 'impact' }).plate).toBe('#FFD600');
    const s = read({ style: 'impact', color_primary: 'D50000', theme: 'dark', background_color: '#777777', relief_strength: 'strong', show_text_panel: 'false' });
    expect(s.plate).toBe('#D50000');
    expect(s).not.toHaveProperty('theme');
    expect(s).not.toHaveProperty('showTextPanel');
  });
  it('a filled color_primary holds in both styles (the CMS stores it without #)', () => {
    expect(read({ color_primary: 'D50000' }).theme.primary).toBe('#D50000');
    expect(read({ style: 'impact', color_primary: '#FFFFFF' }).plate).toBe('#FFFFFF');
  });
  it('an unknown style falls back to neo', () => {
    expect(read({ style: 'brutal' }).style).toBe('neo');
  });
  it('has no show_logo and no default logo', () => {
    const s = read({});
    expect(s).not.toHaveProperty('showLogo');
    expect(s.companyLogo).toBe('');
  });
});
