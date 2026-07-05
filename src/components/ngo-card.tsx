import { Link } from "@tanstack/react-router";
import { BadgeCheck, MapPin } from "lucide-react";
import type { NGO } from "@/lib/data";

export function NGOCard({ n }: { n: NGO }) {
  return (
    <Link
      to="/ngos/$id"
      params={{ id: n.slug }}
      className="group flex flex-col rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
    >
      <div className="flex items-start gap-4">
        <img
          src={n.logo}
          alt={n.name}
          loading="lazy"
          className="h-14 w-14 rounded-lg object-cover ring-1 ring-border"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-base font-semibold text-foreground">{n.name}</h3>
            {n.verified && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-primary" aria-label="Verified" />
            )}
          </div>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{n.location}, {n.country}</span>
          </div>
        </div>
      </div>
      <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{n.description}</p>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
        <span>{n.campaignCount} campaigns</span>
        <span className="text-foreground group-hover:text-primary">View profile →</span>
      </div>
    </Link>
  );
}
