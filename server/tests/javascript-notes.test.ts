import vm from "node:vm";
import { getNotes } from "../src/data/content";

// Regression coverage for the runnable teaching helper, not a separate implementation.
describe("JavaScript deep-equality lesson", () => {
  function compare(left: unknown, right: unknown): boolean {
    const example = getNotes("js-deep-clone-equal")!.examples.find(item => item.code.includes("function deepEqual("))!;
    const context = vm.createContext({ console: { log() {} } });
    vm.runInContext(example.code, context, { timeout: 1000 });
    // Build both values in the lesson's realm, like its own examples.
    return vm.runInContext(`deepEqual(${JSON.stringify(left)}, ${JSON.stringify(right)})`, context, { timeout: 1000 });
  }

  it("distinguishes arrays from objects with matching keys", () => {
    expect(compare([], {})).toBe(false);
    expect(compare([1], { "0": 1 })).toBe(false);
    expect(compare({}, [])).toBe(false);
  });

  it("compares nested JSON-like data and actual property membership", () => {
    expect(compare({ x: [1, { y: null }] }, { x: [1, { y: null }] })).toBe(true);
    expect(compare({ x: [1] }, { x: [2] })).toBe(false);
    expect(compare({ a: 1 }, { b: 1 })).toBe(false);
    expect(compare(null, {})).toBe(false);
    expect(compare([], [])).toBe(true);
    expect(compare({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true);
  });
});
