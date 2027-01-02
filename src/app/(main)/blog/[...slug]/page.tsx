import { posts } from "#site/content";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXContent } from "~/components/mdx";
import { JsonSchemaLD, PostList, PostMetadata, TableOfContent } from "~/components/post";
import { getSEOTags } from "~/lib/seo";
import { typo } from "~/components/ui/typograpghy";
import { cn, sortPosts } from "~/lib/utils";
import config from "~/config";
import "~/styles/mdx.css";

interface BlogPostParams {
  params: Promise<{
    slug: string[];
  }>;
}

export const dynamicParams = false;

async function getPostFromParams(params: { slug: string[] }) {
  const slug = params?.slug?.join("/");
  const post = posts.find((post) => post.slugAsParams === slug);

  if (post === undefined || !post.published) {
    return notFound();
  }

  return post;
}

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return posts
    .filter((post) => post.published)
    .map((post) => ({ slug: post.slugAsParams.split("/") }));
}

export async function generateMetadata({ params }: BlogPostParams) {
  const resolvedParams = await params;
  const post = await getPostFromParams(resolvedParams);

  const url = `/blog/${post.slugAsParams}`;
  const title = post.seoTitle ?? post.title;
  // Most covers are AVIF, which link previews often cannot show, so serve a 1200x630 JPEG.
  const cover = `https://${config.domainName}/cdn-cgi/image/width=1200,height=630,fit=cover,format=jpeg/${post.cover}`;

  return getSEOTags({
    title,
    description: post.description,
    canonicalUrlRelative: url,
    ogImage: cover,
    extraTags: {
      openGraph: {
        title: post.title,
        description: post.description,
        url: `https://${config.domainName}${url}`,
        siteName: config.appTitle,
        images: [{ url: cover, width: 1200, height: 630, alt: post.title }],
        locale: "en_US",
        type: "article",
        publishedTime: post.date,
        modifiedTime: post.date,
        authors: [`https://${config.domainName}/`],
      },
    },
  });
}

export default async function BlogDetail({ params }: BlogPostParams) {
  const resolvedParams = await params;
  const post = await getPostFromParams(resolvedParams);

  // The next three older posts, wrapping to the newest, so every post gets linked.
  const published = sortPosts(posts.filter((p) => p.published));
  const index = published.indexOf(post);
  const morePosts = [1, 2, 3].map((step) => published[(index + step) % published.length]);

  return (
    <>
      <JsonSchemaLD post={post} />
      <article className="w-full">
        <div className="mb-6 mt-2 space-y-6">
          <PostMetadata isDetailPage title={post.title} metadata={post.metadata} date={post.date} />

          <TableOfContent toc={post.toc} />

          <div className="relative aspect-video">
            <Image
              src={post.cover}
              alt={post.title}
              priority
              fill
              quality={95}
              className="size-full rounded-md object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>

        <main id="main-content" className={cn("mdx-content prose max-w-none")}>
          <MDXContent code={post.body} />
        </main>
      </article>

      <aside className="pt-6">
        <h2 className={typo({ variant: "h2" })}>More posts</h2>
        <PostList posts={morePosts} layout="single" eager={false} />
      </aside>
    </>
  );
}
