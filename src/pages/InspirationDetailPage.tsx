import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { InspirationPost } from "../types/types";

export const InspirationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState<InspirationPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/inspiration/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data: { inspiration: InspirationPost }) =>
        setPost(data.inspiration),
      )
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!post) return <p>Post not found.</p>;

  const sourceStyles =
    post.sourceType === "gnista"
      ? "bg-gnista-orange text-near-white"
      : "bg-gnista-blue text-near-white";

  return (
    <article className="relative flex flex-col gap-3 p-4">
      {/* Back button */}
      <button
        onClick={() => navigate("/inspiration")}
        className="self-start flex items-center gap-2 px-4 py-2 rounded-full border border-contrast hover:bg-surface transition-colors"
        aria-label="Tillbaka"
      >
        <span aria-hidden="true">←</span>
        Tillbaka
      </button>

      <div className="relative">
        {post.imageUrl && (
          <img
            className="max-h-50 w-full object-cover rounded-xl border-contrast border"
            src={post.imageUrl}
            alt={post.title}
          />
        )}

        <p
          className={`absolute font-heading-1 uppercase top-0 right-0 text-fluid-xl p-5 rounded-l-full flex items-center justify-center ${sourceStyles}`}
        >
          Källa: {post.sourceType}
        </p>
      </div>

      <h1 className="my-4 font-heading-1 text-fluid-4xl text-text">
        {post.title}
      </h1>

      <div className="flex gap-2 justify-between">
        <p className="text-fluid-sm text-contrast">Användare: {post.userId}</p>

        <p className="text-fluid-sm text-contrast">
          Skapad: {new Date(post.createdAt).toLocaleDateString("sv-SE")}
        </p>

        {post.editedAt && (
          <p className="text-fluid-sm text-contrast">
            Ändrad: {new Date(post.editedAt).toLocaleDateString("sv-SE")}
          </p>
        )}
      </div>

      {post.content && <p>{post.content}</p>}

      <div className="flex flex-wrap gap-1">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-2xl border border-contrast bg-near-black px-3 py-1 text-center text-fluid-sm uppercase text-near-white"
          >
            {tag}
          </span>
        ))}
      </div>

      {post.externalUrl && (
        <a
          href={post.externalUrl}
          target="_blank"
          rel="noreferrer"
          className="link self-end p-2 font-heading-1 text-sm text-contrast"
        >
          External Link
        </a>
      )}
    </article>
  );
};
