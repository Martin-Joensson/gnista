import { Link } from "react-router";
import type { InspirationPost } from "../types/types";

interface CardProps {
  post: InspirationPost;
  onTagClick: (tag: string) => void;
}

const fallbackBackgrounds = [
  "linear-gradient(135deg, #E8A87C, #B86B55)",
  "linear-gradient(135deg, #8DAA91, #435E50)",
  "linear-gradient(135deg, #D6B5A8, #A47782)",
  "linear-gradient(135deg, #E6C77A, #B77B45)",
  "linear-gradient(135deg, #9BAEC8, #586D91)",
];

const getFallbackBackground = (id: string) => {
  const hash = [...id].reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return fallbackBackgrounds[hash % fallbackBackgrounds.length];
};

const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString("sv-SE");
};

export const Card = ({ post, onTagClick }: CardProps) => {
  const {
    id,
    title,
    content,
    imageUrl,
    externalUrl,
    tags,
    createdAt,
    editedAt,
  } = post;

  const fallbackBackground = getFallbackBackground(id);

  return (
    <Link to={`/inspirations/${id}`} aria-label={`View ${title}`}>
      <article className="@container">
        <div className="overflow-hidden hover:translate-x-1 hover:translate-y-1 transition-all duration-200 hover:border-pop rounded-2xl border border-contrast bg-surface">
          <header
            className="relative flex min-h-60 flex-col h-full justify-between overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{
              background: !imageUrl ? fallbackBackground : undefined,
            }}
          >
            {/* Lazy-loaded image */}
            {imageUrl && (
              <img
                src={imageUrl}
                alt={title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col justify-between min-h-60">
              {/* Tags */}
              <div className="flex flex-wrap gap-1 p-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onTagClick(tag);
                    }}
                    className="relative z-20 rounded-2xl border border-contrast bg-near-black px-3 py-1 text-center text-fluid-sm uppercase text-near-white hover:bg-contrast transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Title */}
              <h2 className="p-4 font-heading-1 text-fluid-4xl text-near-white">
                {title}
              </h2>
            </div>
            <div className="flex justify-between text-fluid-sm text-accent pb-2 px-4">
              {createdAt && <p>Skapad: {formatDate(createdAt)}</p>}
              {editedAt && <p> Ändrad:{formatDate(editedAt)}</p>}
            </div>
            <hr className="w-full mb-3 border-2 border-gnista-orange" />
          </header>

          {/* Content section */}
          {(content || externalUrl) && (
            <div className="flex flex-col gap-4 p-4">
              {content && <p className="text-fluid-md text-text">{content}</p>}

              {externalUrl && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(externalUrl, "_blank", "noopener,noreferrer");
                  }}
                  className="link self-end p-2 font-heading-1 text-sm text-contrast"
                >
                  External Link →
                </button>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
};
