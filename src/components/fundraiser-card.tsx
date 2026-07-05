import { Link } from "@tanstack/react-router";
import type { Fundraiser } from "@/lib/data";
import { formatCurrency } from "@/lib/data";
import { ProgressBar } from "./progress-bar";
import { Badge } from "./ui/badge";

export function FundraiserCard({ f }: { f: Fundraiser }) {
  const pct = Math.round((f.raised / f.goal) * 100);
  return (
    <Link
      to="/fundraisers/$id"
      params={{ id: f.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={f.image}
          alt={f.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge variant="secondary" className="absolute left-3 top-3 bg-background/90 text-foreground backdrop-blur">
          {f.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="line-clamp-1 text-base font-semibold text-foreground">{f.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{f.description}</p>
        </div>
        <div className="mt-auto space-y-2">
          <ProgressBar value={f.raised} max={f.goal} />
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold text-foreground">{formatCurrency(f.raised)}</span>
            <span className="text-muted-foreground">of {formatCurrency(f.goal)}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>by {f.creator}</span>
            <span>{pct}% · {f.daysLeft}d left</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
