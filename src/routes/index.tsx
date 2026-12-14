import { createFileRoute } from "@tanstack/react-router";
import { ChiChaLanding } from "@/components/chicha-landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ChiCha | Stablecoin Payment Infrastructure" },
      {
        name: "description",
        content: "Send, receive, and manage stablecoins with ChiCha’s non-custodial wallet.",
      },
      { property: "og:title", content: "ChiCha | Stablecoin Payment Infrastructure" },
      {
        property: "og:description",
        content: "Web3 payment infrastructure for real stablecoin payment activity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChiChaLanding,
});
