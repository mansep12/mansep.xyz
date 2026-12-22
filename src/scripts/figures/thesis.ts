/**
 * Thesis: ballots are marked, encrypted and cast; the results come out by
 * faculty; the smallest faculty gives away its three votes.
 */
import { playFigure, REST, type Step } from "./player";

const CAST = 2.2;
const EVERY = 1.25;
const COUNT = 7.6;
const LEAK = 9.7;

/** One ballot: comes in marked, gets encrypted over the slot and drops. */
function cast(at: number): Step[] {
  return [
    [at, { opacity: 0, transform: "translate(0, -46px)" }],
    [at + 0.25, { opacity: 1, transform: "translate(0, -30px)" }],
    [at + 1, { opacity: 1, transform: "translate(0, -30px)" }],
    [at + 1.45, { opacity: 1, transform: "translate(0, 54px)" }],
    [at + 1.46, { opacity: 0, transform: "translate(0, 54px)" }],
  ];
}

playFigure("fig-thesis", 15, (scene) => {
  scene.track(".ballot", (index) => {
    const steps = cast(CAST + index * EVERY);
    if (index > 0) return steps;
    // The first ballot is the one drawn at rest, just over the slot.
    const rest = "translate(0, -10px)";
    return [
      [0, { opacity: 0, transform: rest }],
      [0.4, { opacity: 1, transform: rest }],
      [REST, { opacity: 1, transform: rest }],
      [REST + 0.4, { opacity: 0, transform: rest }],
      ...steps,
    ];
  });
  scene.track(".ballot .cipher", (index) => {
    const at = CAST + index * EVERY;
    return [
      [at + 0.45, { opacity: 0 }],
      [at + 0.65, { opacity: 1 }],
      [at + 1.46, { opacity: 1 }],
      [at + 1.47, { opacity: 0 }],
    ];
  });
  scene.enter(".faculty", (index) => COUNT + index * 0.5);
  scene.track(".bars", (index) => {
    const at = COUNT + index * 0.5;
    return [
      [REST + 0.4, { transform: "none" }],
      [at - 0.01, { transform: "scaleX(0)" }],
      [at + 0.8, { transform: "none" }],
    ];
  });
  scene.enter(".leak", LEAK);
  scene.enter(".person", (index) => LEAK + 0.4 + index * 0.15);
  scene.track(".person .cipher", (index) => {
    const at = LEAK + 1.2 + index * 0.45;
    return [
      [LEAK, { opacity: 0 }],
      [LEAK + 0.1, { opacity: 1 }],
      [at, { opacity: 1 }],
      [at + 0.3, { opacity: 0 }],
    ];
  });
  scene.enter(".vote", (index) => LEAK + 1.2 + index * 0.45, { transform: "scale(0.5)" });
  scene.enter(".conclusion", LEAK + 2.7);
});
