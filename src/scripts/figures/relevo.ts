/**
 * Relevo: urgent work shows up, a background agent leaves its slot, the
 * urgent work runs and leaves, and the agent goes back to where it was.
 */
import { move, offset, playFigure, REST } from "./player";

const ARRIVES = 3;
const YIELDS = 4;
const ENTERS = 5.6;
const LEAVES = 8.2;
const RESUMES = 9;
const RETURNS = 12;
/** How high the agent is lifted to clear its neighbors. */
const LIFT = 40;

playFigure("fig-relevo", 13, (scene) => {
  scene.track(".agent", (_, agent) => {
    const [x, y] = offset(agent.dataset.toSlot);
    const queue = move(0, 0);
    const slot = move(x, y);
    return [
      [REST, { opacity: 1, transform: queue }],
      [REST + 0.4, { opacity: 0, transform: queue }],
      [REST + 0.41, { opacity: 0, transform: slot }],
      [REST + 0.8, { opacity: 1, transform: slot }],
      [YIELDS, { opacity: 1, transform: slot }],
      [YIELDS + 0.5, { opacity: 1, transform: move(x, y - LIFT) }],
      [YIELDS + 1.1, { opacity: 1, transform: move(0, -LIFT) }],
      [YIELDS + 1.5, { opacity: 1, transform: queue }],
      [RESUMES, { opacity: 1, transform: queue }],
      [RESUMES + 0.5, { opacity: 1, transform: move(0, -LIFT) }],
      [RESUMES + 1.1, { opacity: 1, transform: move(x, y - LIFT) }],
      [RESUMES + 1.5, { opacity: 1, transform: slot }],
      [RETURNS, { opacity: 1, transform: slot }],
      [RETURNS + 0.4, { opacity: 0, transform: slot }],
      [RETURNS + 0.41, { opacity: 0, transform: queue }],
      [RETURNS + 0.8, { opacity: 1, transform: queue }],
    ];
  });
  scene.track(".urgent", (_, urgent) => {
    const drop = Number(urgent.dataset.drop);
    const above = move(0, 0);
    const higher = move(0, -24);
    const slot = move(0, drop);
    return [
      [REST, { opacity: 1, transform: above }],
      [REST + 0.4, { opacity: 0, transform: above }],
      [ARRIVES - 0.01, { opacity: 0, transform: higher }],
      [ARRIVES + 0.5, { opacity: 1, transform: above }],
      [ENTERS, { opacity: 1, transform: above }],
      [ENTERS + 0.6, { opacity: 1, transform: slot }],
      [LEAVES, { opacity: 1, transform: slot }],
      [LEAVES + 0.7, { opacity: 0, transform: above }],
      [RETURNS + 0.4, { opacity: 0, transform: above }],
      [RETURNS + 0.8, { opacity: 1, transform: above }],
    ];
  });
  // The guide hangs from the box, so it shrinks away as the box lands.
  scene.track(".urgent .f-guide", [
    [REST, { opacity: 1 }],
    [ENTERS, { opacity: 1 }],
    [ENTERS + 0.2, { opacity: 0 }],
    [RETURNS + 0.3, { opacity: 0 }],
    [RETURNS + 0.4, { opacity: 1 }],
  ]);
  scene.track(".comes-in", [
    [REST, { opacity: 1 }],
    [REST + 0.4, { opacity: 0 }],
    [ARRIVES + 0.1, { opacity: 0 }],
    [ARRIVES + 0.5, { opacity: 1 }],
    [ENTERS, { opacity: 1 }],
    [ENTERS + 0.3, { opacity: 0 }],
    [RETURNS + 0.4, { opacity: 0 }],
    [RETURNS + 0.8, { opacity: 1 }],
  ]);
  scene.track(".yields", [
    [REST, { opacity: 1 }],
    [REST + 0.4, { opacity: 0 }],
    [YIELDS + 1.3, { opacity: 0 }],
    [YIELDS + 1.7, { opacity: 1 }],
    [RESUMES - 0.3, { opacity: 1 }],
    [RESUMES, { opacity: 0 }],
    [RETURNS + 0.4, { opacity: 0 }],
    [RETURNS + 0.8, { opacity: 1 }],
  ]);
  scene.during(".resumes", () => [RESUMES + 1.4, RETURNS + 0.3]);
});
