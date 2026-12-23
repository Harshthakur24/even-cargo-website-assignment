// Turns @svg-maps/india into a small JSON file of state outlines.
// Run with `npm run map` after changing TOLERANCE; the output is committed.
import { writeFile } from "node:fs/promises";
import india from "@svg-maps/india";

const TOLERANCE = 0.9;
const MIN_ISLAND_AREA = 1.5;

function parseRings(d) {
  const tokens = d.match(/[a-zA-Z](?![0-9-])|[mlhvzMLHVZ]|-?\d*\.?\d+(?:e-?\d+)?/g);
  const rings = [];
  let ring = [];
  let [x, y, startX, startY] = [0, 0, 0, 0];
  let command = "";

  for (let i = 0; i < tokens.length;) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      command = tokens[i++];
      if (command === "z" || command === "Z") {
        rings.push(ring);
        ring = [];
        [x, y] = [startX, startY];
        continue;
      }
    }

    const relative = command === command.toLowerCase();
    const next = () => Number(tokens[i++]);

    switch (command.toUpperCase()) {
      case "M":
      case "L": {
        const [a, b] = [next(), next()];
        [x, y] = relative ? [x + a, y + b] : [a, b];
        if (command.toUpperCase() === "M") {
          [startX, startY] = [x, y];
          command = relative ? "l" : "L";
        }
        break;
      }
      case "H": {
        const a = next();
        x = relative ? x + a : a;
        break;
      }
      case "V": {
        const a = next();
        y = relative ? y + a : a;
        break;
      }
      default:
        throw new Error(`Unhandled path command "${command}"`);
    }
    ring.push([x, y]);
  }

  if (ring.length) rings.push(ring);
  return rings;
}

function area(ring) {
  let sum = 0;
  ring.forEach(([x1, y1], i) => {
    const [x2, y2] = ring[(i + 1) % ring.length];
    sum += x1 * y2 - x2 * y1;
  });
  return Math.abs(sum / 2);
}

function distanceToSegment([px, py], [ax, ay], [bx, by]) {
  const [dx, dy] = [bx - ax, by - ay];
  const length = dx * dx + dy * dy;
  const t = length
    ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length))
    : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// Douglas-Peucker
function simplify(points) {
  if (points.length < 3) return points;
  const [first, last] = [points[0], points.at(-1)];
  let [furthest, index] = [0, 0];
  for (let i = 1; i < points.length - 1; i++) {
    const d = distanceToSegment(points[i], first, last);
    if (d > furthest) [furthest, index] = [d, i];
  }
  if (furthest <= TOLERANCE) return [first, last];
  return [
    ...simplify(points.slice(0, index + 1)).slice(0, -1),
    ...simplify(points.slice(index)),
  ];
}

const round = (n) => Math.round(n * 10) / 10;

const states = india.locations.map(({ id, name, path }) => {
  const rings = parseRings(path);
  const largest = Math.max(...rings.map(area));
  const d = rings
    .filter((ring) => area(ring) > MIN_ISLAND_AREA || area(ring) === largest)
    .map(simplify)
    .map((ring) => `M${ring.map((p) => p.map(round).join(" ")).join("L")}Z`)
    .join("");
  return { id, name, d };
});

const output = { viewBox: india.viewBox, states };
await writeFile("src/content/india-map.json", JSON.stringify(output) + "\n");
console.log(`${states.length} states, ${JSON.stringify(output).length} bytes`);
