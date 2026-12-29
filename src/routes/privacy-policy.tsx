import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Solar Is My Passion" },
      { name: "description", content: "Privacy Policy for Solar Is My Passion." },
      { property: "og:title", content: "Privacy Policy — Solar Is My Passion" },
      { property: "og:description", content: "Privacy Policy for Solar Is My Passion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Privacy Policy" />,
});
