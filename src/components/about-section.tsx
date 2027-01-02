import Image from "next/image";
import config from "~/config";
import { bioParagraphs } from "~/lib/site-copy";
import LinkedText from "./linked-text";
import { PageCopy, pageGridClass } from "./page-copy";
import { typo } from "./ui/typograpghy";

const codingImage = `${config.cdnUrl}/site/coding.webp?v=2`;

function getAge() {
  const birth = new Date("2005-03-20T00:00:00+05:30");
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

const AboutSection = () => {
  return (
    <section className={pageGridClass} aria-label="About">
      <PageCopy className="order-2 sm:order-1">
        <h1 className={typo({ variant: "h1" })}>{`Shydev, ${getAge()}`}</h1>
        {bioParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className={typo({ variant: "paragraph", font: "sans" })}>
            <LinkedText text={paragraph} />
          </p>
        ))}
      </PageCopy>

      <div className="relative order-1 block aspect-square sm:order-2 sm:hidden md:block md:self-center">
        <Image
          alt="Locked In"
          src={codingImage}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="size-full rounded-md object-cover shadow-md"
          priority
          fetchPriority="high"
        />
      </div>
    </section>
  );
};

export default AboutSection;
