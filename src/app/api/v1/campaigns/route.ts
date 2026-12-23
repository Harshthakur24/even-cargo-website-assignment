import { campaigns } from "@/content/campaigns";
import { content } from "@/server/http";

export const dynamic = "force-static";

export function GET() {
  return content(campaigns, { total: campaigns.length });
}
