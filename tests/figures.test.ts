import { describe, expect, it } from "vitest";
import { faces, projection } from "../src/components/figures/iso";
import { DEBTS, netPositions, settle } from "../src/components/figures/nodus-circle";

describe("Nodus figure data", () => {
  it("matches the example of the project page: 270 cancelled by moving 20", () => {
    expect(DEBTS.reduce((sum, debt) => sum + debt, 0)).toBe(270);
    expect(netPositions(DEBTS)).toEqual([-10, 20, -10]);
    expect(settle(DEBTS).reduce((sum, { amount }) => sum + amount, 0)).toBe(20);
  });

  it("settles every position exactly, with payers only paying", () => {
    const net = netPositions(DEBTS);
    const received = net.map(() => 0);
    for (const { from, to, amount } of settle(DEBTS)) {
      expect(amount).toBeGreaterThan(0);
      expect(net[from]).toBeLessThan(0);
      expect(net[to]).toBeGreaterThan(0);
      received[from] = (received[from] ?? 0) - amount;
      received[to] = (received[to] ?? 0) + amount;
    }
    expect(received).toEqual(net);
  });
});

describe("isometric projection", () => {
  const at = projection(100, 50, 10);

  it("puts x to the right, y to the left and z up", () => {
    expect(at(0, 0)).toEqual([100, 50]);
    expect(at(1, 0)[0]).toBeGreaterThan(100);
    expect(at(0, 1)[0]).toBeLessThan(100);
    expect(at(0, 0, 5)).toEqual([100, 45]);
  });

  it("closes the three visible faces of a box", () => {
    for (const path of Object.values(faces(at, { x: 0, y: 0, w: 1, d: 1, h: 4 }))) {
      expect(path).toMatch(/^M[^Z]+Z$/);
    }
  });
});
