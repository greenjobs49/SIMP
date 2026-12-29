import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund Policy — Solar Is My Passion" },
      { name: "description", content: "Refund Policy for Solar Is My Passion." },
      { property: "og:title", content: "Refund Policy — Solar Is My Passion" },
      { property: "og:description", content: "Refund Policy for Solar Is My Passion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Refund Policy" />,
});
