import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Star,
  MapPin,
  Clock,
  Phone,
  Shield,
  Search,
  Filter,
  Wrench,
  Battery,
  Zap,
  ChevronRight
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Workshop } from "@shared/schema";

const cities = ["All Cities", "Ahmedabad", "Surat", "Pune", "Jaipur", "Indore"];

export default function Workshops() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [sortBy, setSortBy] = useState("rating");

  const { data: workshops = [], isLoading } = useQuery<Workshop[]>({
    queryKey: ["/api/workshops"],
  });

  const filteredWorkshops = workshops
    .filter((workshop) => {
      const matchesSearch =
        workshop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        workshop.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCity =
        selectedCity === "All Cities" || workshop.city === selectedCity;
      return matchesSearch && matchesCity;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "reviews") return (b.totalReviews || 0) - (a.totalReviews || 0);
      return 0;
    });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold" data-testid="text-page-title">
          Verified Workshops
        </h1>
        <p className="mt-1 text-muted-foreground">
          Find trusted EV service centers near you
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search workshops by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-workshops"
          />
        </div>
        <div className="flex gap-2">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-[160px]" data-testid="select-city">
              <MapPin className="mr-2 h-4 w-4" />
              <SelectValue placeholder="City" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[140px]" data-testid="select-sort">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="reviews">Most Reviews</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
              </CardHeader>
              <CardContent>
                <div className="h-4 w-full rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredWorkshops.length === 0 ? (
        <Card className="py-12 text-center">
          <CardContent>
            <Wrench className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 font-display text-lg font-semibold">No workshops found</h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorkshops.map((workshop) => (
            <Card key={workshop.id} className="hover-elevate transition-all" data-testid={`card-workshop-${workshop.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-lg">{workshop.name}</CardTitle>
                      {workshop.isVerified && (
                        <Badge variant="secondary" className="gap-1">
                          <Shield className="h-3 w-3" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="mt-1 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {workshop.address}, {workshop.city}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-medium">{workshop.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({workshop.totalReviews} reviews)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant={
                      (workshop.currentLoad || 0) < (workshop.capacity || 10) * 0.5
                        ? "secondary"
                        : (workshop.currentLoad || 0) < (workshop.capacity || 10) * 0.8
                        ? "outline"
                        : "destructive"
                    }
                  >
                    <Clock className="mr-1 h-3 w-3" />
                    {(workshop.currentLoad || 0) < (workshop.capacity || 10) * 0.5
                      ? "Available Now"
                      : (workshop.currentLoad || 0) < (workshop.capacity || 10) * 0.8
                      ? "Moderate Wait"
                      : "High Demand"}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {workshop.openingTime} - {workshop.closingTime}
                  <span className="text-muted-foreground/50">|</span>
                  <Phone className="h-3 w-3" />
                  {workshop.phone}
                </div>

                {workshop.servicesOffered && workshop.servicesOffered.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {workshop.servicesOffered.slice(0, 3).map((service) => (
                      <Badge key={service} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                    {workshop.servicesOffered.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{workshop.servicesOffered.length - 3} more
                      </Badge>
                    )}
                  </div>
                )}

                <Link href="/book">
                  <Button className="w-full gap-2" data-testid={`button-book-${workshop.id}`}>
                    Book Now
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-12 rounded-lg bg-primary/5 p-6 text-center">
        <Zap className="mx-auto h-10 w-10 text-primary" />
        <h3 className="mt-4 font-display text-xl font-semibold">
          Are you a Workshop Owner?
        </h3>
        <p className="mt-2 text-muted-foreground">
          Join EV-Sathi's network and reach thousands of EV owners in your city
        </p>
        <Link href="/dashboard">
          <Button variant="outline" className="mt-4" data-testid="button-partner-register">
            Partner with Us
          </Button>
        </Link>
      </div>
    </div>
  );
}
