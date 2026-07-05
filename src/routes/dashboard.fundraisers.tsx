import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/progress-bar";
import { fundraisers, formatCurrency } from "@/lib/data";

export const Route = createFileRoute("/dashboard/fundraisers")({
  component: MyFundraisers,
});

function MyFundraisers() {
  const list = fundraisers.slice(0, 4);
  return (
    <div className="mx-auto max-w-[1180px] px-6 py-10">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">My fundraisers</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage the campaigns you've created.</p>
        </div>
        <Button asChild><Link to="/dashboard/create"><Plus className="h-4 w-4" /> New</Link></Button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {list.map((f) => {
          const pct = Math.round((f.raised / f.goal) * 100);
          return (
            <div key={f.id} className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-start gap-4">
                <img src={f.image} alt="" className="h-16 w-24 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{f.category}</Badge>
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/10">Active</Badge>
                  </div>
                  <p className="mt-2 truncate font-medium text-foreground">{f.title}</p>
                </div>
              </div>
              <div className="mt-4">
                <ProgressBar value={f.raised} max={f.goal} />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>{formatCurrency(f.raised)} · {pct}%</span>
                  <span>{f.daysLeft}d left</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">Edit</Button>
                <Button size="sm" variant="outline" className="flex-1">View</Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
