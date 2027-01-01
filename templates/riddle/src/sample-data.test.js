import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readRiddles } from './lib/model';

// The CMS draws its previews from the `dsplay_media` literal alone, without running the file.
describe('the packaged sample data', () => {
  it('has its content written out in the literal', () => {
    const source = readFileSync(resolve(process.cwd(), 'public/dsplay-data.js'), 'utf8');
    const literal = source.slice(source.indexOf('var dsplay_media ='), source.indexOf('var dsplay_template'));
    const media = new Function(`${literal}; return dsplay_media;`)();
    expect(readRiddles(media.result).length).toBeGreaterThan(0);
  });
});
