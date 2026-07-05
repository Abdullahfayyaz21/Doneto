import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowLeft, ArrowRight, Upload, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/data";

export const Route = createFileRoute("/dashboard/create")({
  component: Create,
});

const steps = ["Basic information", "Cover image", "Review"];

function Create() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    goal: "",
    deadline: "",
  });

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-foreground">Campaign submitted</h1>
        <p className="mt-2 text-muted-foreground">
          Your fundraiser is now under review. You'll receive an email once it's live.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Create fundraiser</h1>
      <p className="mt-1 text-sm text-muted-foreground">Tell donors what you're raising for.</p>

      <ol className="mt-8 flex items-center gap-4">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-3">
            <span
              className={
                "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-medium " +
                (i < step
                  ? "bg-primary text-primary-foreground"
                  : i === step
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground")
              }
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </span>
            <span className={"text-sm " + (i === step ? "font-medium text-foreground" : "text-muted-foreground")}>
              {s}
            </span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-border" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card">
        {step === 0 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Clean water wells for Turkana"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What are you raising money for?"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="goal">Goal amount</Label>
                <Input
                  id="goal"
                  type="number"
                  value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                  placeholder="10000"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="deadline">Deadline</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <Label>Cover image</Label>
            <label
              htmlFor="cover"
              className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 p-10 text-center hover:bg-muted/50"
            >
              <Upload className="h-5 w-5 text-muted-foreground" />
              <span className="mt-2 text-sm text-foreground">Click to upload or drag and drop</span>
              <span className="mt-1 text-xs text-muted-foreground">
                Recommended 1600×900. PNG or JPG.
              </span>
              <input id="cover" type="file" className="hidden" />
            </label>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-sm font-medium text-foreground">Review</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Title" value={form.title || "—"} />
              <Row label="Category" value={form.category || "—"} />
              <Row label="Goal" value={form.goal ? `$${form.goal}` : "—"} />
              <Row label="Deadline" value={form.deadline || "—"} />
              <Row label="Description" value={form.description || "—"} />
            </dl>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Button
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)}>
            Continue <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={() => setDone(true)}>Submit for review</Button>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4 border-b border-border pb-3 last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}
