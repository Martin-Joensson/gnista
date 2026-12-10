import type { InspirationPost } from "../types/types";

interface InspirationViewCardsProps {
  posts: InspirationPost[];
}

export default function InspirationViewCards({
  posts,
}: InspirationViewCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-4 m-4">
      {posts.map((post) => (
        <Card key={post.id} post={post} />
      ))}
    </section>
  );
}

interface CardProps {
  post: InspirationPost;
}

function Card({ post }: CardProps) {
  const { title, content, imageUrl, externalUrl, tags } = post;
  return (
    <article className="@container flex flex-col">
      <div className="relative -top-8 flex flex-col justify-start | bg-surface border border-contrast rounded-3xl | has-[.main-link:hover]:outline-2 has-[.main-link:focus-visible]:outline-2">
        <header className="relative flex items-end">
          <div
            className={`${imageUrl ? "absolute" : "relative"} w-full bg-linear-to-t from-black ${!content && !externalUrl && "rounded-b-3xl"}`}
          >
            <h2
              className={`font-heading-1 text-fluid-5xl z-10 p-4 mbe-1.5 border-be-2 border-gnista-orange ${!content && !externalUrl && "rounded-b-2xl"}`}
            >
              {title}
            </h2>
          </div>

          {imageUrl && (
            <img
              src={imageUrl}
              loading="lazy"
              className={`relative w-full h-full object-cover order-first z-0 rounded-t-3xl ${!content && !externalUrl && "rounded-b-3xl"}`}
            />
          )}
        </header>

        {content && (
          <p className="text-fluid-md text-near-black px-fluid-xl py-8">
            {content}
          </p>
        )}

        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            className="link font-heading-1 text-sm text-contrast inline-fit self-end px-4 py-2 z-20"
          >
            External Link →
          </a>
        )}

        <a
          href={"#"}
          className="main-link after:absolute after:inset-0 focus-visible:outline-0 z-10"
        ></a>
      </div>

      <div className="order-first flex gap-1 justify-end items-end mx-4 z-10">
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex flex-col justify-center block-full bg-near-black border border-contrast rounded-2xl"
          >
            <div className="font-heading-1 writing-sideways-lr text-sm text-near-white text-center inline-min px-4 py-1">
              {tag}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
