import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { pickDay, readDays } from './lib/model';

// The CMS draws its previews from the `dsplay_media` literal alone, without running the file.
describe('the packaged sample data', () => {
  it('has a quote written out in the literal', () => {
    const source = readFileSync(resolve(process.cwd(), 'public/dsplay-data.js'), 'utf8');
    const literal = source.slice(source.indexOf('var dsplay_media ='), source.indexOf('var dsplay_template'));
    const media = new Function(`${literal}; return dsplay_media;`)();
    expect(pickDay(readDays(media.result), '2030-06-15')?.text).toBeTruthy();
  });
});
