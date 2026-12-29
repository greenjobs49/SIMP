import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, redirect, type ErrorComponentProps } from "@tanstack/react-router";
import { decodeEntities, mediaUrl, pill } from "@/lib/content-rules";
import { pageQuery } from "@/lib/queries";

export const Route = createFileRoute("/$")({
  loader: async ({ context, params }) => {
    const result = await context.queryClient.ensureQueryData(pageQuery(params._splat ?? ""));
    if (result.kind === "redirect") throw redirect({ href: result.to, statusCode: result.code });
    if (result.kind === "missing") throw notFound();
    return result.doc;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Page not found — Solar Is My Passion" }, { name: "robots", content: "noindex" }] };
    // Search titles copied from WordPress can still hold %%placeholders%%
    const seoTitle = loaderData.seoTitle && !loaderData.seoTitle.includes("%%") ? loaderData.seoTitle : "";
    const title = decodeEntities(seoTitle || loaderData.title) || "Solar Is My Passion";
    const description = decodeEntities(loaderData.seoDescription || loaderData.excerpt || "").slice(0, 300);
    const image = loaderData.featuredImage ? mediaUrl(loaderData.featuredImage) : "";
    return {
      meta: [
        { title },
        ...(description ? [{ name: "description", content: description }, { property: "og:description", content: description }] : []),
        { property: "og:title", content: title },
        { property: "og:type", content: loaderData.type === "post" ? "article" : "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image.startsWith("https://") ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
    };
  },
  component: Content,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="mx-auto max-w-5xl px-[5%] py-8">{error instanceof Error && error.message ? error.message : "This page could not be loaded."}</p>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-5xl px-[5%] py-16 text-center">
      <h1 className="mb-4 text-4xl font-extrabold">Page not found</h1>
      <p className="mb-6">This page doesn't exist or has been moved.</p>
      <Link to="/" className={pill}>
        Go home
      </Link>
    </div>
  ),
});

function Content() {
  const { _splat } = Route.useParams();
  const { data } = useSuspenseQuery(pageQuery(_splat ?? ""));
  if (data.kind !== "content") return null;
  return (
    <div className="mx-auto max-w-5xl px-[5%] py-8">
      <article className="mx-auto max-w-[45rem]">
        <h1 className="mb-6 text-4xl font-extrabold">{decodeEntities(data.doc.title)}</h1>
        {/* Cleaned on the server before it is sent */}
        <div className="article-body" dangerouslySetInnerHTML={{ __html: data.doc.html }} />
      </article>
    </div>
  );
}
