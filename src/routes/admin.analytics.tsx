import { createFileRoute } from "@tanstack/react-router";
import { Wallet, TrendingUp, Target, Users } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { formatCurrency, formatNumber } from "@/lib/data";

export const Route = createFileRoute("/admin/analytics")({
  component: AdminAnalytics,
});

function AdminAnalytics() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const donations = [120, 168, 210, 245, 292, 340, 412];
  const users = [820, 940, 1120, 1260, 1410, 1580, 1780];
  const donationsMax = Math.max(...donations);
  const usersMax = Math.max(...users);

  return (
    <div className="mx-auto max-w-[1180px] px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Analytics</h1>
      <p className="mt-1 text-sm text-muted-foreground">Platform performance and key metrics.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total donations" value={formatNumber(96500)} hint="+8.2% MoM" icon={Wallet} />
        <StatCard label="Revenue" value={formatCurrency(184200)} hint="+12.4% MoM" icon={TrendingUp} />
        <StatCard label="Success rate" value="72%" hint="Above target" icon={Target} />
        <StatCard label="User growth" value="+11.6%" hint="Last 30 days" icon={Users} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-sm font-medium text-foreground">Donations by month</h3>
          <p className="text-xs text-muted-foreground">Count of successful donations</p>
          <div className="mt-6 flex h-56 items-end gap-3">
            {donations.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-primary/80"
                  style={{ height: `${(v / donationsMax) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{months[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-sm font-medium text-foreground">Active donors</h3>
          <p className="text-xs text-muted-foreground">Monthly active donors</p>
          <svg viewBox="0 0 300 180" className="mt-6 h-56 w-full">
            {[0, 45, 90, 135].map((y) => (
              <line key={y} x1={0} x2={300} y1={y + 10} y2={y + 10} stroke="var(--border)" />
            ))}
            <polyline
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2"
              points={users.map((v, i) => `${(i * 300) / (users.length - 1)},${160 - (v / usersMax) * 140}`).join(" ")}
            />
            {users.map((v, i) => (
              <circle
                key={i}
                cx={(i * 300) / (users.length - 1)}
                cy={160 - (v / usersMax) * 140}
                r="3"
                fill="var(--primary)"
              />
            ))}
          </svg>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            {months.map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-border bg-card shadow-card">
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-medium text-foreground">Recent reports</h3>
        </div>
        <ul className="divide-y divide-border">
          {[
            { title: "June 2026 donation summary", size: "PDF · 240 KB", date: "Jul 01, 2026" },
            { title: "Q2 2026 platform report", size: "PDF · 1.2 MB", date: "Jun 30, 2026" },
            { title: "May 2026 NGO verification log", size: "CSV · 62 KB", date: "Jun 01, 2026" },
          ].map((r, i) => (
            <li key={i} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-medium text-foreground">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.size}</p>
              </div>
              <p className="text-xs text-muted-foreground">{r.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
