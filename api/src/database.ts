import { PostType } from "./generated/prisma/enums";
import type { PostCreateManyInput } from "./generated/prisma/models";
import { prisma } from "./lib/prisma";

export async function createPosts(posts: PostCreateManyInput[]) {
  const createPosts = await prisma.post.createMany({
    data: posts,
  });
  return createPosts;
}

export async function findCourses() {
  const courses = await prisma.post.findMany({
    where: { type: PostType.COURSE },
    include: {
      tags: true,
      course: { include: { courseDates: true } },
    },
  });
  return courses;
}

export async function findInspirations() {
  const inspirations = await prisma.post.findMany({
    where: { type: PostType.INSPIRATION },
    include: { tags: true },
  });
  return inspirations;
}

export async function findPosts() {
  const posts = await prisma.post.findMany({
    include: { tags: true, course: true },
  });
  return posts;
}

export async function findPostById(id: string) {
  const post = await prisma.post.findUnique({
    where: { id: id },
    include: {
      tags: true,
      course: { include: { courseDates: true } },
    },
  });
  return post;
}

export async function findTags() {
  const tags = await prisma.tag.findMany();
  return tags;
}
