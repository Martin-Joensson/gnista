import inspirationData from "../../data/mock-data.json";
import type { InspirationPost } from "../types/types";

export async function getInspirationPosts(): Promise<InspirationPost[]> {
  return inspirationData.inspirationPosts;
}

export async function getInspirationPostById(
  id: string,
): Promise<InspirationPost | undefined> {
  const posts = await getInspirationPosts();

  return posts.find((post) => post.id === id);
}