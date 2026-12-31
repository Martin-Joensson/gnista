import { prisma } from "./lib/prisma";
import { createPosts } from "./database";
import { inspirationPosts } from "../../data/mock-data.json";
import type { PostCreateInput } from "./generated/prisma/models";
import { PostType, SourceType } from "./generated/prisma/enums";

async function main() {
  // const uniqueIds = new Set(inspirationPosts.map((p) => p.userId));
  // const names = ["Alice", "Bob", "Charley", "Del", "Eve"];
  // const users = Array.from(uniqueIds).map((id, index) => {
  //   return { id: id, name: names[index], email: `${names[index]}@mail.com` };
  // });

  // const createUsers = await prisma.user.createMany({ data: users });
  // console.log(createUsers);
  const posts: PostCreateInput[] = inspirationPosts.map((p) => {
    const sourceMap = new Map([
      ["user", SourceType.USER],
      ["gnista", SourceType.GNISTA],
    ]);
    const { tags, userId, ...r } = p;
    const post = {
      ...r,
      user: { connect: { id: userId } },
      tags: {
        create: tags.map((tag) => {
          return {
            tag: {
              connectOrCreate: {
                where: { name: tag },
                create: { name: tag, score: 1 },
              },
            },
          };
        }),
      },
      type: PostType.INSPIRATION,
      sourceType: sourceMap.get(p.sourceType),
    };
    return post;
  });
  await createPosts(posts);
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
