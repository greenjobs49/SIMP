import { createFileRoute, Link } from "@tanstack/react-router";
import { pill } from "@/lib/content-rules";

const DESCRIPTION =
  "A place for India’s solar professionals, businesses and homeowners to connect and learn together.";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — Solar Is My Passion" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Community — Solar Is My Passion" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Community,
});

function Community() {
  return (
    <section className="mx-auto max-w-4xl px-[5%] py-24 text-center">
      <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
        Community
      </p>
      <h1 className="mb-5 text-4xl font-extrabold sm:text-5xl">India’s solar community</h1>
      <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
        This community space is coming soon. It will bring solar professionals, businesses and
        homeowners together to share practical knowledge and opportunities.
      </p>
      <Link to="/$" params={{ _splat: "contact-us" }} className={pill}>
        Contact us
      </Link>
    </section>
  );
}
