import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/components/HomePage.jsx";
const DESCRIPTION =
  "Training, jobs and practical guides for India’s solar professionals, businesses and homeowners.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Solar Is My Passion — solar training, jobs and guides for India" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Solar Is My Passion" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
  errorComponent: ({ error }) => (
    <p className="mx-auto max-w-5xl px-[5%] py-8">
      {error instanceof Error && error.message ? error.message : "This page could not be loaded."}
    </p>
  ),
  notFoundComponent: () => <p className="mx-auto max-w-5xl px-[5%] py-8">Page not found.</p>,
});
