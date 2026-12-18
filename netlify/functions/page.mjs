import { getStore } from "@netlify/blobs";

export const config = { path: "/:slug" };

const RESERVED = new Set(["api", "admin", "assets", "favicon.ico", "robots.txt"]);

export default async (request, context) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed.", { status: 405 });
  }

  const slug = context.params.slug;
  if (!slug || RESERVED.has(slug)) {
    return new Response("Not found.", { status: 404 });
  }

  const store = getStore("aqifx-pages");
  const html = await store.get(slug, { consistency: "strong", type: "text" });

  if (html === null) {
    return new Response("404 — Website not found.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }

  return new Response(request.method === "HEAD" ? null : html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store"
    }
  });
};
