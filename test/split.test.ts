import { expect, test } from "bun:test";
import { shares, split, withTip } from "../src";

test("the shares add up", () => expect(split(900, 3)).toEqual([300, 300, 300]));
test("a tip is added", () => expect(withTip(1000, 15)).toBe(1150));
test("a bill with a tip is shared", () => expect(shares(1000, 10, 4)).toEqual([275, 275, 275, 275]));
