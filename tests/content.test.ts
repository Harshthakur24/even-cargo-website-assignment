import { describe, expect, it } from "vitest";
import { campaigns } from "@/content/campaigns";
import { cities } from "@/content/cities";
import indiaMap from "@/content/india-map.json";
import { metric, metrics } from "@/content/metrics";
import {
  campaignSchema,
  citySchema,
  metricSchema,
  storySchema,
} from "@/content/schemas";
import { cityInLocalScript, stories } from "@/content/stories";
import { project } from "@/lib/india-projection";

describe("published figures", () => {
  it("match the schema and have unique ids", () => {
    expect(() => metricSchema.array().parse(metrics)).not.toThrow();
    expect(new Set(metrics.map((m) => m.id)).size).toBe(metrics.length);
  });

  it("print the same number they store", () => {
    for (const { display, unit, value } of metrics) {
      if (unit === "ratio") continue;
      expect(Number(display.replace(/[^\d.]/g, ""))).toBe(value);
    }
  });

  it("never mark campaign reach as employment", () => {
    expect(metric("women-placed").measures).toBe("employed");
    expect(() => campaignSchema.array().parse(campaigns)).not.toThrow();
    for (const edition of campaigns.flatMap((c) => c.editions)) {
      expect(edition).not.toHaveProperty("womenEmployed");
    }
  });
});

describe("cities", () => {
  it("match the schema and stay within the published total", () => {
    expect(() => citySchema.array().parse(cities)).not.toThrow();
    expect(cities.length).toBeLessThanOrEqual(metric("cities").value);
  });

  it.each(cities)("$name is drawn inside $state", (city) => {
    const outline = indiaMap.states.find((state) => state.id === city.stateId);
    const { x, y } = project(city.latitude, city.longitude);

    // Delhi, Noida and Chandigarh sit on borders, so allow a few units of slack.
    expect(outline).toBeDefined();
    expect(distanceOutside(outline!.d, x, y)).toBeLessThan(4);
  });
});

describe("stories", () => {
  it("match the schema and name a city on the map", () => {
    expect(() => storySchema.array().parse(stories)).not.toThrow();
    for (const story of stories) {
      expect(cities.map((city) => city.slug)).toContain(story.citySlug);
      expect(cityInLocalScript).toHaveProperty(story.citySlug);
    }
  });

  it("are published whole or not at all", () => {
    for (const { narrative, photo, quote } of stories) {
      const parts = [narrative, photo, quote].filter(Boolean).length;
      expect([0, 3]).toContain(parts);
    }
  });
});

function distanceOutside(d: string, x: number, y: number) {
  let nearest = Infinity;

  for (const ring of d.split("M").slice(1)) {
    const points = ring
      .replace("Z", "")
      .split("L")
      .map((pair) => pair.split(" ").map(Number));

    let inside = false;
    points.forEach(([x1, y1], i) => {
      const [x2, y2] = points[(i + 1) % points.length];
      if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) {
        inside = !inside;
      }
      const length = (x2 - x1) ** 2 + (y2 - y1) ** 2 || 1;
      const along = ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / length;
      const t = Math.max(0, Math.min(1, along));
      const gap = Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1));
      nearest = Math.min(nearest, gap);
    });
    if (inside) return 0;
  }

  return nearest;
}
