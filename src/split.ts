/** Shares an amount in whole cents. The shares add up to the amount, and no two differ by more than one cent. */
export function split(cents: number, people: number): number[] {
  if (!Number.isInteger(cents) || cents < 0) throw new RangeError("cents must be a whole number from 0 on");
  if (!Number.isInteger(people) || people < 1) throw new RangeError("people must be a whole number from 1 on");
  const each = Math.floor(cents / people), left = cents % people;
  return Array.from({ length: people }, (_, i) => each + (i < left ? 1 : 0));
}
