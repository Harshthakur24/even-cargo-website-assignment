import { openApiDocument } from "@/server/openapi";

export const dynamic = "force-static";

export function GET() {
  return Response.json(openApiDocument, {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
