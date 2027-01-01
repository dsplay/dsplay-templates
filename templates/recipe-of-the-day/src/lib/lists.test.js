import { describe, it, expect } from 'vitest';
import listOf from './lists';
import { box } from './layout';

const ITEMS = ['• 2 xícaras de grão-de-bico cozido', '• 1 abobrinha em cubos', '• 1 pimentão vermelho', '• 1 cebola roxa', '• 2 colheres de azeite', '• Suco de meio limão'];

describe('lists', () => {
  it('keeps every line inside its panel, one under the other', () => {
    const list = listOf(box(0, 0, 500, 600), 'Ingredients', ITEMS, 40, 1080);
    expect(list.columns).toBe(1);
    list.lines.forEach((line, i) => {
      expect(line.area.y + line.area.h).toBeLessThanOrEqual(600.5);
      if (i) expect(line.area.y).toBeGreaterThan(list.lines[i - 1].area.y);
    });
  });

  it('sets a long list in two columns on a wide panel', () => {
    expect(listOf(box(0, 0, 900, 300), 'Ingredients', ITEMS, 40, 1080).columns).toBe(2);
  });
});
