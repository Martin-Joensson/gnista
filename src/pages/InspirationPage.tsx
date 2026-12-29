import { useEffect, useState } from "react";
import { MasonryGrid } from "../components/MasonaryGrid";
import PostFilter from "../components/PostFilter";
import type { InspirationPost } from "../types/types";

export const InspirationPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("/api/inspiration")
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data: { inspiration: InspirationPost[] }) =>
        setPosts(data.inspiration),
      )
      .catch(console.error);
  }, []);

  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState("all");

  const handleFilterChange = (tags: string[], range: string) => {
    setSelectedTags(tags);
    setDateRange(range);
  };

  const handleTagClick = (tag: string) => {
    const updatedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];

    setSelectedTags(updatedTags);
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
      <PostFilter
        posts={posts}
        selectedTags={selectedTags}
        onFilterChange={handleFilterChange}
      />
      <p className="text-sm text-contrast my-3">
        Visar {filteredPosts.length} av {posts.length}
      </p>
      <MasonryGrid posts={filteredPosts} onTagClick={handleTagClick} />
    </>
  );
};
