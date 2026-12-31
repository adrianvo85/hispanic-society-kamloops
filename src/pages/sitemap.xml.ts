import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { pagePath, type Lang } from "../lib/paths";

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://hskamloops.ca/");
  const slugs = [
    "",
    "about",
    "artisans",
    "board",
    "contact",
    "dance",
    "donate",
    "events",
    "learn",
    "privacy",
    "plan-2027",
    "sponsors",
    "volunteer",
  ];
  const langs: Lang[] = ["en", "es"];
  const paths = slugs.flatMap((slug) => langs.map((lang) => pagePath(lang, slug)));
  const events = await getCollection("events");
  for (const event of events) {
    if (event.data.status === "draft") continue;
    paths.push(pagePath("en", `events/${event.data.slug}`));
    paths.push(pagePath("es", `events/${event.data.slug}`));
  }
  const unique = [...new Set(paths)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique
  .map((p) => `  <url><loc>${new URL(p, origin).href}</loc></url>`)
  .join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
