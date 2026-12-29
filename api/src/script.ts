import { prisma } from "./lib/prisma";
import { createPosts } from "./database";
import { inspirationPosts } from "../../data/mock-data.json";
import type { PostCreateManyInput } from "./generated/prisma/models";
import { PostType, SourceType } from "./generated/prisma/enums";

async function main() {
  const posts: PostCreateManyInput[] = inspirationPosts.map((p) => {
    const sourceMap = new Map([
      ["user", SourceType.USER],
      ["gnista", SourceType.GNISTA],
    ]);
    const post = {
      ...p,
      type: PostType.INSPIRATION,
      sourceType: sourceMap.get(p.sourceType),
    };
    return post;
  });
  const create = createPosts(posts);
  console.log(create);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
