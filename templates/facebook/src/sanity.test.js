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

// Chrome 45 / Android 6 WebView: what must not reach the shipped CSS. The two skins differ only in box-shadow: neo (tokens-neomorfismo.md)
// allows soft shadows (inline, <= 10 per screen); impact (tokens-impact.md) only hard ones (blur 0, checked below, under .style-impact).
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
  ['text-stroke', /text-stroke/],
  ['text-shadow', /text-shadow\s*:/],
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

// Hard shadow only: every layer of a box-shadow is "x y 0 color" (no blur, no spread)
function softShadows(css) {
  const bad = [];
  Array.from(css.matchAll(/box-shadow\s*:\s*([^;}\n]+)/g)).forEach(([, value]) => {
    const v = value.replace(/!important/, '').trim();
    if (v === 'none') {
      return;
    }
    v.split(/,(?![^(]*\))/).forEach((layer) => {
      const lengths = layer.trim().split(/\s+/).filter((t) => /^-?[\d.]+(rem|px|em)?$/.test(t));
      // the minifier drops a zero blur: "1.2rem 1.2rem 0 #141414" ships as "1.2rem 1.2rem #141414" (both are blur 0)
      if (lengths.length < 2 || lengths.length > 3 || (lengths.length === 3 && parseFloat(lengths[2]) !== 0)) {
        bad.push(layer.trim());
      }
    });
  });
  return bad;
}

// [selector, body] of the plain rules of a compiled stylesheet (no nested at-rules needed here: the skins have none with box-shadow)
function rulesOf(css) {
  return Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g)).map(([, selector, body]) => [selector.trim(), body]);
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

  it('the skins are isolated: no skin imports its own sass, none of the sass of a skin has a soft shadow in impact', () => {
    const skins = resolve(import.meta.dirname, 'skins');
    ['neo', 'impact'].forEach((skin) => {
      const entry = readFileSync(resolve(skins, skin, 'style.sass'), 'utf8');
      // every rule of the skin is nested under its root class
      expect(entry).toMatch(new RegExp(`^\\.style-${skin}$`, 'm'));
      expect(entry.split('\n').filter((l) => /^\./.test(l))).toEqual([`.style-${skin}`]);
    });
    const impact = sassFiles(resolve(skins, 'impact')).map((f) => readFileSync(f, 'utf8')).join('\n');
    expect(impact).toMatch(/box-shadow/);
    expect(softShadows(impact)).toEqual([]);
    // the neo skin draws its relief by JS (inline): no authored box-shadow with a blur is needed, and none of impact's hard ones leak in
    const neo = sassFiles(resolve(skins, 'neo')).map((f) => readFileSync(f, 'utf8')).join('\n');
    expect(neo).not.toMatch(/box-shadow\s*:\s*[^;\n]*\s0\s+#/);
  });

  it('the embedded fonts are the three faces of the two styles (Roboto 400 and 700, Oswald 700), woff2 + woff', () => {
    const fonts = readFileSync(resolve(import.meta.dirname, 'fonts.sass'), 'utf8');
    expect((fonts.match(/^@font-face/gm) || []).length).toBe(3);
    ['oswald-latin-700-normal', 'roboto-v20-latin-700', 'roboto-v20-latin-regular'].forEach((f) => {
      ['woff2', 'woff'].forEach((ext) => {
        expect(existsSync(resolve(import.meta.dirname, 'assets', 'font', `${f}.${ext}`))).toBe(true);
      });
    });
  });

  it('only animates opacity (the keyframes of the effects partial)', () => {
    const effects = readFileSync(resolve(import.meta.dirname, 'styles', '_effects.sass'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
    expect(effects).not.toMatch(/transform|left:|top:|width:|height:|margin|padding|font-size|box-shadow|border/);
  });

  const buildDir = resolve(import.meta.dirname, '..', 'build', 'assets');
  const cssFiles = existsSync(buildDir) ? readdirSync(buildDir).filter((f) => f.endsWith('.css')) : [];

  it.skipIf(cssFiles.length === 0)('the final CSS (build) uses none of the banned features', () => {
    const css = cssFiles.map((f) => readFileSync(resolve(buildDir, f), 'utf8')).join('\n');
    const offenders = BANNED_CSS.filter(([, re]) => re.test(css)).map(([name]) => name);
    expect(offenders).toEqual([]);
    // box-shadow: only hard in the impact scope, never outside a skin scope, and no hard-only (blur 0) shadow in the neo scope
    const rules = rulesOf(css).filter(([, body]) => /box-shadow/.test(body));
    rules.forEach(([selector, body]) => {
      expect(selector).toMatch(/\.style-(neo|impact)/);
      if (/\.style-impact/.test(selector)) {
        expect(softShadows(body)).toEqual([]);
      }
    });
    // an aspect-ratio query must keep the slash: "6" alone is not valid on Chrome 45
    expect(css).not.toMatch(/aspect-ratio\s*:\s*\d+\s*\)/);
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
});
