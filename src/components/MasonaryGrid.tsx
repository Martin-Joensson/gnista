import { Masonry } from "react-plock";
import type { InspirationPost } from "../types/types";
import { Card } from "./Card";

interface MasonryGridProps {
  posts: InspirationPost[];
  onTagClick: (tag: string) => void;
}
export function MasonryGrid({ posts, onTagClick }: MasonryGridProps) {
  return (
    <Masonry
      items={posts}
      config={{
        columns: [1, 2, 3, 4],
        gap: [24, 24, 24, 32],
        media: [640, 1024, 1280, 1600],
        useBalancedLayout: true,
      }}
      render={(post) => (
        <Card key={post.id} post={post} onTagClick={onTagClick} />
      )}
    />
  );
}
