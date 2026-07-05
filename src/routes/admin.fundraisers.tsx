import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fundraisers, formatCurrency } from "@/lib/data";

export const Route = createFileRoute("/admin/fundraisers")({
  component: AdminFundraisers,
});

function AdminFundraisers() {
  const [type, setType] = useState("all");

  const list = fundraisers.filter((f) => {
    if (type === "ngo") return f.creatorType === "NGO";
    if (type === "individual") return f.creatorType === "Individual";
    return true;
  });

  return (
    <div className="mx-auto max-w-[1180px] px-6 py-10">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Fundraisers</h1>
          <p className="mt-1 text-sm text-muted-foreground">All campaigns on the platform.</p>
        </div>
        <div className="flex gap-2">
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="ngo">NGO</SelectItem>
              <SelectItem value="individual">Individual</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="ended">Ended</SelectItem>
              <SelectItem value="review">Under review</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium">Campaign</th>
              <th className="px-4 py-3 font-medium">Creator</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Goal</th>
              <th className="px-4 py-3 font-medium">Raised</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((f) => (
              <tr key={f.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={f.image} alt="" className="h-10 w-14 rounded-md object-cover" />
                    <span className="font-medium text-foreground line-clamp-1">{f.title}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{f.creator}</td>
                <td className="px-4 py-3">
                  <Badge variant="secondary">{f.creatorType}</Badge>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatCurrency(f.goal)}</td>
                <td className="px-4 py-3 font-medium text-foreground">{formatCurrency(f.raised)}</td>
                <td className="px-4 py-3">
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/10">Active</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost"><Eye className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost"><ShieldCheck className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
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
