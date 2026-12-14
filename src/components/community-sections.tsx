import { ArrowRight, Gift, Globe2, MessageSquareText, UsersRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { businessRoutes } from "@/config/routes";

const applicationDetails = [
  { icon: UsersRound, label: "Your social profiles or community channels" },
  { icon: Globe2, label: "Where your audience is based" },
  { icon: MessageSquareText, label: "A short introduction to you and your work" },
];

export function AmbassadorSection() {
  return (
    <section
      id="ambassador"
      aria-labelledby="ambassador-title"
      className="section-shell scroll-mt-18 border-t border-border/60"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div>
          <h2 id="ambassador-title" className="section-title text-balance">
            Become a Chicha <span className="text-gradient">Ambassador.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-8 text-muted-foreground">
            Do you create crypto content or run a community? Share how you would introduce Chicha to
            your audience.
          </p>
          <Button variant="hero" size="lg" className="mt-8" asChild>
            <a href={businessRoutes.app.ambassador}>
              Apply now <ArrowRight />
            </a>
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">
            Sign in with your Chicha account to apply.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card/50 p-6 sm:p-9">
          <h3 className="text-xl font-semibold">What you’ll need</h3>
          <ul className="mt-6 space-y-5">
            {applicationDetails.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function RewardSection() {
  return (
    <section
      id="reward"
      aria-labelledby="reward-title"
      className="scroll-mt-18 border-t border-border/60"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-5 px-5 py-12 sm:px-8 lg:px-10">
        <Gift className="size-8 text-cyan" aria-hidden="true" />
        <h2 id="reward-title" className="text-3xl font-semibold">
          Reward
        </h2>
        <p className="rounded-full border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground sm:ml-auto">
          Coming soon
        </p>
      </div>
    </section>
  );
}
