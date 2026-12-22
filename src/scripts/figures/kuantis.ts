/**
 * Kuantis: a scan finds the personal data, the marks rise to the review, a
 * person approves and only then the copy comes out with that data hidden.
 */
import { move, offset, playFigure, REST } from "./player";

const SCAN = 2.4;
const SWEEP = 2.4;
const PROPOSE = 5.2;
const APPROVE = 7;
const COPY = 8;
const ROWS = 8.2;

playFigure("fig-kuantis", 13, (scene) => {
  scene.track(".scan", (_, scan) => {
    const end = move(...offset(scan.dataset.sweep));
    const start = move(0, 0);
    return [
      [SCAN - 0.2, { opacity: 0, transform: start }],
      [SCAN, { opacity: 1, transform: start, easing: "linear" }],
      [SCAN + SWEEP, { opacity: 1, transform: end }],
      [SCAN + SWEEP + 0.2, { opacity: 0, transform: end }],
    ];
  });
  const found = scene.all(".found").map((run) => Number(run.dataset.row));
  scene.enter(".found", (index) => SCAN + (SWEEP * (found[index] ?? 0)) / ROWS);
  const rise = (selector: string, at: number) =>
    scene.track(selector, (index, mark) => {
      const below = move(0, Number(mark.dataset.from));
      const start = at + index * 0.12;
      return [
        [REST, { opacity: 1, transform: "none" }],
        [REST + 0.4, { opacity: 0, transform: "none" }],
        [start, { opacity: 0, transform: below }],
        [start + 0.15, { opacity: 1, transform: below }],
        [start + 1, { opacity: 1, transform: "none" }],
      ];
    });
  rise(".proposed", PROPOSE);
  scene.enter(".approved", APPROVE, { transform: "scale(0.4)" });
  scene.enter(".copy", COPY);
  rise(".hidden-data", COPY + 0.4);
});
