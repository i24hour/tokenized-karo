/** Simplified survey board. Degrees are real; the outline is drawn for reading, not for revenue work. */

const LON_SCALE = Math.cos((22 * Math.PI) / 180);

export const GEO = {
  minLon: 67.8,
  maxLon: 97.8,
  minLat: 6.2,
  maxLat: 36.2,
} as const;

export const BOARD = {
  width: (GEO.maxLon - GEO.minLon) * LON_SCALE,
  height: GEO.maxLat - GEO.minLat,
} as const;

export function project(lat: number, lon: number): { x: number; y: number } {
  return {
    x: (lon - GEO.minLon) * LON_SCALE,
    y: GEO.maxLat - lat,
  };
}

/** [latitude, longitude], walked as a ring. */
export const mainland: readonly (readonly [number, number])[] = [
  [8.08, 77.55],
  [8.4, 77.05],
  [8.9, 76.6],
  [9.6, 76.35],
  [10.4, 76.05],
  [11.25, 75.75],
  [12.05, 75.15],
  [12.85, 74.85],
  [13.7, 74.6],
  [14.75, 74.2],
  [15.45, 73.75],
  [16.4, 73.35],
  [17.4, 73.15],
  [18.3, 72.95],
  [19.05, 72.8],
  [19.9, 72.7],
  [20.6, 72.55],
  [21.05, 71.8],
  [20.85, 70.7],
  [21.5, 69.6],
  [22.35, 68.95],
  [23.2, 68.5],
  [23.9, 68.65],
  [24.2, 69.8],
  [24.55, 71.1],
  [25.4, 70.7],
  [26.6, 70.5],
  [27.7, 71.4],
  [28.7, 72.6],
  [29.6, 73.6],
  [30.6, 74.4],
  [31.6, 74.7],
  [32.7, 74.5],
  [33.8, 74.4],
  [34.5, 75.2],
  [35.1, 76.5],
  [34.4, 77.8],
  [33.2, 78.5],
  [32.1, 78.2],
  [31.1, 78.6],
  [30.2, 79.2],
  [29.4, 80.0],
  [28.7, 80.6],
  [28.0, 81.5],
  [27.5, 82.8],
  [27.3, 84.0],
  [27.05, 85.4],
  [26.85, 86.6],
  [26.8, 87.6],
  [27.15, 88.3],
  [26.6, 88.55],
  [25.8, 88.15],
  [24.8, 88.15],
  [23.8, 88.55],
  [22.9, 88.85],
  [22.1, 88.7],
  [21.6, 88.1],
  [21.45, 87.2],
  [20.9, 86.75],
  [20.2, 86.4],
  [19.7, 85.7],
  [19.1, 84.9],
  [18.4, 84.2],
  [17.7, 83.25],
  [16.85, 82.2],
  [16.15, 81.4],
  [15.4, 80.3],
  [14.4, 80.15],
  [13.15, 80.3],
  [12.15, 80.0],
  [11.3, 79.85],
  [10.3, 79.8],
  [9.25, 79.15],
  [8.75, 78.15],
  [8.2, 77.65],
];

export const northeast: readonly (readonly [number, number])[] = [
  [26.45, 88.7],
  [26.9, 89.4],
  [26.55, 90.5],
  [26.2, 91.7],
  [26.15, 92.8],
  [26.9, 93.6],
  [27.5, 94.6],
  [28.0, 95.8],
  [28.15, 96.9],
  [27.3, 97.0],
  [26.4, 95.3],
  [25.4, 94.5],
  [24.4, 94.15],
  [23.5, 93.4],
  [22.9, 92.7],
  [23.8, 92.2],
  [24.7, 91.9],
  [25.3, 91.3],
  [25.7, 90.3],
  [26.15, 89.6],
  [26.35, 88.95],
];

export function ringPath(ring: readonly (readonly [number, number])[]): string {
  const commands = ring.map(([lat, lon], index) => {
    const { x, y } = project(lat, lon);
    const verb = index === 0 ? "M" : "L";
    return `${verb}${x.toFixed(2)} ${y.toFixed(2)}`;
  });
  return `${commands.join(" ")} Z`;
}

export type BoardRegion = "mainland" | "northeast" | "outside";

export function regionAt(lat: number, lon: number): BoardRegion {
  if (contains(mainland, lat, lon)) return "mainland";
  if (contains(northeast, lat, lon)) return "northeast";
  return "outside";
}

function contains(
  ring: readonly (readonly [number, number])[],
  lat: number,
  lon: number,
): boolean {
  const point = project(lat, lon);
  let inside = false;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
    const currentPoint = project(ring[index][0], ring[index][1]);
    const previousPoint = project(ring[previous][0], ring[previous][1]);
    const crosses =
      currentPoint.y > point.y !== previousPoint.y > point.y &&
      point.x <
        ((previousPoint.x - currentPoint.x) * (point.y - currentPoint.y)) /
          (previousPoint.y - currentPoint.y) +
          currentPoint.x;
    if (crosses) inside = !inside;
  }
  return inside;
}
