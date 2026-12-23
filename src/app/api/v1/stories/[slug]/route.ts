import { stories } from "@/content/stories";
import { content, problem } from "@/server/http";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);

  return story
    ? content(story)
    : problem(404, { detail: `There is no story called "${slug}".` });
}
