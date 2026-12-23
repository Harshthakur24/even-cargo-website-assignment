import { cities } from "@/content/cities";
import { metric } from "@/content/metrics";
import { content } from "@/server/http";

export const dynamic = "force-static";

export function GET() {
  return content(cities, {
    listed: cities.length,
    total: metric("cities").value,
  });
}
