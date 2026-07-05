import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { NGOCard } from "@/components/ngo-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ngos } from "@/lib/data";

export const Route = createFileRoute("/ngos")({
  component: NGODirectory,
  head: () => ({ meta: [{ title: "NGO directory — Doneto" }] }),
});

function NGODirectory() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [country, setCountry] = useState("all");

  const countries = useMemo(() => Array.from(new Set(ngos.map((n) => n.country))), []);

  const filtered = ngos.filter((n) => {
    if (q && !n.name.toLowerCase().includes(q.toLowerCase())) return false;
    if (status === "verified" && !n.verified) return false;
    if (status === "pending" && n.verified) return false;
    if (country !== "all" && n.country !== country) return false;
    return true;
  });

  return (
    <SiteLayout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-[1280px] px-6 py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">NGO directory</h1>
          <p className="mt-2 text-muted-foreground">
            Discover verified nonprofits doing measurable, transparent work.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-6 md:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search organizations…"
              className="pl-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 md:flex">
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full md:w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="w-full md:w-44"><SelectValue placeholder="Location" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All locations</SelectItem>
                {countries.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1280px] px-6 py-10">
          <p className="mb-6 text-sm text-muted-foreground">
            Showing {filtered.length} of {ngos.length} organizations
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((n) => (
              <NGOCard key={n.id} n={n} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
