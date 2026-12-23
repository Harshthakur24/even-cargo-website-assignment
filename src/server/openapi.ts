import { z } from "zod";
import {
  campaignSchema,
  citySchema,
  metricSchema,
  storySchema,
} from "@/content/schemas";
import { enquirySchema } from "@/lib/enquiry-schema";

const problemSchema = z.object({
  type: z.string(),
  title: z.string(),
  status: z.number().int(),
  detail: z.string(),
  errors: z.array(z.object({ field: z.string(), detail: z.string() })).optional(),
});

const receiptSchema = z.object({
  reference: z.string().describe("Quote this when following up, e.g. EC-7KQ2MRXD"),
  receivedAt: z.iso.datetime(),
});

const storedEnquirySchema = receiptSchema.extend({
  id: z.number().int(),
  intent: z.enum(["partner", "general"]),
  name: z.string(),
  email: z.string(),
  organisation: z.string().nullable(),
  message: z.string(),
});

function toSchema(schema: z.ZodType) {
  const json: Record<string, unknown> = z.toJSONSchema(schema, { io: "input" });
  delete json.$schema;
  delete json.id;
  return json;
}

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });

const json = (description: string, data: object, meta?: object) => ({
  description,
  content: {
    "application/json": {
      schema: {
        type: "object",
        required: ["data"],
        properties: { data, ...(meta && { meta }) },
      },
    },
  },
});

const list = (name: string) => ({ type: "array", items: ref(name) });

const failure = (description: string) => ({
  description,
  content: { "application/problem+json": { schema: ref("Problem") } },
});

const slug = {
  name: "slug",
  in: "path",
  required: true,
  schema: { type: "string" },
};

export const openApiDocument = {
  openapi: "3.1.0",
  info: {
    title: "Even Cargo website API",
    version: "1.0.0",
    description:
      "The impact figures, cities, campaigns and stories published on the site, and the enquiry form behind it.",
  },
  servers: [{ url: "/api/v1" }],
  paths: {
    "/impact": {
      get: {
        summary: "List impact figures",
        responses: { 200: json("Every published figure", list("Metric")) },
      },
    },
    "/cities": {
      get: {
        summary: "List cities",
        description:
          "`meta.total` is the published number of cities; `meta.listed` is how many we can name so far.",
        responses: { 200: json("Known cities", list("City")) },
      },
    },
    "/campaigns": {
      get: {
        summary: "List campaigns",
        responses: { 200: json("Campaigns and their editions", list("Campaign")) },
      },
    },
    "/campaigns/{slug}": {
      get: {
        summary: "Get one campaign",
        parameters: [slug],
        responses: {
          200: json("The campaign", ref("Campaign")),
          404: failure("No such campaign"),
        },
      },
    },
    "/stories": {
      get: {
        summary: "List women's stories",
        parameters: [
          {
            name: "city",
            in: "query",
            description: "A city slug from /cities",
            schema: { type: "string" },
          },
        ],
        responses: {
          200: json("Stories, in book order", list("Story")),
          422: failure("Unknown city"),
        },
      },
    },
    "/stories/{slug}": {
      get: {
        summary: "Get one story",
        parameters: [slug],
        responses: {
          200: json("The story", ref("Story")),
          404: failure("No such story"),
        },
      },
    },
    "/enquiries": {
      post: {
        summary: "Send an enquiry",
        parameters: [
          {
            name: "Idempotency-Key",
            in: "header",
            description:
              "Send the same key when retrying and the enquiry is only stored once.",
            schema: { type: "string", pattern: "^[\\w-]{8,128}$" },
          },
        ],
        requestBody: {
          required: true,
          content: { "application/json": { schema: ref("EnquiryInput") } },
        },
        responses: {
          200: json("Already received under this Idempotency-Key", ref("Receipt")),
          201: json("Received", ref("Receipt")),
          400: failure("Malformed JSON or Idempotency-Key"),
          413: failure("Body over 16 KB"),
          415: failure("Body isn't JSON"),
          422: failure("Validation failed, or the key was used for another enquiry"),
          429: failure("Over five enquiries in ten minutes; see Retry-After"),
          503: failure("Storage is unavailable"),
        },
      },
      get: {
        summary: "Read enquiries, newest first",
        security: [{ staffToken: [] }],
        parameters: [
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", minimum: 1, maximum: 100, default: 20 },
          },
          {
            name: "cursor",
            in: "query",
            description: "`meta.nextCursor` from the previous page",
            schema: { type: "string" },
          },
        ],
        responses: {
          200: json("One page of enquiries", list("Enquiry"), {
            type: "object",
            properties: { nextCursor: { type: ["string", "null"] } },
          }),
          401: failure("Missing or wrong token"),
          422: failure("Invalid limit or cursor"),
          503: failure("Storage is unavailable"),
        },
      },
    },
  },
  components: {
    securitySchemes: { staffToken: { type: "http", scheme: "bearer" } },
    schemas: {
      Metric: toSchema(metricSchema),
      City: toSchema(citySchema),
      Campaign: toSchema(campaignSchema),
      Story: toSchema(storySchema),
      EnquiryInput: toSchema(enquirySchema),
      Enquiry: toSchema(storedEnquirySchema),
      Receipt: toSchema(receiptSchema),
      Problem: toSchema(problemSchema),
    },
  },
};
