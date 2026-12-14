import { createFileRoute } from "@tanstack/react-router";
import { ChiChaLanding } from "@/components/chicha-landing";

const title = "Chicha";
const description = "Your personal AI assistant for managing your crypto.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: ChiChaLanding,
});
