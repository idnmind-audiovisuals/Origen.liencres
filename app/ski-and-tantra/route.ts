import { skiAndTantraHtml } from "./document";

export const dynamic = "force-static";

export function GET() {
  return new Response(skiAndTantraHtml, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
