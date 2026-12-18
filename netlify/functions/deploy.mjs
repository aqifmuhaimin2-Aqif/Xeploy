import { getStore } from "@netlify/blobs";

export const config = { path: "/api/deploy" };

const RESERVED = new Set(["api", "admin", "assets", "favicon.ico", "robots.txt"]);

export default async (request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const deployPassword = process.env.DEPLOY_PASSWORD;
  if (!deployPassword) {
    return Response.json({ error: "Server is not configured. Add DEPLOY_PASSWORD in Netlify." }, { status: 500 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { slug, html, password } = body ?? {};
  if (typeof password !== "string" || password !== deployPassword) {
    return Response.json({ error: "Incorrect deploy password." }, { status: 401 });
  }

  if (typeof slug !== "string" ||
      !/^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/.test(slug) ||
      RESERVED.has(slug)) {
    return Response.json({ error: "Invalid or reserved website name." }, { status: 400 });
  }

  if (typeof html !== "string" || !/<html[\s>]/i.test(html) || html.length > 400 * 1024) {
    return Response.json({ error: "Upload a valid HTML document under 400 KB." }, { status: 400 });
  }

  const store = getStore("aqifx-pages");
  const previous = await store.getMetadata(slug);
  await store.set(slug, html, {
    metadata: { contentType: "text/html", updatedAt: new Date().toISOString() }
  });

  const siteUrl = process.env.URL || new URL(request.url).origin;
  return Response.json({
    ok: true,
    updated: Boolean(previous),
    url: `${siteUrl}/${slug}`
  });
};
