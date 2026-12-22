/**
 * Isometric geometry for the figures. `x` runs down to the right, `y` down
 * to the left and `z` straight up. `x` and `y` count in units of `scale`;
 * `z` is already in SVG units. Everything is computed at build time.
 */

const COS = Math.cos(Math.PI / 6);

export type Point = readonly [number, number];
export type Projection = (x: number, y: number, z?: number) => Point;

const round = (value: number) => Math.round(value * 100) / 100;

/** Projection whose (0, 0, 0) corner, the farthest one, sits at `originX, originY`. */
export function projection(originX: number, originY: number, scale: number): Projection {
  return (x, y, z = 0) => [
    round(originX + (x - y) * scale * COS),
    round(originY + ((x + y) * scale) / 2 - z),
  ];
}

export function polygon(points: readonly Point[]): string {
  return `M${points.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
}

export function line(from: Point, to: Point): string {
  return `M${from[0]} ${from[1]}L${to[0]} ${to[1]}`;
}

export interface Box {
  readonly x: number;
  readonly y: number;
  readonly z?: number;
  /** Size along x. */
  readonly w: number;
  /** Size along y. */
  readonly d: number;
  /** Height, in SVG units. */
  readonly h?: number;
}

/** The three visible faces of a box. A box without height is only its top. */
export function faces(at: Projection, { x, y, z = 0, w, d, h = 0 }: Box) {
  const top = z + h;
  return {
    top: polygon([at(x, y, top), at(x + w, y, top), at(x + w, y + d, top), at(x, y + d, top)]),
    left: polygon([at(x, y + d, top), at(x + w, y + d, top), at(x + w, y + d, z), at(x, y + d, z)]),
    right: polygon([
      at(x + w, y, top),
      at(x + w, y + d, top),
      at(x + w, y + d, z),
      at(x + w, y, z),
    ]),
  };
}

export type Tone = "paper" | "pale" | "mid" | "solid" | "risk" | "ghost";
