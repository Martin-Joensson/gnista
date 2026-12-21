import { useState } from "react";
import { MasonryGrid } from "../components/MasonaryGrid";
import data from "../../data/mock-data.json";
import PostFilter from "../components/PostFilter";
import type { InspirationPost } from "../types/types";

export const InspirationPage = () => {
  const posts: InspirationPost[] = data.inspirationPosts;

  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState("all");

  const handleFilterChange = (tags: string[], range: string) => {
    setSelectedTags(tags);
    setDateRange(range);
  };

  const filteredPosts = posts.filter((post) => {
    // Tag filtering
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => post.tags.includes(tag));

    // Date filtering
    const now = new Date();
    const createdDate = new Date(post.createdAt);

    const dateRanges: Record<string, number> = {
      "7days": 7,
      "30days": 30,
      "2months": 60,
      "6months": 180,
      "1year": 365,
    };

    const days = dateRanges[dateRange];

    const matchesDate =
      !days ||
      (createdDate >= new Date(now.getTime() - days * 24 * 60 * 60 * 1000) &&
        createdDate <= now);

    return matchesTags && matchesDate;
  });

  return (
    <>
      <PostFilter posts={posts} onFilterChange={handleFilterChange} />
      <p className="text-sm text-gray-500 my-3">
        Showing {filteredPosts.length} of {posts.length} posts
      </p>
      <MasonryGrid posts={filteredPosts} />
    </>
  );
};
