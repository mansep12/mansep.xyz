/**
 * Writes public/apple-touch-icon.png (180x180) from the favicon's mark and
 * the light color tokens. Run it again after changing either:
 *
 *   bun scripts/generate-touch-icon.ts
 *
 * iOS rounds the corners itself and shows transparency as black, so the
 * background is a full square.
 */

import { readFile, writeFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
import { colorToken, parseColorTokens } from "../src/lib/color-tokens";

const SIZE = 180;
const root = new URL("../", import.meta.url);

const tokens = parseColorTokens(await readFile(new URL("src/styles/tokens.css", root), "utf8"));
const ink = colorToken(tokens, "accent").light;
const paper = colorToken(tokens, "bg").light;

// Same "M" as public/favicon.svg, a little smaller inside the full square.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="${ink}" />
  <path transform="translate(16 16) scale(0.8) translate(-16 -16)" fill="${paper}"
    d="M6 4h4v4h-4zM22 4h4v4h-4zM6 8h4v4h-4zM10 8h4v4h-4zM18 8h4v4h-4zM22 8h4v4h-4zM6 12h4v4h-4zM14 12h4v4h-4zM22 12h4v4h-4zM6 16h4v4h-4zM22 16h4v4h-4zM6 20h4v4h-4zM22 20h4v4h-4zM6 24h4v4h-4zM22 24h4v4h-4z" />
</svg>`;

const png = new Resvg(svg, { fitTo: { mode: "width", value: SIZE } }).render().asPng();
await writeFile(new URL("public/apple-touch-icon.png", root), png);
console.log(`public/apple-touch-icon.png: ${SIZE}x${SIZE}, ${png.length} bytes`);
