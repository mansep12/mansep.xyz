/**
 * Plays the figures. A figure is drawn at rest with everything it has to say,
 * so it reads the same without JavaScript. Its scene starts at rest, clears
 * the drawing and tells it again step by step until it is back at rest, on a
 * loop. It runs only while on screen, never on its own with reduced motion,
 * and its button pauses it.
 *
 * Uses the Web Animations API: the Content-Security-Policy allows no `style`
 * attributes (docs/decisions/0007).
 */

/** What a part looks like at a given second of the scene. */
export type Step = readonly [second: number, frame: Keyframe];

const EASE = "cubic-bezier(0.3, 0, 0.1, 1)";
/** Seconds the finished drawing stays before the scene clears it. */
export const REST = 1.6;
const CLEAR = 0.4;
/** Where a scene starts: past the fades that close the loop, so it is at rest even if it never plays. */
const START = 0.5;
const FADE = 0.35;

export class Scene {
  readonly animations: Animation[] = [];

  constructor(
    readonly root: Element,
    readonly seconds: number,
  ) {}

  all<T extends SVGElement = SVGElement>(selector: string): T[] {
    return [...this.root.querySelectorAll<T>(selector)];
  }

  /** Moves every match through `steps`. Outside them it stays as drawn. */
  track(selector: string, steps: readonly Step[] | ((index: number, part: SVGElement) => Step[])) {
    this.all(selector).forEach((part, index) => {
      const own = typeof steps === "function" ? steps(index, part) : steps;
      const frames = own.map(([second, frame]) => ({
        easing: EASE,
        ...frame,
        offset: second / this.seconds,
      }));
      this.animations.push(
        part.animate(frames, { duration: this.seconds * 1000, iterations: Infinity }),
      );
    });
  }

  /** A part of the finished drawing: cleared after the rest, back at `second`. */
  enter(selector: string, second: number | ((index: number) => number), from: Keyframe = {}) {
    const to = Object.fromEntries(Object.keys(from).map((key) => [key, "none"]));
    this.track(selector, (index) => {
      const at = typeof second === "function" ? second(index) : second;
      return [
        [REST, { opacity: 1, ...to }],
        [REST + CLEAR, { opacity: 0, ...to }],
        [at - 0.01, { opacity: 0, ...from }],
        [at + FADE, { opacity: 1, ...to }],
      ];
    });
  }

  /** A part that only exists for a while (drawn with class f-later). */
  during(selector: string, when: (index: number) => readonly [start: number, end: number]) {
    this.track(selector, (index) => {
      const [start, end] = when(index);
      return [
        [start, { opacity: 0 }],
        [start + FADE, { opacity: 1 }],
        [end - FADE, { opacity: 1 }],
        [end, { opacity: 0 }],
      ];
    });
  }
}

/** Sets up every figure with this id and plays it while it is on screen. */
export function playFigure(id: string, seconds: number, build: (scene: Scene) => void): void {
  for (const figure of document.querySelectorAll(`[data-figure="${id}"]`)) {
    const button = figure.querySelector<HTMLButtonElement>("[data-figure-toggle]");
    const scene = new Scene(figure, seconds);
    build(scene);
    const { animations } = scene;
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = START * 1000;
    }

    let wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;
    const update = () => {
      const playing = wanted && visible;
      // One clock for all the parts, however often the figure is paused.
      const time = animations[0]?.currentTime ?? 0;
      for (const animation of animations) {
        animation.currentTime = time;
        if (playing) animation.play();
        else animation.pause();
      }
      if (!button) return;
      const label = (wanted ? button.dataset.labelPause : button.dataset.labelPlay) ?? "";
      button.toggleAttribute("data-playing", wanted);
      button.setAttribute("aria-label", label);
      button.title = label;
    };
    if (button) {
      button.hidden = false;
      button.addEventListener("click", () => {
        wanted = !wanted;
        update();
      });
    }
    new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        update();
      },
      { threshold: 0.35 },
    ).observe(figure);
    update();
  }
}

/** Two numbers the figure computed at build time, e.g. data-to-slot="12 -30". */
export function offset(value: string | undefined): readonly [number, number] {
  const [x = 0, y = 0] = (value ?? "").split(" ").map(Number);
  return [x, y];
}

export const move = (x: number, y: number) => `translate(${x}px, ${y}px)`;
