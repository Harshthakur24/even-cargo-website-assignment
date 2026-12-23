import type { MetadataRoute } from "next";
import { isPublished, stories } from "@/content/stories";
import { links } from "@/lib/links";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const written = stories.filter(isPublished).map(({ slug }) => links.story(slug));
  return ["", links.impact, links.contact, ...written].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
