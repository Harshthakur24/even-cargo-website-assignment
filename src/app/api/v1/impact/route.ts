import { metrics } from "@/content/metrics";
import { content } from "@/server/http";

export const dynamic = "force-static";

export function GET() {
  return content(metrics, { total: metrics.length });
}
