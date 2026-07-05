import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, Users, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { ProgressBar } from "@/components/progress-bar";
import { Badge } from "@/components/ui/badge";
import { fundraisers, formatCurrency, formatNumber } from "@/lib/data";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
});

function DashboardHome() {
  const mine = fundraisers.slice(0, 3);
  return (
    <div className="mx-auto max-w-[1180px] px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        A quick summary of your fundraising activity.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="My fundraisers" value="3" icon={HeartHandshake} />
        <StatCard label="Total raised" value={formatCurrency(145600)} icon={Wallet} />
        <StatCard label="Total donors" value={formatNumber(1357)} icon={Users} />
        <StatCard label="Success rate" value="82%" icon={TrendingUp} />
      </div>

      <div className="mt-10">
        <h2 className="text-base font-semibold text-foreground">My campaigns</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
                <th className="px-4 py-3 font-medium">Campaign</th>
                <th className="px-4 py-3 font-medium">Progress</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Days left</th>
              </tr>
            </thead>
            <tbody>
              {mine.map((f) => {
                const pct = Math.round((f.raised / f.goal) * 100);
                return (
                  <tr key={f.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img src={f.image} alt="" className="h-10 w-14 rounded-md object-cover" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground">{f.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{f.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="w-52 max-w-full">
                        <ProgressBar value={f.raised} max={f.goal} />
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {formatCurrency(f.raised)} · {pct}%
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/10">
                        Active
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-right text-muted-foreground">{f.daysLeft}d</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-base font-semibold text-foreground">Recent activity</h2>
        <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-card shadow-card">
          {[
            { who: "Anonymous", what: "donated $150 to Clean Water Wells", when: "2h ago" },
            { who: "Priya S.", what: "donated $50 to Life-Saving Heart Surgery for Amara", when: "6h ago" },
            { who: "You", what: "posted an update on Clean Water Wells", when: "1d ago" },
            { who: "Marcus L.", what: "donated $200 to Twenty New School Libraries", when: "2d ago" },
          ].map((a, i) => (
            <div key={i} className="flex items-center justify-between px-5 py-4">
              <p className="text-sm text-foreground">
                <span className="font-medium">{a.who}</span>{" "}
                <span className="text-muted-foreground">{a.what}</span>
              </p>
              <p className="text-xs text-muted-foreground">{a.when}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
