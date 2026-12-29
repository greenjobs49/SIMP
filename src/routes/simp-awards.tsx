import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/simp-awards")({
  head: () => ({
    meta: [
      { title: "SIMP Awards — Solar Is My Passion" },
      { name: "description", content: "SIMP Awards from Solar Is My Passion." },
      { property: "og:title", content: "SIMP Awards — Solar Is My Passion" },
      { property: "og:description", content: "SIMP Awards from Solar Is My Passion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="SIMP Awards" />,
});
