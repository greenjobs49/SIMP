import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — Solar Is My Passion" },
      { name: "description", content: "Terms for Solar Is My Passion." },
      { property: "og:title", content: "Terms — Solar Is My Passion" },
      { property: "og:description", content: "Terms for Solar Is My Passion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Terms" />,
});
