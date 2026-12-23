import type { Story } from "./schemas";

function awaiting(name: string, city: string): Story {
  const slug = name.toLowerCase().replace(/\s+/g, "-");
  return {
    slug,
    name,
    city,
    citySlug: city.toLowerCase(),
    narrative: null,
    quote: null,
    photo: null,
  };
}

// Names and cities are from the brief. The photographs, narratives and quotes
// belong to the coffee-table book, which we haven't been given. These are real
// women, so nothing here is filled in with sample text.
export const stories: Story[] = [
  awaiting("Sarita", "Nagpur"),
  awaiting("Alina", "Nagpur"),
  awaiting("Manpreet Kaur", "Ludhiana"),
  awaiting("Sita", "Delhi"),
  awaiting("Hemlata", "Udaipur"),
  awaiting("Shakuntala", "Delhi"),
  awaiting("Maya", "Delhi"),
  awaiting("Sweety", "Beed"),
  awaiting("Samreen", "Cuttack"),
  awaiting("Kiran", "Indore"),
  awaiting("Sunita", "Delhi"),
];

export function isPublished({ narrative, photo, quote }: Story) {
  return Boolean(narrative && photo && quote);
}

// City names as they appear on the kilometre stones beside the road.
export const cityInLocalScript: Record<string, { text: string; lang: string }> = {
  nagpur: { text: "नागपूर", lang: "mr" },
  beed: { text: "बीड", lang: "mr" },
  ludhiana: { text: "ਲੁਧਿਆਣਾ", lang: "pa" },
  delhi: { text: "दिल्ली", lang: "hi" },
  udaipur: { text: "उदयपुर", lang: "hi" },
  indore: { text: "इंदौर", lang: "hi" },
  cuttack: { text: "କଟକ", lang: "or" },
};
