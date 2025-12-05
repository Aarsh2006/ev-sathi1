import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Shield, 
  Clock, 
  Star, 
  MapPin, 
  Wrench, 
  Battery, 
  AlertTriangle,
  Users,
  CheckCircle,
  ArrowRight,
  Phone,
  TrendingUp,
  Award,
  Truck,
  Package
} from "lucide-react";

const features = [
  {
    icon: Wrench,
    title: "Verified Workshops",
    description: "Access 100+ verified EV service centers with real-time slot availability"
  },
  {
    icon: Users,
    title: "Skilled Technicians",
    description: "Trained and certified technicians with ratings and performance badges"
  },
  {
    icon: Package,
    title: "Parts Availability",
    description: "Real-time parts visibility across workshops - no more waiting weeks"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Support",
    description: "24/7 breakdown assistance, battery jumpstart, and towing services"
  },
  {
    icon: Clock,
    title: "Smart Scheduling",
    description: "No more overbooked workshops - see only available slots"
  },
  {
    icon: Shield,
    title: "Transparent Pricing",
    description: "Upfront cost estimates with no hidden charges"
  }
];

const stats = [
  { value: "10,000+", label: "EVs Serviced", icon: Zap },
  { value: "100+", label: "Partner Workshops", icon: Wrench },
  { value: "500+", label: "Trained Technicians", icon: Users },
  { value: "4.8", label: "Average Rating", icon: Star },
];

const howItWorks = [
  {
    step: 1,
    title: "Choose Service",
    description: "Select from regular service, battery check, emergency repair, or parts request"
  },
  {
    step: 2,
    title: "Find Workshop",
    description: "Browse verified workshops near you with ratings, prices, and real-time availability"
  },
  {
    step: 3,
    title: "Book Slot",
    description: "Choose a convenient time slot and get instant confirmation"
  },
  {
    step: 4,
    title: "Track & Review",
    description: "Track your service live and share your experience after completion"
  }
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Ahmedabad",
    rating: 5,
    comment: "Finally, a reliable platform for EV service! Got my Ola S1 Pro serviced within 2 hours. Transparent pricing and excellent service.",
    evModel: "Ola S1 Pro"
  },
  {
    name: "Priya Sharma",
    location: "Surat",
    rating: 5,
    comment: "Emergency breakdown at 10 PM. EV-Sathi sent a technician within 30 minutes. Lifesaver!",
    evModel: "Ather 450X"
  },
  {
    name: "Amit Patel",
    location: "Pune",
    rating: 5,
    comment: "The parts availability feature saved me from waiting 45 days. Found the part I needed at a workshop nearby.",
    evModel: "Tata Nexon EV"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-chart-2/10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        <div className="container relative mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-4" data-testid="badge-tagline">
              <Zap className="mr-1 h-3 w-3" />
              Always There for EV
            </Badge>
            <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl" data-testid="text-hero-title">
              India's First Integrated
              <span className="block text-primary">EV Care Network</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl" data-testid="text-hero-description">
              Connect with verified service centers, skilled technicians, parts availability, 
              and 24/7 emergency support. Making EV ownership reliable, accessible, and hassle-free.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/book">
                <Button size="lg" className="gap-2 text-base" data-testid="button-book-service">
                  <Wrench className="h-5 w-5" />
                  Book Service Now
                </Button>
              </Link>
              <Link href="/emergency">
                <Button size="lg" variant="destructive" className="gap-2 text-base" data-testid="button-hero-emergency">
                  <AlertTriangle className="h-5 w-5" />
                  Emergency Help
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4" data-testid="section-stats">
            {stats.map((stat) => (
              <Card key={stat.label} className="text-center">
                <CardContent className="pt-6">
                  <stat.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
                  <div className="font-display text-2xl font-bold md:text-3xl" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" data-testid="section-problems">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">The Problem</Badge>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              EV Owners Face Painful Challenges
            </h2>
            <p className="mt-4 text-muted-foreground">
              Service delays, parts unavailability, untrained mechanics, and zero emergency help. 
              We fix the entire after-sales ecosystem.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <Clock className="h-8 w-8 text-destructive" />
                <CardTitle className="mt-2">Service Overload</CardTitle>
                <CardDescription>
                  Workshops serve 3x more than capacity, causing long delays and frustrated customers
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <Package className="h-8 w-8 text-destructive" />
                <CardTitle className="mt-2">Parts Delays</CardTitle>
                <CardDescription>
                  30-60 days wait for simple components. OEM supply chain is slow and unorganized
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <AlertTriangle className="h-8 w-8 text-destructive" />
                <CardTitle className="mt-2">No Emergency Help</CardTitle>
                <CardDescription>
                  Breakdowns leave EVs stranded with no reliable helpline or emergency network
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 md:py-20" data-testid="section-features">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">The Solution</Badge>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Everything You Need in One Platform
            </h2>
            <p className="mt-4 text-muted-foreground">
              EV-Sathi becomes your complete EV care companion - from routine service to emergency rescue
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="hover-elevate transition-all">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" data-testid="section-how-it-works">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">Simple Process</Badge>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              How EV-Sathi Works
            </h2>
            <p className="mt-4 text-muted-foreground">
              Book your EV service in 4 simple steps
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                  {item.step}
                </div>
                {item.step < 4 && (
                  <div className="absolute left-1/2 top-7 hidden h-0.5 w-full bg-border md:block" />
                )}
                <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/book">
              <Button size="lg" className="gap-2" data-testid="button-get-started">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-destructive/5 py-16 md:py-20" data-testid="section-emergency">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-8 rounded-lg bg-destructive/10 p-8 md:flex-row md:p-12">
            <div className="text-center md:text-left">
              <Badge variant="destructive" className="mb-4">24/7 Support</Badge>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Stranded on the Road?
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Get instant emergency support - breakdown assistance, battery jumpstart, 
                or towing. Help arrives within minutes.
              </p>
              <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
                <Link href="/emergency">
                  <Button variant="destructive" size="lg" className="gap-2" data-testid="button-sos-now">
                    <AlertTriangle className="h-5 w-5" />
                    SOS Now
                  </Button>
                </Link>
                <a href="tel:+911800123456">
                  <Button variant="outline" size="lg" className="gap-2" data-testid="button-call-helpline">
                    <Phone className="h-5 w-5" />
                    1800-123-4567
                  </Button>
                </a>
              </div>
            </div>
            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-destructive/20">
              <Truck className="h-16 w-16 text-destructive" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" data-testid="section-testimonials">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">Customer Stories</Badge>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Trusted by EV Owners Across India
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="mt-4 text-muted-foreground">"{testimonial.comment}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {testimonial.location}
                        <span className="text-muted-foreground/50">|</span>
                        {testimonial.evModel}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-20" data-testid="section-cta">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Ready to Experience Hassle-Free EV Care?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            Join thousands of EV owners who trust EV-Sathi for reliable service, 
            transparent pricing, and 24/7 support.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/book">
              <Button size="lg" variant="secondary" className="gap-2" data-testid="button-cta-book">
                <Wrench className="h-5 w-5" />
                Book Your First Service
              </Button>
            </Link>
            <Link href="/workshops">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/20 text-primary-foreground bg-primary-foreground/10" data-testid="button-cta-explore">
                <MapPin className="h-5 w-5" />
                Explore Workshops
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
