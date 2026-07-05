import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BadgeCheck, Calendar, Share2, Users, ArrowLeft, Twitter, Facebook, LinkIcon } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { ProgressBar } from "@/components/progress-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fundraisers, ngos, formatCurrency, formatNumber } from "@/lib/data";

export const Route = createFileRoute("/fundraisers/$id")({
  loader: ({ params }) => {
    const f = fundraisers.find((x) => x.slug === params.id);
    if (!f) throw notFound();
    return { f };
  },
  component: Detail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-[1280px] px-6 py-20 text-center">
        <p className="text-muted-foreground">Campaign not found.</p>
        <Link to="/fundraisers" className="mt-4 inline-block text-primary hover:underline">
          Back to fundraisers
        </Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-[1280px] px-6 py-20 text-center">
        <p className="text-muted-foreground">Something went wrong.</p>
      </div>
    </SiteLayout>
  ),
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.f.title ?? "Fundraiser"} — Doneto` },
      { name: "description", content: loaderData?.f.description ?? "" },
      { property: "og:image", content: loaderData?.f.image ?? "" },
    ],
  }),
});

function Detail() {
  const { f } = Route.useLoaderData();
  const pct = Math.round((f.raised / f.goal) * 100);
  const ngo = f.ngoId ? ngos.find((n) => n.id === f.ngoId) : null;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1280px] px-6 py-8">
        <Link
          to="/fundraisers"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All fundraisers
        </Link>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 pb-16 lg:grid-cols-[1fr_380px]">
        <article>
          <div className="overflow-hidden rounded-2xl border border-border bg-muted">
            <img src={f.image} alt={f.title} className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="mt-6 flex items-center gap-2">
            <Badge variant="secondary">{f.category}</Badge>
            {ngo?.verified && (
              <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                <BadgeCheck className="mr-1 h-3 w-3" /> Verified NGO
              </Badge>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {f.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
            <span>by <span className="font-medium text-foreground">{f.creator}</span></span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{f.daysLeft} days left</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" />{formatNumber(f.donors)} donors</span>
          </div>

          <div className="mt-8 border-t border-border pt-8">
            <h2 className="text-lg font-semibold text-foreground">About this campaign</h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-muted-foreground">
              {f.longDescription}
            </p>
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <h2 className="text-lg font-semibold text-foreground">Share</h2>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="sm"><Twitter className="h-4 w-4" /> Twitter</Button>
              <Button variant="outline" size="sm"><Facebook className="h-4 w-4" /> Facebook</Button>
              <Button variant="outline" size="sm"><LinkIcon className="h-4 w-4" /> Copy link</Button>
            </div>
          </div>

          {f.updates.length > 0 && (
            <div className="mt-10 border-t border-border pt-8">
              <h2 className="text-lg font-semibold text-foreground">Recent updates</h2>
              <div className="mt-4 space-y-4">
                {f.updates.map((u: { date: string; title: string; body: string }, i: number) => (
                  <div key={i} className="rounded-xl border border-border bg-card p-5">
                    <p className="text-xs text-muted-foreground">{u.date}</p>
                    <p className="mt-1 font-medium text-foreground">{u.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{u.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <p className="text-3xl font-semibold tracking-tight text-foreground">
              {formatCurrency(f.raised)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              raised of {formatCurrency(f.goal)} goal
            </p>
            <div className="mt-4">
              <ProgressBar value={f.raised} max={f.goal} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-semibold text-foreground">{pct}%</p>
                <p className="text-xs text-muted-foreground">funded</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">{formatNumber(f.donors)}</p>
                <p className="text-xs text-muted-foreground">donors</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">{f.daysLeft}d</p>
                <p className="text-xs text-muted-foreground">left</p>
              </div>
            </div>
            <Button className="mt-6 w-full" size="lg">Donate now</Button>
            <Button variant="outline" className="mt-2 w-full" size="lg">
              <Share2 className="h-4 w-4" /> Share campaign
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              Doneto never charges donors. NGO fees are transparently disclosed.
            </p>
          </div>

          {ngo && (
            <Link
              to="/ngos/$id"
              params={{ id: ngo.slug }}
              className="mt-6 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card hover:shadow-elevated"
            >
              <img src={ngo.logo} alt={ngo.name} className="h-12 w-12 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <p className="truncate text-sm font-medium text-foreground">{ngo.name}</p>
                  {ngo.verified && <BadgeCheck className="h-3.5 w-3.5 text-primary" />}
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {ngo.campaignCount} campaigns · {ngo.location}
                </p>
              </div>
            </Link>
          )}
        </aside>
      </div>
    </SiteLayout>
  );
}
