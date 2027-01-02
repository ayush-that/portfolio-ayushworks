import { posts } from "#site/content";
import config from "~/config";
import { getSEOTags, JsonLd } from "~/lib/seo";
import { sortPosts, toPostSummary } from "~/lib/utils";
import BlogPageClient from "./blog-page-client";

export const metadata: ReturnType<typeof getSEOTags> = getSEOTags({
  title: `Blog · ${config.authorName}`,
  description:
    "Posts on shipping software: self-hosting on a $2.5 VPS, Docker and Kubernetes, Next.js, Python, computer vision, and getting more out of AI coding tools.",
  canonicalUrlRelative: "/blog",
  keywords: [
    "developer blog",
    "self hosting",
    "VPS",
    "Docker",
    "Kubernetes",
    "Next.js",
    "Python",
    "AI coding tools",
    "shydev blog",
  ],
});

const BlogPage = () => {
  const sortedPosts = sortPosts(posts.filter((post) => post.published));

  return (
    <>
      <JsonLd
        id="json-ld-blog"
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `https://${config.domainName}/blog#blog`,
          url: `https://${config.domainName}/blog`,
          name: `Blog · ${config.authorName}`,
          inLanguage: "en",
          author: { "@type": "Person", "@id": `https://${config.domainName}/#person` },
          blogPost: sortedPosts.map((post) => ({
            "@type": "BlogPosting",
            "@id": `https://${config.domainName}/blog/${post.slugAsParams}#article`,
            url: `https://${config.domainName}/blog/${post.slugAsParams}`,
            headline: post.title,
            description: post.description,
            datePublished: post.date,
          })),
        }}
      />
      <BlogPageClient posts={sortedPosts.map(toPostSummary)} />
    </>
  );
};

export default BlogPage;
