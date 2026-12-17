import { useState } from "react";
import type { InspirationPost } from "../types/types";

interface PostFilterProps {
  posts: InspirationPost[];
  onFilterChange: (tags: string[]) => void;
}

function PostFilter({ posts, onFilterChange }: PostFilterProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = [...new Set(posts.flatMap((post) => post.tags))];

  const toggleTag = (tag: string) => {
    const updatedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];

    setSelectedTags(updatedTags);
    onFilterChange(updatedTags);
  };

  const clearFilters = () => {
    setSelectedTags([]);
    onFilterChange([]);
  };

  return (
    <div className="tag-filters flex gap-2 flex-wrap">
      <button
        onClick={clearFilters}
        className={selectedTags.length === 0 ? "active border px-2 py-1" : ""}
      >
        All
      </button>

      {allTags.map((tag) => (
        <button
          key={tag}
          onClick={() => toggleTag(tag)}
          className={
            selectedTags.includes(tag) ? "active border px-2 py-1" : ""
          }
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

export default PostFilter;
