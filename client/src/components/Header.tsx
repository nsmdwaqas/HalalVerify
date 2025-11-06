import { Link, useLocation } from "wouter";
import { Building2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2" data-testid="link-home">
            <Building2 className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">HalalVerify</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link href="/restaurants">
              <Button
                variant={isActive("/restaurants") ? "secondary" : "ghost"}
                data-testid="link-restaurants"
              >
                Find Restaurants
              </Button>
            </Link>
            <Link href="/request-verification">
              <Button
                variant={isActive("/request-verification") ? "secondary" : "ghost"}
                data-testid="link-request"
              >
                Request Verification
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant={isActive("/dashboard") ? "secondary" : "ghost"}
                data-testid="link-dashboard"
              >
                For Mosques
              </Button>
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" data-testid="button-login">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button variant="default" data-testid="button-signup">
                Sign Up
              </Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2">
            <Link href="/restaurants">
              <Button
                variant={isActive("/restaurants") ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-restaurants"
              >
                Find Restaurants
              </Button>
            </Link>
            <Link href="/request-verification">
              <Button
                variant={isActive("/request-verification") ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-request"
              >
                Request Verification
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant={isActive("/dashboard") ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-dashboard"
              >
                For Mosques
              </Button>
            </Link>
            <div className="flex flex-col gap-2 pt-2 border-t">
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="button-mobile-login"
                >
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  variant="default"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="button-mobile-signup"
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
