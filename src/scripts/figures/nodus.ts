/** Nodus: three debts show up, everyone signs, the debts go and two coins move. */
import { move, offset, playFigure, REST } from "./player";

const DEBT = [2.4, 3.4, 4.4] as const;
const SIGN = 5.8;
const SETTLE = 7.6;
const FAINT = 0.55;

playFigure("fig-nodus", 13, (scene) => {
  scene.track(".debt", (index) => {
    const at = DEBT[index] ?? 0;
    return [
      [REST, { opacity: FAINT }],
      [REST + 0.4, { opacity: 0 }],
      [at, { opacity: 0 }],
      [at + 0.35, { opacity: 1 }],
      [SETTLE, { opacity: 1 }],
      [SETTLE + 0.5, { opacity: FAINT }],
    ];
  });
  scene.during(".owed", (index) => [DEBT[index] ?? 0, DEBT[index + 1] ?? SIGN]);
  scene.during(".sign", () => [SIGN, SETTLE]);
  scene.enter(".signature", (index) => SIGN + 0.3 + index * 0.35, { transform: "scale(0.4)" });
  scene.enter(".settled", SETTLE);
  scene.enter(".payment path", SETTLE + 0.7);
  scene.track(".coin", (_, coin) => {
    const start = move(...offset(coin.dataset.back));
    return [
      [REST, { opacity: 1, transform: "none" }],
      [REST + 0.4, { opacity: 0, transform: "none" }],
      [SETTLE + 0.6, { opacity: 0, transform: start }],
      [SETTLE + 0.9, { opacity: 1, transform: start }],
      [SETTLE + 2.4, { opacity: 1, transform: "none" }],
    ];
  });
});
