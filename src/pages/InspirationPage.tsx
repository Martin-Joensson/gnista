import { MasonryGrid } from "../components/MasonaryGrid";
import data from "../../data/mock-data.json";

export const InspirationPage = () => {
  const posts = data.inspirationPosts;
  return (
    <>
      <MasonryGrid posts={posts} />
    </>
  );
};
