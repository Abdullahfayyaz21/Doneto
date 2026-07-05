import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Users, TrendingUp, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { StatCard } from "@/components/stat-card";
import { FundraiserCard } from "@/components/fundraiser-card";
import { NGOCard } from "@/components/ngo-card";
import { Button } from "@/components/ui/button";
import { fundraisers, ngos, platformStats, formatCurrency, formatNumber } from "@/lib/data";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  const featured = fundraisers.slice(0, 6);
  const featuredNgos = ngos.slice(0, 4);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              <span>Trusted by 342 verified NGOs worldwide</span>
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Support causes that matter.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Connect with trusted NGOs and individuals raising funds for meaningful causes.
              Every donation is transparent, every campaign is verified.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/fundraisers">
                  Explore fundraisers <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/signup">Register</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-4 px-6 py-10 md:grid-cols-4">
          <StatCard
            label="Total campaigns"
            value={formatNumber(platformStats.totalCampaigns)}
            icon={TrendingUp}
          />
          <StatCard
            label="Verified NGOs"
            value={formatNumber(platformStats.verifiedNgos)}
            icon={ShieldCheck}
          />
          <StatCard
            label="Total raised"
            value={formatCurrency(platformStats.totalRaised)}
            icon={TrendingUp}
          />
          <StatCard
            label="Active donors"
            value={formatNumber(platformStats.activeDonors)}
            icon={Users}
          />
        </div>
      </section>

      {/* Featured fundraisers */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-6 py-16">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Featured fundraisers
              </h2>
              <p className="mt-2 text-muted-foreground">
                Hand-picked campaigns making an impact right now.
              </p>
            </div>
            <Link
              to="/fundraisers"
              className="hidden text-sm font-medium text-primary hover:underline sm:inline-flex"
            >
              View all →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((f) => (
              <FundraiserCard key={f.id} f={f} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured NGOs */}
      <section>
        <div className="mx-auto max-w-[1280px] px-6 py-16">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Featured NGOs
              </h2>
              <p className="mt-2 text-muted-foreground">
                Verified organizations delivering measurable impact.
              </p>
            </div>
            <Link
              to="/ngos"
              className="hidden text-sm font-medium text-primary hover:underline sm:inline-flex"
            >
              Browse directory →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredNgos.map((n) => (
              <NGOCard key={n.id} n={n} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
