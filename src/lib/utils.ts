import { Post } from "#site/content";
import { type ClassValue, clsx } from "clsx";

import { twMerge } from "tailwind-merge";
import config from "~/config";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(input: string | number): string {
  const date = new Date(input);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function sortPosts(posts: Array<Post>) {
  return posts.sort((a, b) => {
    if (a.date > b.date) return -1;
    if (a.date < b.date) return 1;
    return 0;
  });
}

// Client components get only these fields, so post bodies stay out of their payload.
export type PostSummary = Pick<
  Post,
  "slug" | "slugAsParams" | "title" | "description" | "cover" | "date" | "metadata"
>;

export const toPostSummary = ({
  slug,
  slugAsParams,
  title,
  description,
  cover,
  date,
  metadata,
}: Post): PostSummary => ({ slug, slugAsParams, title, description, cover, date, metadata });

export const BasePath = (path: string) => `https://${config.domainName}${path}`;
