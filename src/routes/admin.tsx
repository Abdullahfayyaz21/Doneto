import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  Building2,
  HeartHandshake,
  BarChart3,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";
import { DashSidebar, type SidebarItem } from "@/components/dash-sidebar";
import { Button } from "@/components/ui/button";

const items: SidebarItem[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/ngos", label: "NGOs", icon: Building2 },
  { to: "/admin/fundraisers", label: "Fundraisers", icon: HeartHandshake },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
  head: () => ({ meta: [{ title: "Admin — Doneto" }] }),
});

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashSidebar
        title="Admin"
        items={items}
        footer={
          <div className="space-y-1">
            <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" asChild>
              <a href="#"><Settings className="h-4 w-4" /> Settings</a>
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" asChild>
              <Link to="/"><LogOut className="h-4 w-4" /> Log out</Link>
            </Button>
          </div>
        }
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-background px-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Admin</p>
            <p className="text-sm font-medium text-foreground">Platform overview</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon"><Bell className="h-4 w-4" /></Button>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-muted text-xs font-medium text-foreground">
              AD
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden bg-muted/20">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
