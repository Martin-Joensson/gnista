import { useState } from "react";
import type { InspirationPost } from "../types/types";

interface PostFilterProps {
  posts: InspirationPost[];
  onFilterChange: (tags: string[]) => void;
}

function PostFilter({ posts, onFilterChange }: PostFilterProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const allTags = [...new Set(posts.flatMap((post) => post.tags))];

  // Filter tags based on search input
  const filteredTags = allTags.filter((tag) =>
    tag.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
    <div className="tag-filters flex flex-col gap-3">
      {/* Search input */}
      <div className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Search tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded px-3 py-2 w-full"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="border rounded px-3 py-2 hover:bg-gray-100"
          >
            Clear
          </button>
        )}
      </div>

      {/* Tag buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={clearFilters}
          className={
            selectedTags.length === 0
              ? "active border px-2 py-1 rounded"
              : " px-2 py-1 rounded"
          }
        >
          All
        </button>

        {filteredTags.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={
              selectedTags.includes(tag)
                ? "active border px-2 py-1 rounded"
                : " px-2 py-1 rounded"
            }
          >
            {tag}
          </button>
        ))}

        {filteredTags.length === 0 && (
          <p className="text-gray-500 text-sm">No tags found.</p>
        )}
      </div>
    </div>
  );
}

export default PostFilter;
