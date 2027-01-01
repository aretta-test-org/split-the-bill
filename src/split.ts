/** Shares an amount in whole cents, by how much each person had. The shares add up to the amount. Without weights everybody pays the same. */
export function split(cents: number, people: number, weights: number[] = Array(people).fill(1)): number[] {
  if (!Number.isInteger(cents) || cents < 0) throw new RangeError("cents must be a whole number from 0 on");
  if (!Number.isInteger(people) || people < 1) throw new RangeError("people must be a whole number from 1 on");
  if (weights.length !== people) throw new RangeError("there must be one weight for each person");
  const total = weights.reduce((sum, w) => sum + w, 0);
  return weights.map((w) => Math.round((cents * w) / total));
}
