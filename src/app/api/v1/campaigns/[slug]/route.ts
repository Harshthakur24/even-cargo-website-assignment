import { campaigns } from "@/content/campaigns";
import { content, problem } from "@/server/http";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const campaign = campaigns.find((c) => c.slug === slug);

  return campaign
    ? content(campaign)
    : problem(404, { detail: `There is no campaign called "${slug}".` });
}
