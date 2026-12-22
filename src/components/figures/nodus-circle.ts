/**
 * Data for the Nodus figure: the example of the project page, three
 * businesses that owe each other in a circle. The net positions and the money
 * that moves are computed from the debts.
 */

/** `DEBTS[i]` is what business `i` owes business `i + 1`. */
export const DEBTS: readonly number[] = [100, 80, 90];

export interface Transfer {
  readonly from: number;
  readonly to: number;
  readonly amount: number;
}

/** What each business is owed minus what it owes. */
export function netPositions(debts: readonly number[]): number[] {
  return debts.map((debt, index) => (debts.at(index - 1) ?? 0) - debt);
}

/** Pairs those who pay with those who receive until every position is zero. */
export function settle(debts: readonly number[]): Transfer[] {
  const net = netPositions(debts);
  const transfers: Transfer[] = [];
  for (let from = 0; from < net.length; from++) {
    for (let to = 0; to < net.length && (net[from] ?? 0) < 0; to++) {
      const amount = Math.min(-(net[from] ?? 0), net[to] ?? 0);
      if (amount <= 0) continue;
      net[from] = (net[from] ?? 0) + amount;
      net[to] = (net[to] ?? 0) - amount;
      transfers.push({ from, to, amount });
    }
  }
  return transfers;
}
