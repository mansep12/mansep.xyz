/**
 * Quipu: three workers report, one after the other. Each signal goes down its
 * string into the proof and comes out as a knot; the third one freezes the
 * payment.
 */
import { move, playFigure, REST, type Step } from "./player";

const FIRST = 2.4;
const EVERY = 2;
/** From the phone to the band, and from the band to the knot. */
const TRAVEL = 0.8;
const PROOF = 0.4;
const reportAt = (index: number) => FIRST + index * EVERY;
const knotAt = (index: number) => reportAt(index) + 0.3 + TRAVEL + PROOF;
const FROZEN = knotAt(2) + 0.6;

playFigure("fig-quipu", 12, (scene) => {
  scene.during(".report", (index) => [reportAt(index), reportAt(index) + 0.3 + TRAVEL + 0.35]);
  scene.track(".signal", (index, signal) => {
    const string = signal.parentElement?.querySelector<SVGPathElement>(".string");
    if (!string) return [];
    const length = string.getTotalLength();
    const start = reportAt(index) + 0.3;
    return Array.from({ length: 9 }, (_, step): Step => {
      const { x, y } = string.getPointAtLength((length * step) / 8);
      return [start + (TRAVEL * step) / 8, { transform: move(x, y), easing: "linear" }];
    });
  });
  scene.track(".flash", [
    [reportAt(0), { opacity: 0 }],
    ...[0, 1, 2].flatMap((index): Step[] => {
      const at = reportAt(index) + 0.3 + TRAVEL;
      return [
        [at - 0.1, { opacity: 0 }],
        [at + 0.1, { opacity: 0.55 }],
        [at + PROOF + 0.2, { opacity: 0 }],
      ];
    }),
  ]);
  // The first report is the lowest knot, as if the cord were tied upwards.
  scene.enter(".knot", (index) => knotAt(2 - index), { transform: "scale(0.3)" });
  scene.during(".count", (index) => [knotAt(index), knotAt(index + 1)]);
  scene.enter(".total", knotAt(2));
  scene.during(".held", () => [REST + 0.5, FROZEN]);
  scene.enter(".outcome", FROZEN);
});
