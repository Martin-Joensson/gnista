import type { InspirationPost } from "../types/types";

interface InspirationViewCardsProps {
  posts: InspirationPost[];
}

export default function InspirationViewCards({
  posts,
}: InspirationViewCardsProps) {
  return (
    <section className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {posts.map((post) => (
        <Card post={post} />
      ))}
    </section>
  );
}

interface CardProps {
  post: InspirationPost;
}

function Card({ post }: CardProps) {
  const { title, content, imageUrl, externalUrl, sourceType, tags } = post;
  return (
    <article className="has-[.main-link:hover]:outline-2 has-[.main-link:focus-visible]:outline-2">
      <a
        href={"#"}
        className="main-link after:absolute after:inset-0 focus-visible:outline-0"
      >
        <h2>{title}</h2>
      </a>
      <img src={imageUrl} loading="lazy" />
      <p>{content}</p>
      <a href={externalUrl} target="_blank" className="external-link"></a>
      <div className="tags">
        {tags.map((tag) => (
          <span>{tag}</span>
        ))}
      </div>
    </article>
  );
}
