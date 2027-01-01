/** The amount with a tip of so many percent, in whole cents. */
export function withTip(cents: number, percent: number): number {
  if (!Number.isInteger(cents) || cents < 0) throw new RangeError("cents must be a whole number from 0 on");
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) throw new RangeError("percent must be a whole number from 0 to 100");
  return cents + Math.round((cents * percent) / 100);
}
