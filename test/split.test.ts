import { expect, test } from "bun:test";
import { shares, split, withTip } from "../src";

test("the shares add up", () => expect(split(900, 3)).toEqual([300, 300, 300]));
test("somebody had twice as much", () => expect(split(1000, 3, [1, 1, 2])).toEqual([250, 250, 500]));
test("a tip is added", () => expect(withTip(1000, 15)).toBe(1150));
test("a bill with a tip is shared", () => expect(shares(1000, 10, 4)).toEqual([275, 275, 275, 275]));
