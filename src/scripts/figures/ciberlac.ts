/** CiberLAC: the route is drawn from Santiago, and Florianópolis lights up. */
import { move, playFigure, REST, type Step } from "./player";

const LEAVE = 2.4;
const TRIP = 2.2;
const POINTS = 12;

playFigure("fig-ciberlac", 11, (scene) => {
  const [route] = scene.all<SVGPathElement>(".route");
  if (!route) return;
  const length = route.getTotalLength();
  scene.track(".route", [
    [REST, { opacity: 1, strokeDashoffset: 0 }],
    [REST + 0.4, { opacity: 0, strokeDashoffset: 0 }],
    [LEAVE - 0.01, { opacity: 0, strokeDashoffset: 1 }],
    [LEAVE, { opacity: 1, strokeDashoffset: 1, easing: "linear" }],
    [LEAVE + TRIP, { opacity: 1, strokeDashoffset: 0 }],
  ]);
  scene.track(
    ".traveler",
    Array.from({ length: POINTS + 1 }, (_, step): Step => {
      const { x, y } = route.getPointAtLength((length * step) / POINTS);
      return [LEAVE + (TRIP * step) / POINTS, { transform: move(x, y), easing: "linear" }];
    }),
  );
  scene.during(".traveler", () => [LEAVE - 0.3, LEAVE + TRIP + 0.4]);
  scene.enter(".arrival", LEAVE + TRIP);
  scene.track(".ring", [
    [LEAVE + TRIP, { transform: "scale(0.3)", opacity: 1 }],
    [LEAVE + TRIP + 0.7, { transform: "none", opacity: 1 }],
  ]);
});
