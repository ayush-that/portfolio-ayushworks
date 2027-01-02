import React, { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ClassValue } from "clsx";
import { cn } from "~/lib/utils";
import { buttonVariants } from "../ui/button";
import config from "~/config";

const SITE_ORIGIN = `https://${config.domainName}`;

const CustomLink = ({
  href,
  children,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: ClassValue;
} & AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const path = href.startsWith(SITE_ORIGIN) ? href.slice(SITE_ORIGIN.length) || "/" : href;
  const isInternalLink = path.startsWith("/");
  // next/link cannot open static files such as /resume.pdf or /feed.xml.
  const isPlainLink = href.startsWith("mailto:") || (isInternalLink && /\.\w+$/.test(path));

  const linkVariant = buttonVariants({
    variant: "link",
    className: cn("!p-0 h-full !inline-block !whitespace-normal !text-base !text-ring", className),
  });

  if (isPlainLink) {
    return (
      <a className={linkVariant} href={path} {...rest}>
        {children}
      </a>
    );
  }

  if (isInternalLink) {
    return (
      <Link className={linkVariant} href={path} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a target="_blank" rel="external" className={linkVariant} href={href} {...rest}>
      {children}
    </a>
  );
};

export default CustomLink;
