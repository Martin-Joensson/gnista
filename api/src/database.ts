import type { InspirationCreateInput } from "./generated/prisma/models";
import { prisma } from "./lib/prisma";

export async function createInspiration(inspiration: InspirationCreateInput[]) {
  const createInspiration = await prisma.inspiration.createMany({
    data: inspiration,
  });
  return createInspiration;
}

export async function findInspiration() {
  const inspiration = await prisma.inspiration.findMany();
  return inspiration;
}

export async function findInspirationById(id: string) {
  const inspiration = await prisma.inspiration.findUnique({
    where: { id: id },
  });
  return inspiration;
}
