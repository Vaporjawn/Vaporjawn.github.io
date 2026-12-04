import type { DevpostProject } from "./DevpostProject";
import { parseDevpostCount } from "./parseDevpostCount";
import { BASE_URL } from "./BASE_URL";

/**
 * Parse Devpost profile HTML into structured projects.
 * We search for anchors with href starting /software/ and derive metadata
 * from nearby DOM context. This function executes on a detached DOM (DOMParser).
 */
export const parseDevpostProjects = (html: string): DevpostProject[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const anchors = Array.from(doc.querySelectorAll<HTMLAnchorElement>("a[href^='/software/']"));

  const seen = new Set<string>();
  const projects: DevpostProject[] = [];

  for (const a of anchors) {
  const href = a.getAttribute("href");
    if (!href) continue;
    // Exclude non-project software routes if any appear
    const match = /^\/software\/([a-z0-9-]+)/i.exec(href);
    if (!match) continue;
    const slug = match[1].toLowerCase();
    if (seen.has(slug)) continue;
    seen.add(slug);

    // Title: prefer anchor text trimmed
    const title = a.textContent?.trim() || slug;

    // Look upward for a containing card element - heuristic
  const card = a.closest("div, li, article");

    // Summary: first paragraph or brief text node inside card
    let summary: string | undefined;
    if (card) {
      // try paragraphs
  const p = card.querySelector("p");
      if (p) {
        const txt = p.textContent?.trim();
        if (txt && txt.length > 15) summary = txt.slice(0, 300);
      }
    }

    // Likes & comments: search immediate text around anchor and card for symbols ♥ and 💬
    let likes: number | undefined;
    let comments: number | undefined;
  const contextText = (card?.textContent || a.parentElement?.textContent || "").replace(/\s+/g, " ");
    // Patterns like "♥ 12" or "12 ♥"
    const heartMatch = contextText.match(/(?:♥|❤)\s*(\d{1,5})| (\d{1,5})\s*(?:♥|❤)/);
    if (heartMatch) likes = parseDevpostCount(heartMatch[1] || heartMatch[2]);
    const commentMatch = contextText.match(/💬\s*(\d{1,5})| (\d{1,5})\s*💬/);
    if (commentMatch) comments = parseDevpostCount(commentMatch[1] || commentMatch[2]);

    // Badges / awards: look for elements with class containing 'badge' or text containing 'Winner'
    const badges: string[] = [];
    if (card) {
  const badgeEls = card.querySelectorAll("[class*='badge'], .award, .prize, .winner");
      badgeEls.forEach(b => {
        const txt = b.textContent?.trim();
        if (txt && txt.length <= 80 && !badges.includes(txt)) badges.push(txt);
      });
      // textual heuristics
      const cardTextLower = card.textContent?.toLowerCase() || "";
      if (cardTextLower.includes("winner") && !badges.some(b => /winner/i.test(b))) {
        badges.push("Winner");
      }
    }

    // Tags: naive approach - spans or anchors with class containing 'tag'
    const tags: string[] = [];
    if (card) {
      card.querySelectorAll("[class*='tag']").forEach(t => {
        const txt = t.textContent?.trim();
        if (txt && txt.length <= 30 && !tags.includes(txt)) tags.push(txt);
      });
    }

    const project: DevpostProject = {
      id: slug,
      title,
      summary,
      projectUrl: `${BASE_URL}/software/${slug}`,
      likes,
      comments,
      badges: badges.length ? badges : undefined,
      tags: tags.length ? tags : undefined,
    };
    projects.push(project);
  }

  return projects;
};
