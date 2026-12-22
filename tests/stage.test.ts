// The card on its stage: the swipe hint never lies over the words of a card, and in a wide window what belongs to the
// card stands over it and not at the edge of the window.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { placeCard, HINT } from '../app/src/ui/stage';

describe('the swipe hint', () => {
  it('is shown only when the card ends above it', () => {
    for (let stage = 280; stage <= 900; stage += 7) {
      for (let card = 120; card <= stage; card += 5) {
        const { offset, hint } = placeCard(stage, card);
        if (hint) expect(offset + card, `stage ${stage}, card ${card}`).toBeLessThanOrEqual(stage - HINT);
      }
    }
  });
  it('is hidden under a chat that fills the stage of a small phone, and shown under a short text', () => {
    expect(placeCard(455, 455).hint).toBe(false);
    expect(placeCard(571, 571).hint).toBe(false);
    expect(placeCard(455, 290)).toEqual({ offset: 74.5, hint: true });
  });
});

describe('a wide window', () => {
  const css = readFileSync(join(__dirname, '../app/src/styles/app.css'), 'utf8');
  const wide = css.slice(css.indexOf('@media (min-width: 720px)'));
  const rule = (selector: string) => {
    const at = wide.split('\n').find((l) => l.trim().split('{')[0].split(',').map((s) => s.trim()).includes(selector));
    return at?.slice(at.indexOf('{'));
  };
  it('keeps the line about the player over the card', () => {
    expect(rule('.stage')).toBeDefined();
    expect(rule('.play-body > .context')).toBe(rule('.stage'));
  });
  it('keeps the button under the sheet as wide as the sheet', () => {
    expect(rule('.bottom-bar')).toContain(rule('.sheet')?.match(/max-width: (\d+px)/)?.[1] ?? 'no width');
  });
});
