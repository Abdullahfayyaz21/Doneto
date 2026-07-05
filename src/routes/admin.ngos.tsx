import { createFileRoute } from "@tanstack/react-router";
import { Check, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ngos } from "@/lib/data";

export const Route = createFileRoute("/admin/ngos")({
  component: AdminNGOs,
});

function AdminNGOs() {
  return (
    <div className="mx-auto max-w-[1180px] px-6 py-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">NGO verification</h1>
        <p className="mt-1 text-sm text-muted-foreground">Review pending organizations and approve or reject.</p>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium">Organization</th>
              <th className="px-4 py-3 font-medium">Reg. number</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Documents</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ngos.map((n) => (
              <tr key={n.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={n.logo} alt="" className="h-9 w-9 rounded-md object-cover" />
                    <div>
                      <p className="font-medium text-foreground">{n.name}</p>
                      <p className="text-xs text-muted-foreground">{n.location}, {n.country}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{n.registrationNumber}</td>
                <td className="px-4 py-3">
                  {n.verified ? (
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/10">Verified</Badge>
                  ) : (
                    <Badge className="bg-warning/15 text-warning-foreground hover:bg-warning/15">Pending</Badge>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Button variant="outline" size="sm"><FileText className="h-4 w-4" /> View</Button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                      <X className="h-4 w-4" /> Reject
                    </Button>
                    <Button size="sm" disabled={n.verified}>
                      <Check className="h-4 w-4" /> Approve
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
