// The sizes in AGENTS.md ("Validation sizes") and the ones the size matrix opens must be the same set.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './workspaces.mjs';
import { REFERENCE_SIZES } from './reference-sizes.mjs';

test('AGENTS.md lists exactly the reference sizes the size matrix opens', () => {
  const agents = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
  const section = agents.slice(agents.indexOf('## Validation sizes'), agents.indexOf('## Test data'));
  const documented = [...section.matchAll(/^\| ([^|]+?) \| (.+) \|$/gm)]
    .filter(([, group]) => group !== 'Group' && !group.startsWith('---'))
    .map(([, group, sizes]) => [group, [...sizes.matchAll(/(\d+)x(\d+)/g)].map(([, w, h]) => [Number(w), Number(h)])]);
  assert.deepEqual(Object.fromEntries(documented), REFERENCE_SIZES);
});
