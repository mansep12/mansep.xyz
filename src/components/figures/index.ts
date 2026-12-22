/** Home page figure per project slug. A project without one shows as text. */

import KuantisFigure from "./KuantisFigure.astro";
import NodusFigure from "./NodusFigure.astro";
import QuipuFigure from "./QuipuFigure.astro";
import RelevoFigure from "./RelevoFigure.astro";

export type FigureComponent = typeof NodusFigure;

const figures: Readonly<Record<string, FigureComponent>> = {
  nodus: NodusFigure,
  relevo: RelevoFigure,
  quipu: QuipuFigure,
  kuantis: KuantisFigure,
};

export function figureFor(slug: string): FigureComponent | undefined {
  return figures[slug];
}
