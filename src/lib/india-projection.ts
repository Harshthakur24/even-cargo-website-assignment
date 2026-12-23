/**
 * The outline in india-map.json is a Mercator projection. These constants were
 * fitted against the centroids of small states and union territories (Delhi,
 * Goa, Sikkim, Tripura...) and land within about 3 units of the real position,
 * on a 612 x 696 canvas.
 */
const SCALE = 20.97;
const X_OFFSET = -1431.6;
const Y_OFFSET = 834.8;

const toDegrees = 180 / Math.PI;

export function project(latitude: number, longitude: number) {
  const mercator =
    Math.log(Math.tan(Math.PI / 4 + latitude / toDegrees / 2)) * toDegrees;

  return {
    x: X_OFFSET + SCALE * longitude,
    y: Y_OFFSET - SCALE * mercator,
  };
}
