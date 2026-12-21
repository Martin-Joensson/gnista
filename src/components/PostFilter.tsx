import { useState } from "react";
import type { InspirationPost } from "../types/types";

interface PostFilterProps {
  posts: InspirationPost[];
  onFilterChange: (tags: string[], dateRange: string) => void;
}

function PostFilter({ posts, onFilterChange }: PostFilterProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
      const [dateRange, setDateRange] = useState("all");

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
    onFilterChange(updatedTags, dateRange);
  };
    
    
  const handleDateChange = (value: string) => {
    setDateRange(value);
    onFilterChange(selectedTags, value);
  };

  const clearFilters = () => {
    setSelectedTags([]);
    setDateRange("all");
    setSearchQuery("");
    onFilterChange([], "all");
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
            className="border rounded px-3 py-2 hover:bg-contrast"
          >
            Clear
          </button>
        )}
      </div>

      {/* Date filter */}
      <select
        value={dateRange}
        onChange={(e) => handleDateChange(e.target.value)}
        className="border rounded px-3 py-2"
      >
        <option value="all">Alla posts</option>
        <option value="7days">Senaste 7 dagarna</option>
        <option value="30days">Senaste 30 days</option>
        <option value="2months">Senaste 2 månaderna</option>
        <option value="6months">Senaste 6 månaderna</option>
        <option value="1year">Senaste year</option>
      </select>

      {/* Tag buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={clearFilters}
          className={
            selectedTags.length === 0
              ? "active border px-2 py-1 rounded hover:bg-contrast"
              : " px-2 py-1 rounded hover:bg-contrast"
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
                ? "active border px-2 py-1 rounded hover:bg-contrast"
                : " px-2 py-1 rounded hover:bg-contrast"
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
