import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, User, Upload, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/signup")({
  component: SignUp,
  head: () => ({ meta: [{ title: "Sign up — Doneto" }] }),
});

type AccountType = "user" | "ngo";

function SignUp() {
  const [type, setType] = useState<AccountType>("user");
  const [submitted, setSubmitted] = useState(false);

  if (submitted && type === "ngo") {
    return (
      <div className="grid min-h-screen place-items-center bg-background px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-2xl font-semibold text-foreground">Application received</h1>
          <p className="mt-2 text-muted-foreground">
            Your account has been submitted for verification. We usually review within 2–3 business days
            and will email you as soon as it's approved.
          </p>
          <Button className="mt-6" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.2fr]">
      <div className="hidden bg-muted/40 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Logo />
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            Join a community raising money for what matters.
          </h2>
          <ul className="mt-8 space-y-4 text-sm text-muted-foreground">
            {[
              "Transparent fundraising with verified NGOs",
              "Bank-grade payment processing",
              "No hidden fees, no surprises",
              "Real-time donor updates and reporting",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 Doneto</p>
      </div>

      <div className="flex flex-col p-8 lg:p-12">
        <div className="lg:hidden mb-8"><Logo /></div>
        <div className="mx-auto w-full max-w-lg">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Create an account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose the account type that fits you best.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { id: "user" as const, icon: User, title: "Normal user", desc: "Donate and support campaigns" },
              { id: "ngo" as const, icon: Building2, title: "NGO", desc: "Register your organization" },
            ].map((opt) => {
              const active = type === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setType(opt.id)}
                  className={
                    "rounded-xl border p-4 text-left transition-all " +
                    (active
                      ? "border-primary bg-accent shadow-card"
                      : "border-border bg-card hover:border-foreground/20")
                  }
                >
                  <opt.icon className={"h-5 w-5 " + (active ? "text-primary" : "text-muted-foreground")} />
                  <p className="mt-3 text-sm font-medium text-foreground">{opt.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{opt.desc}</p>
                </button>
              );
            })}
          </div>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" id="name" placeholder="Jane Doe" />
              <Field label="Email" id="email" type="email" placeholder="jane@example.com" />
              <Field label="Phone" id="phone" placeholder="+1 555 000 0000" />
              <Field label="Country" id="country" placeholder="United States" />
              <Field label="Password" id="password" type="password" placeholder="••••••••" />
              <Field label="Confirm password" id="cpassword" type="password" placeholder="••••••••" />
            </div>

            {type === "ngo" && (
              <>
                <div className="pt-4">
                  <h3 className="text-sm font-medium text-foreground">Organization details</h3>
                  <p className="text-xs text-muted-foreground">These are used for verification.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Organization name" id="org" placeholder="Greenfield Foundation" />
                  <Field label="Registration number" id="reg" placeholder="NGO-XX-0000-0000" />
                  <Field label="Tax number" id="tax" placeholder="TIN / EIN" />
                  <Field label="Website" id="site" placeholder="example.org" />
                  <div className="sm:col-span-2">
                    <Field label="Registered address" id="address" placeholder="123 Charity Ave" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Verification document</Label>
                  <label
                    htmlFor="doc"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 p-6 text-center transition-colors hover:bg-muted/50"
                  >
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="mt-2 text-sm text-foreground">
                      Click to upload or drag and drop
                    </span>
                    <span className="mt-1 text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB</span>
                    <input id="doc" type="file" className="hidden" />
                  </label>
                </div>
              </>
            )}

            <Button type="submit" className="mt-2 w-full" size="lg">
              {type === "ngo" ? "Submit for verification" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  type = "text",
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} placeholder={placeholder} />
    </div>
  );
}
