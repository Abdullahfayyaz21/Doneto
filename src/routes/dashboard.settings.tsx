import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/dashboard/settings")({
  component: SettingsPage,
});

const rows = [
  { title: "Email notifications", desc: "Weekly digest of donations to your campaigns." },
  { title: "Donor updates", desc: "Email me when a donor leaves a message." },
  { title: "Marketing", desc: "News and product updates from Doneto." },
];

function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Preferences and account controls.</p>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h2 className="text-base font-semibold text-foreground">Notifications</h2>
          <div className="mt-4 divide-y divide-border">
            {rows.map((r, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div>
                  <Label className="text-sm font-medium text-foreground">{r.title}</Label>
                  <p className="text-xs text-muted-foreground">{r.desc}</p>
                </div>
                <Switch defaultChecked={i !== 2} />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h2 className="text-base font-semibold text-foreground">Danger zone</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Permanently delete your account and all associated data.
          </p>
          <Button variant="destructive" className="mt-4">Delete account</Button>
        </section>
      </div>
    </div>
  );
}
