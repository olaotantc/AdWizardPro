import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-[1200px] px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md -ml-2" data-testid="link-home">
            <Wand2 className="w-6 h-6 text-primary" />
            <span className="text-[18px] font-bold text-foreground">Ad Wizard Pro</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-dashboard">
              Dashboard
            </Link>
            <Link href="/assets" className="text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-assets">
              Assets
            </Link>
            <Link href="/pricing" className="text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">
              Pricing
            </Link>
            <Button size="sm" data-testid="button-signin">Sign In</Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
