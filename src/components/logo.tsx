import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Heart className="h-4 w-4" fill="currentColor" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">Doneto</span>
    </Link>
  );
}
