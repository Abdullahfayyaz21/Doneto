import { createFileRoute } from "@tanstack/react-router";
import { Users, Building2, HeartHandshake, Wallet } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { adminUsers, ngos, fundraisers, formatCurrency, formatNumber } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const bars = [42, 55, 61, 74, 82, 96, 108];
  const line = [12, 18, 22, 28, 34, 41, 52];
  const max = Math.max(...bars);
  const lineMax = Math.max(...line);

  return (
    <div className="mx-auto max-w-[1180px] px-6 py-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value={formatNumber(12480)} hint="+312 this week" icon={Users} />
        <StatCard label="Verified NGOs" value="342" hint="14 pending review" icon={Building2} />
        <StatCard label="Active fundraisers" value={formatNumber(1284)} hint="+42 this week" icon={HeartHandshake} />
        <StatCard label="Total raised" value={formatCurrency(18420000)} hint="+$412k this month" icon={Wallet} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-sm font-medium text-foreground">Monthly fundraisers</h3>
          <p className="text-xs text-muted-foreground">Campaigns created per month</p>
          <div className="mt-6 flex h-48 items-end gap-3">
            {bars.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-primary/80 transition-all"
                  style={{ height: `${(v / max) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="text-sm font-medium text-foreground">Donation growth</h3>
          <p className="text-xs text-muted-foreground">Donations in thousands (USD)</p>
          <svg viewBox="0 0 300 160" className="mt-6 h-48 w-full">
            {[0, 40, 80, 120].map((y) => (
              <line key={y} x1={0} x2={300} y1={y + 10} y2={y + 10} stroke="var(--border)" />
            ))}
            <polyline
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2"
              points={line.map((v, i) => `${(i * 300) / (line.length - 1)},${140 - (v / lineMax) * 120}`).join(" ")}
            />
            {line.map((v, i) => (
              <circle
                key={i}
                cx={(i * 300) / (line.length - 1)}
                cy={140 - (v / lineMax) * 120}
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

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <RecentPanel title="Latest users" items={adminUsers.slice(0, 5).map((u) => ({
          title: u.name,
          sub: u.email,
          meta: u.status,
        }))} />
        <RecentPanel title="Latest NGOs" items={ngos.slice(0, 5).map((n) => ({
          title: n.name,
          sub: n.location,
          meta: n.verified ? "Verified" : "Pending",
        }))} />
        <RecentPanel title="Latest campaigns" items={fundraisers.slice(0, 5).map((f) => ({
          title: f.title,
          sub: f.creator,
          meta: formatCurrency(f.raised),
        }))} />
      </div>
    </div>
  );
}

function RecentPanel({ title, items }: { title: string; items: { title: string; sub: string; meta: string }[] }) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="border-b border-border px-5 py-4">
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
      </div>
      <ul className="divide-y divide-border">
        {items.map((it, i) => (
          <li key={i} className="flex items-center justify-between px-5 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{it.title}</p>
              <p className="truncate text-xs text-muted-foreground">{it.sub}</p>
            </div>
            <Badge variant="secondary" className="shrink-0">{it.meta}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
