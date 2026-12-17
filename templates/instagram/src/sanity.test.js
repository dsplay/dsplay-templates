import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'acorn';

const read = (file) => readFileSync(resolve(import.meta.dirname, '..', file), 'utf8');
const pkg = JSON.parse(read('package.json'));

describe('supply chain hardening', () => {
  it('pins every dependency to an exact version', () => {
    const ranges = Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })
      .filter(([, version]) => !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version));
    expect(ranges).toEqual([]);
  });
});

describe('legacy WebView invariants', () => {
  it('keeps the old-Android browserslist entries', () => {
    expect(pkg.browserslist).toContain('Chrome >= 45');
    expect(pkg.browserslist).toContain('Android >= 4.4');
  });

  it('keeps terser as the minifier', () => {
    expect(read('vite.config.js')).toMatch(/minify:\s*'terser'/);
  });

  it('does not depend directly on @dsplay/template-utils', () => {
    expect({ ...pkg.dependencies, ...pkg.devDependencies }).not.toHaveProperty('@dsplay/template-utils');
  });
});

describe('package identity', () => {
  it('has a kebab-case name with the dsplay- prefix', () => {
    expect(pkg.name).toMatch(/^dsplay-[a-z0-9-]+$/);
  });
});

// Chrome 45 / Android 6 WebView: what must not reach the shipped CSS (both styles). neo is neomorphic (tokens-neomorfismo.md): soft
// box-shadow is allowed there; impact is brutalist (tokens-impact.md): its only box-shadow is the hard one (blur 0, in ink).
// Everything else on the old restrictions list stays out of both.
const BANNED_CSS = [
  ['filter', /(^|[;{\s-])(?<!backdrop-)filter\s*:/],
  ['backdrop-filter', /backdrop-filter\s*:/],
  ['gap', /(^|[;{\s])(grid-|row-|column-)?gap\s*:/],
  ['inset property', /(^|[;{\s])inset\s*:/],
  ['grid', /display\s*:\s*(inline-)?grid|grid-template/],
  ['var(--', /var\(--/],
  ['clamp(', /clamp\(/],
  ['aspect-ratio property', /(^|[;{\s])aspect-ratio\s*:/],
  ['@layer', /@layer/],
  ['min()/max()', /(^|[^\w-])(min|max)\(/],
  ['text-shadow', /text-shadow\s*:/],
  ['text-stroke', /text-stroke/],
  ['clip-path', /clip-path/],
  ['mix-blend-mode', /mix-blend-mode/],
  ['color-mix(', /color-mix\(/],
];

function sassFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      return sassFiles(path);
    }
    return /\.sass$/.test(entry.name) ? [path] : [];
  });
}

// Box-shadow layers that are not hard: "x y 0 color" is hard (the minifier drops the zero blur: "1.2rem 1.2rem #141414")
function softShadows(css) {
  const bad = [];
  Array.from(css.matchAll(/box-shadow\s*:\s*([^;}\n]+)/g)).forEach(([, value]) => {
    const v = value.replace(/!important/, '').trim();
    if (v === 'none') {
      return;
    }
    v.split(/,(?![^(]*\))/).forEach((layer) => {
      const lengths = layer.trim().split(/\s+/).filter((token) => /^-?[\d.]+(rem|px|em)?$/.test(token));
      if (lengths.length < 2 || lengths.length > 3 || (lengths.length === 3 && parseFloat(lengths[2]) !== 0)) {
        bad.push(layer.trim());
      }
    });
  });
  return bad;
}

/** The style rules of a minified CSS, with the scope of each: 'neo' / 'impact' (every selector of the rule is under the root class) or 'shared'. */
function rulesOf(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  const walk = (text) => {
    let i = 0;
    while (i < text.length) {
      const open = text.indexOf('{', i);
      if (open < 0) {
        break;
      }
      let depth = 1;
      let j = open + 1;
      while (j < text.length && depth > 0) {
        depth += text[j] === '{' ? 1 : text[j] === '}' ? -1 : 0;
        j += 1;
      }
      const selector = text.slice(i, open).trim();
      const body = text.slice(open + 1, j - 1);
      if (/^@(media|supports|-webkit-keyframes|keyframes)/.test(selector)) {
        if (/^@(media|supports)/.test(selector)) {
          walk(body);
        }
      } else {
        const parts = selector.split(',').map((s) => s.trim());
        let scope = 'shared';
        if (parts.every((s) => s.includes('.style-neo'))) {
          scope = 'neo';
        } else if (parts.every((s) => s.includes('.style-impact'))) {
          scope = 'impact';
        } else if (parts.some((s) => s.includes('.style-neo') || s.includes('.style-impact'))) {
          scope = 'mixed';
        }
        rules.push({ selector, body, scope });
      }
      i = j;
    }
  };
  walk(clean);
  return rules;
}

describe('CSS restrictions for old WebViews', () => {
  it('the authored sass uses none of the banned features', () => {
    const offenders = [];
    sassFiles(resolve(import.meta.dirname)).forEach((file) => {
      const text = readFileSync(file, 'utf8');
      BANNED_CSS.forEach(([name, re]) => {
        if (re.test(text)) {
          offenders.push(`${file}: ${name}`);
        }
      });
    });
    expect(offenders).toEqual([]);
  });

  const buildDir = resolve(import.meta.dirname, '..', 'build', 'assets');
  const cssFiles = existsSync(buildDir) ? readdirSync(buildDir).filter((f) => f.endsWith('.css')) : [];
  const finalCss = () => cssFiles.map((f) => readFileSync(resolve(buildDir, f), 'utf8')).join('\n');

  it.skipIf(cssFiles.length === 0)('the final CSS (build) uses none of the banned features', () => {
    const css = finalCss();
    const offenders = BANNED_CSS.filter(([, re]) => re.test(css)).map(([name]) => name);
    expect(offenders).toEqual([]);
    // an aspect-ratio query must keep the slash: "6" alone is not valid on Chrome 45
    expect(css).not.toMatch(/aspect-ratio\s*:\s*\d+\s*\)/);
  });

  // the skins: every rule of a skin sits under its root class, so nothing of one style applies to the other
  it('every rule of neo.sass / impact.sass is under its own root class', () => {
    const offenders = [];
    sassFiles(resolve(import.meta.dirname)).filter((f) => /[\\/](neo|impact)\.sass$/.test(f)).forEach((file) => {
      const skin = /impact\.sass$/.test(file) ? 'impact' : 'neo';
      readFileSync(file, 'utf8').split('\n').forEach((line) => {
        const top = /^[^\s/@]/.test(line);
        if (top && line.trim() !== `.style-${skin}`) {
          offenders.push(`${file}: ${line}`);
        }
      });
    });
    expect(offenders).toEqual([]);
  });

  it.skipIf(cssFiles.length === 0)('final CSS: no rule mixes the styles; the shared rules have no shadow, color or radius of a skin', () => {
    const rules = rulesOf(finalCss());
    expect(rules.filter((r) => r.scope === 'mixed').map((r) => r.selector)).toEqual([]);
    expect(rules.filter((r) => r.scope === 'neo').length).toBeGreaterThan(10);
    expect(rules.filter((r) => r.scope === 'impact').length).toBeGreaterThan(10);
    const sharedSkin = rules.filter((r) => r.scope === 'shared' && !r.selector.startsWith('@font-face') && /box-shadow|border-radius|font-family\s*:\s*(Oswald|Roboto)/.test(r.body));
    expect(sharedSkin.map((r) => r.selector)).toEqual([]);
  });

  it.skipIf(cssFiles.length === 0)('final CSS, impact scope: only hard shadows (blur 0), no rounded corner, no Roboto 400', () => {
    const impact = rulesOf(finalCss()).filter((r) => r.scope === 'impact').map((r) => `${r.selector}{${r.body}}`).join('\n');
    expect(softShadows(impact)).toEqual([]);
    expect(impact).not.toMatch(/border-radius\s*:\s*[1-9]/);
    expect(impact).not.toMatch(/font-weight\s*:\s*400/);
  });

  it.skipIf(cssFiles.length === 0)('final CSS, neo scope: no hard (blur 0) shadow, no Oswald', () => {
    const neo = rulesOf(finalCss()).filter((r) => r.scope === 'neo').map((r) => `${r.selector}{${r.body}}`).join('\n');
    const shadows = Array.from(neo.matchAll(/box-shadow\s*:\s*([^;}\n]+)/g)).map((m) => m[1]);
    shadows.forEach((value) => {
      if (value.trim() !== 'none') {
        expect(softShadows(`box-shadow:${value}`)).not.toEqual([]);
      }
    });
    expect(neo).not.toMatch(/Oswald/);
  });

  it('the shadow constants: neo has only soft ones, impact only hard ones (blur 0)', () => {
    const impact = readFileSync(resolve(import.meta.dirname, 'util', 'layout-impact.js'), 'utf8');
    const impactShadows = Array.from(impact.matchAll(/'(-?[\d.]+rem -?[\d.]+rem [^']*)'/g)).map((m) => m[1]);
    expect(impactShadows.length).toBeGreaterThan(0);
    impactShadows.forEach((s) => expect(parseFloat(s.split(' ')[2])).toBe(0));
    const neo = readFileSync(resolve(import.meta.dirname, 'util', 'layout-neo.js'), 'utf8');
    expect(neo).not.toMatch(/SHADOW/);
  });

  const legacyFiles = existsSync(buildDir) ? readdirSync(buildDir).filter((f) => /-legacy.*\.js$/.test(f)) : [];

  // Chrome 44 (the default WebView of Android 6) reads ES5 only: every legacy chunk, polyfills included, must parse as ES5
  it.skipIf(legacyFiles.length === 0)('the legacy chunks (build) are plain ES5', () => {
    const failures = legacyFiles.flatMap((f) => {
      try {
        parse(readFileSync(resolve(buildDir, f), 'utf8'), { ecmaVersion: 5 });
        return [];
      } catch (error) {
        return [`${f}: ${error.message}`];
      }
    });
    expect(legacyFiles.some((f) => f.startsWith('polyfills-legacy'))).toBe(true);
    expect(failures).toEqual([]);
  });

  it('only animates opacity (the keyframes of the effects partial)', () => {
    const effects = readFileSync(resolve(import.meta.dirname, 'styles', '_effects.sass'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
    expect(effects).not.toMatch(/transform|left:|top:|width:|height:|margin|padding|font-size|box-shadow|border/);
  });

  it('embeds the three real faces (Roboto 400, Roboto 700, Oswald 700; woff2 + woff) and no other family', () => {
    const fonts = readFileSync(resolve(import.meta.dirname, 'fonts.sass'), 'utf8');
    expect(fonts.match(/@font-face/g)).toHaveLength(3);
    expect(fonts.match(/font-weight:\s*400/g)).toHaveLength(1);
    expect(fonts.match(/font-weight:\s*700/g)).toHaveLength(2);
    expect(fonts.match(/font-family:\s*'Oswald'/g)).toHaveLength(1);
    ['roboto-v20-latin-regular', 'roboto-v20-latin-700', 'oswald-latin-700-normal'].forEach((f) => {
      ['woff2', 'woff'].forEach((ext) => {
        expect(existsSync(resolve(import.meta.dirname, 'assets', 'font', `${f}.${ext}`))).toBe(true);
      });
    });
  });
});
