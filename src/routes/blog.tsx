import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { z } from "zod";
import { PostList } from "@/components/PostList";
import { pill } from "@/lib/content-rules";
import { postsQuery } from "@/lib/queries";

const DESCRIPTION = "Articles on solar subsidies, costs, products and careers in India from Solar Is My Passion.";

export const Route = createFileRoute("/blog")({
  validateSearch: z.object({ page: z.number().default(1).catch(1) }),
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(postsQuery(Math.max(Math.trunc(deps.page), 1), 12)),
  head: () => ({
    meta: [
      { title: "Blog — Solar Is My Passion" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Blog — Solar Is My Passion" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="mx-auto max-w-5xl px-[5%] py-8">{error instanceof Error && error.message ? error.message : "Could not load articles."}</p>
  ),
  notFoundComponent: () => <p className="mx-auto max-w-5xl px-[5%] py-8">Page not found.</p>,
});

function Blog() {
  const search = Route.useSearch();
  const page = Math.max(Math.trunc(search.page), 1);
  const { data } = useSuspenseQuery(postsQuery(page, 12));
  return (
    <div className="mx-auto max-w-5xl px-[5%] py-8">
      <h1 className="mb-6 text-4xl font-extrabold">Blog</h1>
      <PostList items={data.items} />
      <div className="mt-6 flex flex-wrap gap-2">
        {page > 1 && (
          <Link to="/blog" search={{ page: page - 1 }} className={pill}>
            Newer
          </Link>
        )}
        {page < data.pages && (
          <Link to="/blog" search={{ page: page + 1 }} className={pill}>
            Older
          </Link>
        )}
      </div>
    </div>
  );
}
