import { Link } from "wouter";
import { Zap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">EV-Sathi</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              India's first integrated EV care network. Always There for EV.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="link-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-linkedin">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-semibold">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/book" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-book">
                Book Service
              </Link>
              <Link href="/workshops" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-workshops">
                Find Workshops
              </Link>
              <Link href="/technicians" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-technicians">
                Technicians
              </Link>
              <Link href="/parts" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-parts">
                Parts Store
              </Link>
              <Link href="/emergency" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-emergency">
                Emergency Support
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-semibold">For Partners</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-dashboard">
                Workshop Dashboard
              </Link>
              <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-technician-app">
                Technician Portal
              </Link>
              <span className="text-sm text-muted-foreground">Partner Registration</span>
              <span className="text-sm text-muted-foreground">Training Programs</span>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <a href="tel:+911800123456" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-phone">
                <Phone className="h-4 w-4" />
                1800-123-4567 (Toll Free)
              </a>
              <a href="mailto:support@evsathi.in" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-email">
                <Mail className="h-4 w-4" />
                support@evsathi.in
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  EV-Sathi HQ, Ahmedabad,<br />
                  Gujarat, India - 380015
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              2025 EV-Sathi. All rights reserved.
            </p>
            <div className="flex gap-4">
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                Privacy Policy
              </span>
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                Terms of Service
              </span>
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                Refund Policy
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
