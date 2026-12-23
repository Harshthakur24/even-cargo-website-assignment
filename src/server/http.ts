import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import type { z } from "zod";

type FieldError = { field: string; detail: string };

type ProblemOptions = {
  detail: string;
  errors?: FieldError[];
  headers?: HeadersInit;
};

const titles = {
  400: "Bad request",
  401: "Authentication required",
  404: "Not found",
  413: "Request too large",
  415: "Unsupported media type",
  422: "Invalid request",
  429: "Too many requests",
  503: "Service unavailable",
} as const;

/** Error body in the RFC 9457 format. */
export function problem(
  status: keyof typeof titles,
  { detail, errors, headers }: ProblemOptions,
) {
  return Response.json(
    { type: "about:blank", title: titles[status], status, detail, errors },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...Object.fromEntries(new Headers(headers)),
        "Content-Type": "application/problem+json",
      },
    },
  );
}

export function fieldErrors(error: z.ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    field:
      issue.path.join(".") ||
      (issue.code === "unrecognized_keys" ? issue.keys.join(", ") : "body"),
    detail: issue.message,
  }));
}

/** Published content is public and changes only on deploy, so let CDNs keep it. */
export function content<T>(data: T, meta?: Record<string, unknown>) {
  return Response.json(meta ? { data, meta } : { data }, {
    headers: {
      "Cache-Control":
        "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export function clientAddress(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}

export function hasAdminToken(request: Request) {
  const expected = process.env.ENQUIRIES_READ_TOKEN;
  const given = request.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
  if (!expected || !given) return false;

  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}
