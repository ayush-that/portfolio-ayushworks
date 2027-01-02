import { notFound } from "next/navigation";
import config from "~/config";
import { getSEOTags } from "~/lib/seo";
import { trustPages } from "~/lib/site-copy";
import { typo } from "~/components/ui/typograpghy";
import LinkedText from "~/components/linked-text";
import { PageCopy, pageGridClass } from "~/components/page-copy";

type Props = { params: Promise<{ page: string }> };

export const generateStaticParams = () => Object.keys(trustPages).map((page) => ({ page }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const page = trustPages[(await params).page];
  if (!page) return {};
  return getSEOTags({
    title: `${page.title} · ${config.authorName}`,
    description: page.description,
    canonicalUrlRelative: `/${(await params).page}`,
  });
}

const TrustPage = async ({ params }: Props) => {
  const page = trustPages[(await params).page];
  if (!page) notFound();

  return (
    <main id="main-content" className={`mt-8! ${pageGridClass}`}>
      <PageCopy>
        <h1 className={typo({ variant: "h1" })}>{page.title}</h1>
        {page.paragraphs.map((paragraph, i) => (
          <p key={i} className={typo({ variant: "paragraph", font: "sans" })}>
            <LinkedText text={paragraph} />
          </p>
        ))}
      </PageCopy>
    </main>
  );
};

export default TrustPage;
