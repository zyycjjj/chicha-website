import { createFileRoute } from "@tanstack/react-router";
import { ChiChaLanding } from "@/components/chicha-landing";

const title = "Chicha | Personal AI Crypto Assistant";
const description =
  "Chicha is your personal AI assistant for managing your crypto. Whether you want to trade, send, make payments, or explore DeFi, you can rely on Chicha to handle it all for you.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChiChaLanding,
});
