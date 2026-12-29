import { Link } from "@tanstack/react-router";
import { decodeEntities, mediaUrl, postPath } from "@/lib/content-rules";
import type { PostSummary } from "@/lib/content.server";

export function PostList({ items }: { items: PostSummary[] }) {
  if (items.length === 0) return <p className="text-muted-foreground">No articles yet.</p>;
  return (
    <ul className="grid list-none grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-6 p-0">
      {items.map((p) => (
        <li key={p.id}>
          <Link to="/$" params={{ _splat: postPath(p) }} className="no-underline">
            {p.featuredImage && (
              <img src={mediaUrl(p.featuredImage)} alt="" loading="lazy" className="aspect-3/2 w-full rounded-xl object-cover" />
            )}
            <h3 className="mt-2.5 mb-1 text-[1.05rem] font-bold">{decodeEntities(p.title)}</h3>
          </Link>
          {p.publishedAt && (
            <time className="text-sm" dateTime={p.publishedAt}>
              {new Date(p.publishedAt).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}
            </time>
          )}
        </li>
      ))}
    </ul>
  );
}
