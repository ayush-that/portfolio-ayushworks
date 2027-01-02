import config from "~/config";

// Single source for the trust pages (/about, /contact, /privacy). Both the
// HTML pages and the text/markdown representations render from these strings.
export type TrustPage = { title: string; description: string; paragraphs: string[] };

export const bioParagraphs = [
  "Result-oriented Engineer who ships fast. I turn ideas into polished products and obsess over the details that make software feel right.",
  "I’ve worked on AI, inference, full-stack web and mobile apps at scale with TypeScript, Python, Go, Rust, C++, or whatever gets the job done.",
  "When I’m not shipping, I’m either exploring niche topics (that normies don’t care about), running, sleeping, or eating (no b*tches).",
  "Open to Work: Full-Time, Freelance, or Collabs. [Let’s talk.](https://cal.com/shydev)",
];

export const aboutPage: TrustPage = {
  title: "About",
  description: `Who ${config.authorName} (shydev) is: a result-oriented full-stack and AI engineer.`,
  paragraphs: [
    `I'm ${config.authorName}, known online as shydev, a full-stack and AI engineer in ${config.location.country}.`,
    ...bioParagraphs.slice(0, 2),
    "The track record: 69+ freelance products shipped to production, 15+ hackathon wins, one product sold (Trendscreener.ai), two startup internships, and two failed startups of my own that taught me more than any job could. I also write about engineering, AI, and self-hosting on [this site's blog](/blog), and I've built an audience of 42K+ followers across social platforms.",
    ...bioParagraphs.slice(2),
  ],
};

export const contactPage: TrustPage = {
  title: "Contact",
  description: `How to reach ${config.authorName} (shydev) for full-time roles, freelance work, or collaborations.`,
  paragraphs: [
    `The fastest way to reach me is email: [${config.social.email}](mailto:${config.social.email}). I read everything and reply to real messages, usually within a day. For calls, book a slot directly at [cal.com/shydev](https://cal.com/shydev).`,
    `I'm on [GitHub](${config.social.github}) as [ayush-that](${config.social.github}), on [Twitter/X](${config.social.twitter}) as [@shydev69](${config.social.twitter}), on [LinkedIn](${config.social.linkedin}), and on [YouTube](${config.social.youtube}). For quick questions, a Twitter DM works; for anything involving work, scope, or money, use email so there's a written record.`,
    "What to include if you're hiring or contracting: what you're building, the timeline, the budget or salary band, and what \"done\" looks like. I work async-first and communicate in writing, so a clear first message gets a clear first reply.",
    "I'm based in India (IST, UTC+5:30) and regularly work with teams in US and EU timezones. A machine-readable summary of my work lives at [llms.txt](/llms.txt).",
  ],
};

export const privacyPage: TrustPage = {
  title: "Privacy Policy",
  description: "What ayushworks.com collects (very little), how it's used, and who to contact.",
  paragraphs: [
    "This site is a personal portfolio and blog. It exists to show my work and writing, not to collect data. There are no ads, no third-party ad trackers, and no marketing cookies.",
    "What is collected: standard server logs at the edge (Cloudflare), which include IP address, user agent, and requested URL, used only for security and performance and retained per Cloudflare's defaults. This site does not run a view counter or a comment system.",
    "Embedded content (YouTube videos, tweets) is loaded from the respective platforms and is subject to their policies. The contact form, if you use it, is submitted to Web3Forms so the message can be emailed to me.",
    `If you email me or book a call, I keep that correspondence to reply to you and for my own records; I don't sell or share it. To ask about or request deletion of anything you've sent me, email ${config.social.email}.`,
    "This policy was last updated on 20 September 2026. If the site's behavior changes in a way that affects your privacy, this page changes with it.",
  ],
};

export const trustPages: Record<string, TrustPage> = {
  about: aboutPage,
  contact: contactPage,
  privacy: privacyPage,
};

export const developersPage: TrustPage = {
  title: `${config.brandName} developer resources`,
  description: `${config.brandName} is the public portfolio of ${config.authorName}. There is no public API or MCP server.`,
  paragraphs: [
    `${config.brandName} (${config.domainName}) is the public portfolio of ${config.authorName} (shydev). It is a website, not a product API.`,
    `There is no public MCP server, OpenAPI surface, or Markdown content-negotiation API. Use the HTML pages, the RSS feed at /feed.xml, and the sitemap at /sitemap.xml.`,
    `Contact for hiring or collaboration: ${config.social.email}. Person: ${config.authorName}. Brand: ${config.brandName}. Location: ${config.location.country}.`,
  ],
};
