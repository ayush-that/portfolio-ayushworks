import { Fragment } from "react";
import { CustomLink } from "~/components/mdx";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

const LinkedText = ({ text }: { text: string }) => {
  const nodes = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) {
      nodes.push(<Fragment key={`t${last}`}>{text.slice(last, index)}</Fragment>);
    }
    if (match[1] && match[2]) {
      nodes.push(
        <CustomLink key={`l${index}`} href={match[2]}>
          {match[1]}
        </CustomLink>,
      );
    } else {
      nodes.push(
        <CustomLink key={`l${index}`} href={`mailto:${match[0]}`}>
          {match[0]}
        </CustomLink>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) {
    nodes.push(<Fragment key={`t${last}`}>{text.slice(last)}</Fragment>);
  }
  return <>{nodes}</>;
};

export default LinkedText;
