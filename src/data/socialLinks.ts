// Unified social links data source
// This single source of truth is consumed by both the SocialMedia component (home/contact pages)
// and the Footer to guarantee consistency and eliminate divergence.

export type SocialLinkKind = "external" | "internal" | "email";

/** Cluster a link belongs to when the footer groups its icons. */
export type SocialLinkGroup = "code" | "social" | "connect";

export interface UnifiedSocialLink {
  key: string; // stable identifier (kebab / lowercase)
  label: string; // Accessible label / title
  href: string; // Full URL or path or mailto:
  kind: SocialLinkKind;
  primary?: boolean; // Optional prominence flag
  group: SocialLinkGroup; // Footer cluster this link is shown in
}

// Order defines visual order
export const socialLinks: UnifiedSocialLink[] = [
  {
    key: "github",
    group: "code",
    label: "GitHub",
    href: "https://github.com/vaporjawn",
    kind: "external",
    primary: true,
  },
  {
    key: "email",
    group: "connect",
    label: "Email",
    href: "mailto:victor.williams.dev@gmail.com",
    kind: "email",
  },
  {
    key: "resume",
    group: "connect",
    label: "Resume",
    href: "/resume",
    kind: "internal",
  },
  {
    key: "linkedin",
    group: "social",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/victorwilliams719/",
    kind: "external",
    primary: true,
  },
  {
    key: "x",
    group: "social",
    label: "Twitter / X",
    href: "https://twitter.com/vaporjawn",
    kind: "external",
  },
  {
    key: "bluesky",
    group: "social",
    label: "Bluesky",
    href: "https://bsky.app/profile/vaporjawn.bsky.social",
    kind: "external",
  },
  {
    key: "reddit",
    group: "social",
    label: "Reddit",
    href: "https://www.reddit.com/user/vaporjawn/",
    kind: "external",
  },
  {
    key: "threads",
    group: "social",
    label: "Threads",
    href: "https://www.threads.net/@vaporjawn",
    kind: "external",
  },
  {
    key: "npm",
    group: "code",
    label: "npm",
    href: "https://www.npmjs.com/~vaporjawn",
    kind: "external",
  },
  {
    key: "devpost",
    group: "code",
    label: "Devpost",
    href: "https://devpost.com/Vaporjawn?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav",
    kind: "external",
  },
  {
    key: "buymeacoffee",
    group: "connect",
    label: "Buy Me a Coffee",
    href: "https://buymeacoffee.com/vaporjawn",
    kind: "external",
  },
  {
    key: "calendly",
    group: "connect",
    label: "Calendly",
    href: "https://calendly.com/victor-williams-dev/introductory-call",
    kind: "external",
  },
];
