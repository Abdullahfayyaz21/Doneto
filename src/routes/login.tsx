import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({ meta: [{ title: "Log in — Doneto" }] }),
});

function Login() {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="flex flex-col justify-between p-8 lg:p-12">
        <Logo />
        <div className="mx-auto w-full max-w-sm py-12">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Log in to your Doneto account to continue.
          </p>
          <form className="mt-8 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-sm font-normal text-muted-foreground">
                Remember me
              </Label>
            </div>
            <Button className="w-full" size="lg">Log in</Button>
          </form>
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-xs text-muted-foreground">
                Don't have an account?
              </span>
            </div>
          </div>
          <Button variant="outline" className="w-full" size="lg" asChild>
            <Link to="/signup">Create account</Link>
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 Doneto</p>
      </div>
      <div className="hidden bg-muted/40 lg:flex lg:items-center lg:justify-center lg:p-12">
        <div className="max-w-md">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-elevated">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Heart className="h-5 w-5" fill="currentColor" />
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">Greenfield Foundation</p>
                <p className="text-xs text-muted-foreground">Verified NGO</p>
              </div>
            </div>
            <p className="mt-6 text-lg text-foreground">
              "Doneto helped us reach 3,200 people with clean water. The transparency tools
              built trust with donors we'd never met."
            </p>
            <p className="mt-4 text-sm text-muted-foreground">— Amina K., Program Director</p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-semibold text-foreground">342</p>
              <p className="text-xs text-muted-foreground">Verified NGOs</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">$18M+</p>
              <p className="text-xs text-muted-foreground">Total raised</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-foreground">96k</p>
              <p className="text-xs text-muted-foreground">Active donors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
