import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { FundraiserCard } from "@/components/fundraiser-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fundraisers, categories } from "@/lib/data";

export const Route = createFileRoute("/fundraisers")({
  component: List,
  head: () => ({ meta: [{ title: "Fundraisers — Doneto" }] }),
});

function List() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [creator, setCreator] = useState("all");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    let out = fundraisers.filter((f) => {
      if (q && !f.title.toLowerCase().includes(q.toLowerCase())) return false;
      if (cat !== "all" && f.category !== cat) return false;
      if (creator === "ngo" && f.creatorType !== "NGO") return false;
      if (creator === "individual" && f.creatorType !== "Individual") return false;
      return true;
    });
    if (sort === "funded") out = [...out].sort((a, b) => b.raised - a.raised);
    else out = [...out].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return out;
  }, [q, cat, creator, sort]);

  return (
    <SiteLayout>
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto max-w-[1280px] px-6 py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Fundraisers</h1>
          <p className="mt-2 text-muted-foreground">
            Browse active campaigns from verified NGOs and individuals.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-6 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search campaigns…"
              className="pl-9"
            />
          </div>
          <div className="grid grid-cols-3 gap-3 md:flex md:w-auto">
            <Select value={cat} onValueChange={setCat}>
              <SelectTrigger className="w-full md:w-40"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={creator} onValueChange={setCreator}>
              <SelectTrigger className="w-full md:w-36"><SelectValue placeholder="Creator" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All creators</SelectItem>
                <SelectItem value="ngo">NGOs</SelectItem>
                <SelectItem value="individual">Individuals</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-full md:w-36"><SelectValue placeholder="Sort" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="funded">Most funded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1280px] px-6 py-10">
          <p className="mb-6 text-sm text-muted-foreground">
            Showing {filtered.length} of {fundraisers.length} campaigns
          </p>
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <p className="text-sm text-muted-foreground">No campaigns match your filters.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((f) => (
                <FundraiserCard key={f.id} f={f} />
              ))}
            </div>
          )}

          <div className="mt-10 flex items-center justify-center gap-1">
            {["1", "2", "3", "…", "12"].map((p, i) => (
              <button
                key={i}
                className={
                  "h-9 min-w-9 rounded-md border px-3 text-sm transition-colors " +
                  (p === "1"
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:bg-muted")
                }
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
