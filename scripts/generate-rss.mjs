import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getBlogPosts } from "./getBlogPosts.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Apex domain, not "www." — www.vaporjawn.dev currently fails TLS validation
// (GitHub Pages only provisions a cert for the configured custom domain, vaporjawn.dev).
const SITE_URL = "https://vaporjawn.dev";
const SITE_NAME = "Victor Williams - Full-Stack Developer";
const SITE_DESCRIPTION =
  "Portfolio and blog of Victor Williams - Expert Full-Stack Developer specializing in React, TypeScript, Node.js, and cloud solutions";

/**
 * Builds the RSS 2.0 feed XML for every published blog post and writes it to `public/rss.xml`.
 * Run directly by `npm run generate:rss`; it is not wired into CI.
 */
const generateRSSFeed = () => {
  const posts = getBlogPosts();

  const rssItems = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.description}]]></description>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <author>${post.author}</author>
      ${post.tags.map((tag) => `<category>${tag}</category>`).join("\n      ")}
    </item>`
    )
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <description>${SITE_DESCRIPTION}</description>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <language>en-US</language>
    ${rssItems}
  </channel>
</rss>`;

  const publicDir = path.join(__dirname, "../public");
  fs.writeFileSync(path.join(publicDir, "rss.xml"), rssFeed);
  console.log("RSS feed generated successfully!");
};

generateRSSFeed();
