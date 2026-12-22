/** The height the swipe hint takes at the foot of the stage, with the space around it, in px. */
export const HINT = 34;

/** Where a card stands on the stage, and whether the swipe hint has room under it. A short card stands in the middle.
 * The hint lies over the foot of the stage, so it is shown only when the card ends above it. */
export function placeCard(stage: number, card: number): { offset: number; hint: boolean } {
  const offset = Math.max(0, (stage - card) / 2 - 8);
  return { offset, hint: stage - offset - card >= HINT };
}
