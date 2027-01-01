import { split } from "./split";
import { withTip } from "./tip";

/** What each person pays for a bill with a tip. */
export const shares = (cents: number, percent: number, people: number): number[] => split(withTip(cents, percent), people);
export { split, withTip };
