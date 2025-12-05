import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Zap, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-16">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
        <MapPin className="h-10 w-10 text-primary" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-bold" data-testid="text-404-title">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-center text-muted-foreground">
        Looks like you've taken a wrong turn. The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link href="/">
          <Button size="lg" className="gap-2" data-testid="button-go-home">
            <Home className="h-5 w-5" />
            Go to Home
          </Button>
        </Link>
        <Link href="/book">
          <Button size="lg" variant="outline" className="gap-2" data-testid="button-book-service">
            <Zap className="h-5 w-5" />
            Book a Service
          </Button>
        </Link>
      </div>
    </div>
  );
}
