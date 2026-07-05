import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            A trusted home for fundraising. Doneto connects donors with verified NGOs and individuals
            raising money for causes that matter.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-foreground">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/fundraisers" className="hover:text-foreground">Fundraisers</Link></li>
            <li><Link to="/ngos" className="hover:text-foreground">NGOs</Link></li>
            <li><Link to="/dashboard/create" className="hover:text-foreground">Start a campaign</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-foreground">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
            <li><a href="#" className="hover:text-foreground">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-6 text-xs text-muted-foreground">
          <span>© 2026 Doneto. All rights reserved.</span>
          <span>Made for good.</span>
        </div>
      </div>
    </footer>
  );
}
