import { z } from "zod";

export const metricSchema = z
  .object({
    id: z.string(),
    value: z.number(),
    display: z.string().describe("The figure as it should be printed, e.g. 95%+"),
    unit: z.enum(["count", "percent", "ratio"]),
    label: z.string(),
    theme: z.enum(["headline", "mobility", "workplace", "agency"]),
    measures: z
      .enum(["employed", "reached", "surveyed", "operations", "footprint"])
      .describe(
        "What was counted. `employed` and `reached` are different populations and must not be summed.",
      ),
  })
  .meta({ id: "Metric" });

export const citySchema = z
  .object({
    slug: z.string(),
    name: z.string(),
    state: z.string(),
    stateId: z.string().describe("Key of the state outline in india-map.json"),
    latitude: z.number().min(6).max(38),
    longitude: z.number().min(68).max(98),
    source: z
      .enum(["presence-map", "story", "press"])
      .describe("Where we learned that Even Cargo has worked here"),
  })
  .meta({ id: "City" });

export const campaignEditionSchema = z
  .object({
    edition: z.number().int().positive(),
    womenReached: z.number().int().positive(),
    atLeast: z.boolean().describe("True when the figure is a floor, e.g. 800+"),
    states: z.number().int().positive(),
  })
  .meta({ id: "CampaignEdition" });

export const campaignSchema = z
  .object({
    slug: z.string(),
    name: z.string(),
    launched: z.number().int(),
    summary: z.string(),
    stages: z.array(z.object({ name: z.string(), detail: z.string() })),
    editions: z.array(campaignEditionSchema),
  })
  .meta({ id: "Campaign" });

export const storySchema = z
  .object({
    slug: z.string(),
    name: z.string(),
    city: z.string(),
    citySlug: z.string(),
    narrative: z
      .string()
      .nullable()
      .describe("Plain text, with a blank line between paragraphs"),
    quote: z.string().nullable(),
    photo: z.object({ src: z.string(), alt: z.string() }).nullable(),
  })
  .meta({ id: "Story" });

export type Metric = z.infer<typeof metricSchema>;
export type City = z.infer<typeof citySchema>;
export type Campaign = z.infer<typeof campaignSchema>;
export type Story = z.infer<typeof storySchema>;
