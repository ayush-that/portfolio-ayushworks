import config from "~/config";
import { getSEOTags, JsonLd } from "~/lib/seo";
import { typo } from "~/components/ui/typograpghy";
import { CustomLink } from "~/components/mdx";
import { PageCopy, pageGridClass } from "~/components/page-copy";

const SITE_URL = `https://${config.domainName}`;
const title = "Hire a freelance full-stack and AI engineer in India";
const description = `${config.authorName} (shydev) is a freelance full-stack and AI engineer in India who takes products from idea to production. Services, shipped work, and how to start.`;

export const metadata: ReturnType<typeof getSEOTags> = getSEOTags({
  title: `${title} · ${config.authorName}`,
  description,
  canonicalUrlRelative: "/hire",
  keywords: [
    "freelance AI engineer India",
    "freelance full-stack developer India",
    "hire Next.js developer",
    "MVP developer for startups",
    config.authorName,
    "shydev",
  ],
});

const services = [
  "AI apps and agents: LLM features, inference, scraping and content pipelines.",
  "MVPs for founders: frontend, backend, database and deployment from one engineer.",
  "Web and mobile apps in TypeScript and Next.js.",
  "Backend and systems work in Go, Rust, Python and C++.",
  "Infrastructure: Docker, PostgreSQL, Cloudflare Workers and self-hosted servers.",
];

const work = [
  {
    href: "https://codejeet.com/",
    label: "CodeJeet",
    text: "system design and DSA platform with company-wise LeetCode questions. 500+ GitHub stars.",
  },
  {
    href: "https://ayush-that.github.io/sub-agents.directory/",
    label: "Sub-Agents Directory",
    text: "Claude Code sub-agent prompts and MCP servers, open source.",
  },
  {
    href: "https://github.com/ayush-that/jiang-clips",
    label: "Reels Farmer",
    text: "turns long videos into captioned vertical clips with Whisper.cpp, Gemini and Remotion. 300+ GitHub stars.",
  },
  {
    href: "https://trendscreener.ai/",
    label: "Trendscreener",
    text: "social media trend tracker, built and sold.",
  },
];

const openSource = [
  {
    href: "https://github.com/open-telemetry/opentelemetry-cpp/pull/4135",
    label: "OpenTelemetry C++",
    text: "the ProbabilitySampler.",
  },
  {
    href: "https://github.com/open-telemetry/opentelemetry-rust/pull/3718",
    label: "OpenTelemetry Rust",
    text: "the W3C random trace ID flag.",
  },
  {
    href: "https://github.com/swiftlang/sourcekit-lsp/pull/2680",
    label: "Swift SourceKit-LSP",
    text: "a code action that generates enum associated value accessors.",
  },
  {
    href: "https://github.com/vapor/vapor/pull/3516",
    label: "Vapor",
    text: "TLS certificate reloading.",
  },
];

const faqs = [
  {
    question: "Can one engineer build my whole product?",
    answer:
      "Yes, for an MVP or an early product. I handle the interface, backend, database, AI features and deployment myself, and I've shipped 69+ freelance products to production.",
  },
  {
    question: "How much does it cost?",
    answer:
      "MVPs start at $2,000. For a quote, email what you're building, the timeline and your budget, and I'll reply, usually within a day.",
  },
  {
    question: "Do you work with teams outside India?",
    answer:
      "Yes. I'm in India (IST, UTC+5:30) and regularly work with teams in US and EU timezones. I work async-first and communicate in writing.",
  },
  {
    question: "Are you open to full-time roles?",
    answer: "Yes. I'm open to full-time roles, freelance contracts and collaborations.",
  },
];

const paragraph = typo({ variant: "paragraph", font: "sans" });
const list = "list-disc space-y-2 pl-5 text-muted-foreground";

const LinkList = ({ items }: { items: typeof work }) => (
  <ul className={list}>
    {items.map(({ href, label, text }) => (
      <li key={href}>
        <CustomLink href={href}>{label}</CustomLink>: {text}
      </li>
    ))}
  </ul>
);

const HirePage = () => (
  <>
    <JsonLd
      id="json-ld-hire"
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${SITE_URL}/hire#service`,
            url: `${SITE_URL}/hire`,
            name: title,
            description,
            serviceType: "Full-stack and AI engineering",
            areaServed: "Worldwide",
            provider: { "@id": `${SITE_URL}/#person` },
            offers: {
              "@type": "Offer",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: 2000,
                priceCurrency: "USD",
              },
            },
          },
          {
            "@type": "FAQPage",
            "@id": `${SITE_URL}/hire#faq`,
            mainEntity: faqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ],
      }}
    />
    <main id="main-content" className={`mt-8! ${pageGridClass}`}>
      <PageCopy>
        <h1 className={typo({ variant: "h1" })}>{title}</h1>
        <p className={paragraph}>
          {`I’m ${config.authorName} (shydev), a freelance full-stack and AI engineer based in India, working remotely with startups and founders worldwide. I take products from idea to production on my own: 69+ freelance products shipped, 15+ hackathon wins and one product sold.`}
        </p>
        <p className={paragraph}>
          {"To start, "}
          <CustomLink href={`mailto:${config.social.email}`}>email me</CustomLink>
          {" or "}
          <CustomLink href="https://cal.com/shydev">book a call</CustomLink>
          {". The full work history is in my "}
          <CustomLink href="https://ayushworks.com/resume.pdf">resume</CustomLink>.
        </p>

        <h2 className={typo({ variant: "h2" })}>What I build</h2>
        <ul className={list}>
          {services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>

        <h2 className={typo({ variant: "h2" })}>Shipped work</h2>
        <LinkList items={work} />
        <p className={paragraph}>
          {"See "}
          <CustomLink href="/projects">all projects</CustomLink>.
        </p>

        <h2 className={typo({ variant: "h2" })}>Merged open source</h2>
        <LinkList items={openSource} />

        <h2 className={typo({ variant: "h2" })}>Questions</h2>
        {faqs.map(({ question, answer }) => (
          <section key={question} className="space-y-1">
            <h3 className="font-medium">{question}</h3>
            <p className={paragraph}>{answer}</p>
          </section>
        ))}
      </PageCopy>
    </main>
  </>
);

export default HirePage;
