/**
 * A dotted map of South America for the CiberLAC figure. The coast
 * is a hand-simplified outline in degrees; it is only good at this scale.
 */

type Degrees = readonly [longitude: number, latitude: number];

/** Down the Pacific from Ecuador, around Patagonia and up the Atlantic. */
const COAST: readonly Degrees[] = [
  [-80, -3],
  [-81.2, -5.5],
  [-79.5, -8],
  [-77.2, -12],
  [-76.2, -14],
  [-75.2, -15.4],
  [-73.7, -16.3],
  [-72.1, -17.1],
  [-70.4, -18.4],
  [-70.15, -20.2],
  [-70.1, -22.1],
  [-70.4, -23.6],
  [-70.6, -25.4],
  [-70.9, -27.1],
  [-71.5, -29],
  [-71.4, -30],
  [-71.65, -31.5],
  [-71.6, -33],
  [-72, -34.4],
  [-72.6, -35.5],
  [-73.6, -37.7],
  [-73.3, -39.4],
  [-73.9, -41.8],
  [-75.5, -46.5],
  [-75, -50],
  [-74, -52],
  [-71, -54],
  [-68, -55.5],
  [-65.2, -54.8],
  [-68.3, -52.5],
  [-69.2, -51],
  [-67.6, -49.5],
  [-65.8, -47.8],
  [-67.5, -46],
  [-65.4, -44.8],
  [-64, -42.8],
  [-65.1, -41.1],
  [-62.4, -40.8],
  [-62.1, -39.2],
  [-59, -38.7],
  [-57.6, -38.1],
  [-56.7, -36.6],
  [-57.3, -35.6],
  [-58.4, -34.6],
  [-57.8, -34.45],
  [-56.2, -34.9],
  [-54.9, -34.95],
  [-53.5, -34.1],
  [-52.1, -32.1],
  [-50.7, -30.9],
  [-50.1, -29.8],
  [-48.8, -28.5],
  [-48.55, -27.6],
  [-48.6, -26.2],
  [-48.3, -25.5],
  [-46.3, -24],
  [-44.7, -23.2],
  [-42, -22.95],
  [-41, -22],
  [-40.3, -20.3],
  [-39.1, -17.7],
  [-38.9, -14],
  [-37, -11],
  [-35, -8.5],
  [-34.9, -6.5],
  [-35.3, -5.2],
  [-37.5, -4.8],
  [-40, -2.9],
];

const WEST = -97.5;
const NORTH = -8;
/** Units per degree of latitude, and of longitude around 30° south. */
const PER_LATITUDE = 5.6;
const PER_LONGITUDE = PER_LATITUDE * Math.cos(Math.PI / 6);

export function locate([longitude, latitude]: Degrees): [number, number] {
  return [(longitude - WEST) * PER_LONGITUDE, (NORTH - latitude) * PER_LATITUDE];
}

function isLand(x: number, y: number, coast: readonly (readonly [number, number])[]): boolean {
  let inside = false;
  coast.forEach(([x1, y1], index) => {
    const [x2, y2] = coast.at(index - 1) ?? [x1, y1];
    if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside;
  });
  return inside;
}

/** Path data with a dot (a zero-length line) for every bit of land. */
export function landDots(width: number, height: number, step: number): string {
  const coast = COAST.map(locate);
  let dots = "";
  for (let y = step / 2; y < height; y += step) {
    for (let x = step / 2; x < width; x += step) if (isLand(x, y, coast)) dots += `M${x} ${y}h0`;
  }
  return dots;
}

export const SANTIAGO: Degrees = [-70.67, -33.45];
export const FLORIANOPOLIS: Degrees = [-48.55, -27.6];
