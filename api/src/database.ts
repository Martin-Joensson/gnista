import { PostType } from "./generated/prisma/enums";
import type { PostCreateInput } from "./generated/prisma/models";
import { prisma } from "./lib/prisma";

export async function createPosts(posts: PostCreateInput[]) {
  await prisma.$transaction(
    async (tx) => {
      for (const post of posts) {
        await tx.post.create({
          data: post,
          include: {
            user: true,
            tags: {
              include: {
                tag: true,
              },
            },
          },
        });
      }
    },
    { timeout: 30_000 },
  );
}

export async function createPost(post: PostCreateInput) {
  await prisma.post.create({
    data: post,
    include: {
      user: true,
      tags: {
        include: {
          tag: true,
        },
      },
    },
  });
}

export async function findCourses() {
  const courses = await prisma.post.findMany({
    where: { type: PostType.COURSE },
    include: {
      tags: { include: { tag: { select: { name: true } } } },
      course: { include: { courseDates: true } },
    },
  });
  return courses;
}

export async function findInspirations() {
  const inspirations = await prisma.post.findMany({
    where: { type: PostType.INSPIRATION },
    include: {
      tags: { include: { tag: { select: { name: true } } } },
    },
  });
  return inspirations;
}

export async function findPosts() {
  const posts = await prisma.post.findMany({
    include: {
      tags: { select: { tagName: true } },
      course: { include: { courseDates: true } },
      user: { select: { type: true } },
    },
  });
  const flattened = posts.map(({ tags, user, ...post }) => ({
    ...post,
    tags: tags.map((tag) => tag.tagName),
    sourceType: user.type,
  }));
  return flattened;
}

export async function findPostById(id: string) {
  const post = await prisma.post.findUnique({
    where: { id: id },
    include: {
      tags: { select: { tagName: true } },
      course: { include: { courseDates: true } },
      user: { select: { type: true } },
    },
  });
  const flattened = {
    ...post,
    tags: post?.tags.map((tag) => tag.tagName),
    sourceType: post?.user.type,
  };
  return flattened;
}

export async function findTags() {
  const tags = await prisma.tag.findMany();
  return tags;
}
