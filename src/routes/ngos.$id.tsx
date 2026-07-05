import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BadgeCheck, Globe, MapPin, Calendar, ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { FundraiserCard } from "@/components/fundraiser-card";
import { ngos, fundraisers } from "@/lib/data";

export const Route = createFileRoute("/ngos/$id")({
  loader: ({ params }) => {
    const n = ngos.find((x) => x.slug === params.id);
    if (!n) throw notFound();
    return { n };
  },
  component: NGOProfile,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-[1280px] px-6 py-20 text-center">
        <p className="text-muted-foreground">NGO not found.</p>
        <Link to="/ngos" className="mt-4 inline-block text-primary hover:underline">
          Back to directory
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
      { title: `${loaderData?.n.name ?? "NGO"} — Doneto` },
      { name: "description", content: loaderData?.n.description ?? "" },
    ],
  }),
});

function NGOProfile() {
  const { n } = Route.useLoaderData();
  const campaigns = fundraisers.filter((f) => f.ngoId === n.id);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1280px] px-6 py-8">
        <Link
          to="/ngos"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Directory
        </Link>
      </div>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-6 pb-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <img
              src={n.logo}
              alt={n.name}
              className="h-20 w-20 shrink-0 rounded-xl object-cover ring-1 ring-border"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-semibold tracking-tight text-foreground">{n.name}</h1>
                {n.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    <BadgeCheck className="h-3 w-3" /> Verified
                  </span>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{n.location}, {n.country}</span>
                <span className="inline-flex items-center gap-1.5"><Globe className="h-4 w-4" />{n.website}</span>
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" />Founded {n.founded}</span>
                <span>Reg. {n.registrationNumber}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1280px] px-6 py-10">
          <h2 className="text-lg font-semibold text-foreground">About</h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{n.description}</p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1280px] px-6 py-10">
          <h2 className="text-lg font-semibold text-foreground">Campaigns</h2>
          {campaigns.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No active campaigns.</p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {campaigns.map((f) => (
                <FundraiserCard key={f.id} f={f} />
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
