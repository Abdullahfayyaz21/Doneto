import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { LayoutDashboard, HeartHandshake, User, Settings, LogOut, PlusCircle } from "lucide-react";
import { DashSidebar, type SidebarItem } from "@/components/dash-sidebar";
import { Button } from "@/components/ui/button";

const items: SidebarItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/fundraisers", label: "My fundraisers", icon: HeartHandshake },
  { to: "/dashboard/create", label: "Create", icon: PlusCircle },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
  head: () => ({ meta: [{ title: "Dashboard — Doneto" }] }),
});

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashSidebar
        items={items}
        footer={
          <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" asChild>
            <Link to="/"><LogOut className="h-4 w-4" /> Log out</Link>
          </Button>
        }
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-background px-6">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back</p>
            <p className="text-sm font-medium text-foreground">Jane Doe</p>
          </div>
          <Button size="sm" asChild>
            <Link to="/dashboard/create"><PlusCircle className="h-4 w-4" /> New fundraiser</Link>
          </Button>
        </header>
        <main className="flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
