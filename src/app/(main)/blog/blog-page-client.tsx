"use client";

import { PostList } from "~/components/post";
import SearchInput from "~/components/search-input";
import { typo } from "~/components/ui/typograpghy";
import { useMemo, useState } from "react";
import type { PostSummary } from "~/lib/utils";

interface BlogPageClientProps {
  posts: PostSummary[];
}

export default function BlogPageClient({ posts }: BlogPageClientProps) {
  const [search, setSearch] = useState("");

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter((post) => post.title.toLowerCase().includes(term));
  }, [posts, search]);

  return (
    <div className="mt-8!">
      <div className="flex flex-col flex-wrap justify-between gap-4 sm:flex-row sm:items-start">
        <h1 className={typo({ variant: "h1" })}>All Publications</h1>
        <SearchInput placeholder="Search posts..." onSearch={setSearch} />
      </div>

      <main id="main-content">
        <PostList posts={filteredPosts} />
      </main>
    </div>
  );
}
