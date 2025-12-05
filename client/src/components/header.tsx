import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  Zap, 
  Menu, 
  X, 
  Phone, 
  AlertTriangle,
  Wrench,
  Users,
  Package,
  LayoutDashboard
} from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navItems = [
  { href: "/", label: "Home", icon: Zap },
  { href: "/book", label: "Book Service", icon: Wrench },
  { href: "/workshops", label: "Workshops", icon: LayoutDashboard },
  { href: "/technicians", label: "Technicians", icon: Users },
  { href: "/parts", label: "Parts", icon: Package },
];

export function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight" data-testid="text-logo">
            EV-Sathi
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={location === item.href ? "secondary" : "ghost"}
                size="sm"
                className="gap-2"
                data-testid={`link-nav-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/emergency">
            <Button 
              variant="destructive" 
              size="sm" 
              className="gap-2"
              data-testid="button-emergency-sos"
            >
              <AlertTriangle className="h-4 w-4" />
              <span className="hidden sm:inline">SOS</span>
            </Button>
          </Link>

          <a href="tel:+911800123456">
            <Button variant="outline" size="icon" data-testid="button-call">
              <Phone className="h-4 w-4" />
            </Button>
          </a>

          <ThemeToggle />

          <Link href="/dashboard" className="hidden md:block">
            <Button data-testid="button-dashboard">Dashboard</Button>
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-4 pt-8">
                {navItems.map((item) => (
                  <SheetClose key={item.href} asChild>
                    <Link href={item.href}>
                      <Button
                        variant={location === item.href ? "secondary" : "ghost"}
                        className="w-full justify-start gap-3"
                        data-testid={`link-mobile-${item.label.toLowerCase().replace(' ', '-')}`}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </Button>
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link href="/dashboard">
                    <Button className="w-full gap-3" data-testid="button-mobile-dashboard">
                      <LayoutDashboard className="h-5 w-5" />
                      Dashboard
                    </Button>
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
