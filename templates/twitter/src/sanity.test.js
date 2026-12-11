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

// Chrome 45 / Android 6 WebView: what must not reach the shipped CSS. Two skins in one template (style = neo | impact):
// neo may use soft box-shadow (inline, <= 10 per screen), impact only hard ones (blur 0, <= 4 per screen); everything else on the restrictions list stays for both.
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

// Hard shadow only: every box-shadow is "x y 0 color" (no blur, no spread, never inset)
function softShadows(css) {
  const bad = [];
  Array.from(css.matchAll(/box-?shadow\s*:\s*([^;}\n]+)/gi)).forEach(([, value]) => {
    const v = value.replace(/!important/, '').trim();
    if (v === 'none') {
      return;
    }
    v.split(/,(?![^(]*\))/).forEach((layer) => {
      const lengths = layer.trim().split(/\s+/).filter((token) => /^-?[\d.]+(rem|px|em)?$/.test(token));
      // the minifier drops a zero blur: "1.2rem 1.2rem 0 #141414" ships as "1.2rem 1.2rem #141414" (both are blur 0)
      if (/inset/.test(layer) || lengths.length < 2 || lengths.length > 3 || (lengths.length === 3 && parseFloat(lengths[2]) !== 0)) {
        bad.push(layer.trim());
      }
    });
  });
  return bad;
}

function filesOf(dir, pattern) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      return filesOf(path, pattern);
    }
    return pattern.test(entry.name) ? [path] : [];
  });
}
const sassFiles = (dir) => filesOf(dir, /\.sass$/);
const src = resolve(import.meta.dirname);
const skinDir = (skin) => resolve(src, 'components', skin);
const concat = (files) => files.map((f) => readFileSync(f, 'utf8')).join('\n');
const stripComments = (text) => text.replace(/^\s*\/\/.*$/gm, '');

describe('CSS restrictions for old WebViews', () => {
  it('the authored sass uses none of the banned features', () => {
    const offenders = [];
    sassFiles(src).forEach((file) => {
      const text = stripComments(readFileSync(file, 'utf8'));
      BANNED_CSS.forEach(([name, re]) => {
        if (re.test(text)) {
          offenders.push(`${file}: ${name}`);
        }
      });
    });
    expect(offenders).toEqual([]);
  });

  it('impact: every box-shadow of its sass is hard (blur 0); neo: its relief comes from JS, no shadow in the sass', () => {
    expect(softShadows(concat(sassFiles(skinDir('impact'))))).toEqual([]);
    expect(stripComments(concat(sassFiles(skinDir('neo'))))).not.toMatch(/box-?shadow/);
  });

  it('the shared sass (outside the skins) has no box-shadow at all', () => {
    const shared = sassFiles(src).filter((f) => !f.startsWith(skinDir('neo')) && !f.startsWith(skinDir('impact')));
    expect(stripComments(concat(shared))).not.toMatch(/box-?shadow/);
  });

  ['neo', 'impact'].forEach((skin) => {
    it(`${skin}: every rule of its sass is under the root class .style-${skin} (nothing leaks into the other style)`, () => {
      sassFiles(skinDir(skin)).forEach((file) => {
        const top = readFileSync(file, 'utf8').split('\n')
          .filter((line) => /^\S/.test(line) && !/^(@import|\/\/)/.test(line));
        expect(top, file).toEqual([`.style-${skin}`]);
      });
    });
  });

  it('each skin imports only its own look (neo no impact palette, impact no relief)', () => {
    filesOf(skinDir('neo'), /\.jsx?$/).forEach((file) => {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/util\/impact|palette/);
    });
    filesOf(skinDir('impact'), /\.jsx?$/).forEach((file) => {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/util\/neo|reliefShadow/);
    });
  });

  it('the inline shadows of the impact blocks are hard (blur 0)', () => {
    const block = readFileSync(resolve(skinDir('impact'), 'block', 'index.jsx'), 'utf8');
    expect(block).toMatch(/boxShadow: `\$\{d\}rem \$\{d\}rem 0 \$\{INK\}`/);
  });

  it('only animates opacity (the keyframes of the effects partial)', () => {
    const effects = stripComments(readFileSync(resolve(src, 'styles', '_effects.sass'), 'utf8'));
    expect(effects).not.toMatch(/transform|left:|top:|width:|height:|margin|padding|font-size|box-shadow|border/);
  });

  it('embeds Roboto 400 + 700 (neo) and Oswald 700 (impact), woff2 + woff, no synthetic bold', () => {
    const fonts = readFileSync(resolve(src, 'fonts.sass'), 'utf8');
    expect(fonts.match(/font-weight:\s*700/g)).toHaveLength(2);
    expect(fonts.match(/font-weight:\s*400/g)).toHaveLength(1);
    ['woff2', 'woff'].forEach((ext) => {
      expect(fonts).toMatch(new RegExp(`oswald-latin-700-normal\\.${ext}`));
      expect(fonts).toMatch(new RegExp(`roboto-v20-latin-700\\.${ext}`));
      expect(fonts).toMatch(new RegExp(`roboto-v20-latin-regular\\.${ext}`));
    });
  });

  it('only impact uses Oswald in its sass and the Loader waits for the faces of the active style', () => {
    expect(concat(sassFiles(skinDir('neo')))).not.toMatch(/Oswald/);
    const app = readFileSync(resolve(src, 'components', 'app', 'index.jsx'), 'utf8');
    expect(app).toMatch(/neo: \{\s*fonts: \[\{ family: 'Roboto', weight: 400 \}, \{ family: 'Roboto', weight: 700 \}\]/);
    expect(app).toMatch(/impact: \{\s*fonts: \[\{ family: 'Oswald', weight: 700 \}, \{ family: 'Roboto', weight: 700 \}\]/);
  });

  const buildDir = resolve(import.meta.dirname, '..', 'build', 'assets');
  const cssFiles = existsSync(buildDir) ? readdirSync(buildDir).filter((f) => f.endsWith('.css')) : [];

  it.skipIf(cssFiles.length === 0)('the final CSS (build) uses none of the banned features', () => {
    const css = cssFiles.map((f) => readFileSync(resolve(buildDir, f), 'utf8')).join('\n');
    const offenders = BANNED_CSS.filter(([, re]) => re.test(css)).map(([name]) => name);
    expect(offenders).toEqual([]);
    // every rule of a skin carries its root class: the hard-shadow rule of impact has no blur, and no rule outside a skin has a shadow
    const rules = Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g)).map(([, selector, body]) => ({ selector, body }));
    const impact = rules.filter((r) => /\.style-impact/.test(r.selector));
    const neo = rules.filter((r) => /\.style-neo/.test(r.selector));
    const plain = rules.filter((r) => !/\.style-(impact|neo)/.test(r.selector));
    expect(softShadows(impact.map((r) => r.body).join('\n'))).toEqual([]);
    expect(neo.map((r) => r.body).join('\n')).not.toMatch(/box-?shadow/);
    expect(plain.map((r) => r.body).join('\n')).not.toMatch(/box-?shadow/);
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
