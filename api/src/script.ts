import { prisma } from "./lib/prisma";
import { createInspiration } from "./database";
import { inspirationPosts } from "../../data/mock-data.json";

async function main() {
  const create = createInspiration(inspirationPosts);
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
