import { useState } from "react";
import { MasonryGrid } from "../components/MasonaryGrid";
import data from "../../data/mock-data.json";
import PostFilter from "../components/PostFilter";
import type { InspirationPost } from "../types/types";

export const InspirationPage = () => {
  const posts: InspirationPost[] = data.inspirationPosts;

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const filteredPosts = posts.filter(
    (post) =>
      selectedTags.length === 0 ||
      selectedTags.some((tag) => post.tags.includes(tag)),
  );

  return (
    <>
      <PostFilter posts={posts} onFilterChange={setSelectedTags} />

      <MasonryGrid posts={filteredPosts} />
    </>
  );
};
