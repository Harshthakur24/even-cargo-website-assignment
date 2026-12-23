import { cities } from "@/content/cities";
import { stories } from "@/content/stories";
import { content, problem } from "@/server/http";

export function GET(request: Request) {
  const city = new URL(request.url).searchParams.get("city");

  if (city && !cities.some((c) => c.slug === city)) {
    return problem(422, {
      detail: "The city filter isn't one we recognise.",
      errors: [{ field: "city", detail: "Use a slug from /api/v1/cities." }],
    });
  }

  const matches = city ? stories.filter((s) => s.citySlug === city) : stories;
  return content(matches, { total: matches.length });
}
