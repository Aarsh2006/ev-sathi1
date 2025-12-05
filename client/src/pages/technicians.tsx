import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Star,
  Search,
  Filter,
  Shield,
  Award,
  Briefcase,
  CheckCircle,
  Zap,
  Phone,
  Battery,
  Wrench,
  Settings
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Technician } from "@shared/schema";

const specializations = [
  "All Specializations",
  "Battery Expert",
  "Motor Specialist",
  "Electronics",
  "General Repair",
  "Diagnostics"
];

export default function Technicians() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations");
  const [sortBy, setSortBy] = useState("rating");

  const { data: technicians = [], isLoading } = useQuery<Technician[]>({
    queryKey: ["/api/technicians"],
  });

  const filteredTechnicians = technicians
    .filter((tech) => {
      const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpec =
        selectedSpecialization === "All Specializations" ||
        (tech.specializations && tech.specializations.includes(selectedSpecialization));
      return matchesSearch && matchesSpec;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "jobs") return (b.totalJobs || 0) - (a.totalJobs || 0);
      if (sortBy === "experience") return (b.experience || 0) - (a.experience || 0);
      return 0;
    });

  const getBadgeIcon = (badge: string) => {
    switch (badge.toLowerCase()) {
      case "top rated":
        return <Star className="h-3 w-3" />;
      case "expert":
        return <Award className="h-3 w-3" />;
      case "fast":
        return <Zap className="h-3 w-3" />;
      case "certified":
        return <Shield className="h-3 w-3" />;
      default:
        return <CheckCircle className="h-3 w-3" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold" data-testid="text-page-title">
          Skilled Technicians
        </h1>
        <p className="mt-1 text-muted-foreground">
          Certified EV experts ready to help you
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search technicians..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-technicians"
          />
        </div>
        <div className="flex gap-2">
          <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
            <SelectTrigger className="w-[180px]" data-testid="select-specialization">
              <Settings className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Specialization" />
            </SelectTrigger>
            <SelectContent>
              {specializations.map((spec) => (
                <SelectItem key={spec} value={spec}>
                  {spec}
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
              <SelectItem value="jobs">Most Jobs</SelectItem>
              <SelectItem value="experience">Experience</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-muted" />
                  <div className="space-y-2">
                    <div className="h-5 w-32 rounded bg-muted" />
                    <div className="h-4 w-24 rounded bg-muted" />
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : filteredTechnicians.length === 0 ? (
        <Card className="py-12 text-center">
          <CardContent>
            <Wrench className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 font-display text-lg font-semibold">No technicians found</h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTechnicians.map((tech) => (
            <Card key={tech.id} className="hover-elevate transition-all" data-testid={`card-technician-${tech.id}`}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={tech.imageUrl || undefined} alt={tech.name} />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                      {tech.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-lg">{tech.name}</CardTitle>
                      {tech.isVerified && (
                        <Badge variant="secondary" className="gap-1">
                          <Shield className="h-3 w-3" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span className="font-medium">{tech.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        | {tech.totalJobs} jobs completed
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {tech.experience} years exp
                  </div>
                  <Badge
                    variant={tech.isAvailable ? "secondary" : "outline"}
                    className="gap-1"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        tech.isAvailable ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                    {tech.isAvailable ? "Available" : "Busy"}
                  </Badge>
                </div>

                {tech.specializations && tech.specializations.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {tech.specializations.map((spec) => (
                      <Badge key={spec} variant="outline" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                )}

                {tech.badges && tech.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {tech.badges.map((badge) => (
                      <Badge
                        key={badge}
                        variant="secondary"
                        className="gap-1 bg-primary/10 text-xs text-primary"
                      >
                        {getBadgeIcon(badge)}
                        {badge}
                      </Badge>
                    ))}
                  </div>
                )}

                {tech.certifications && tech.certifications.length > 0 && (
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Certifications:</span>{" "}
                    {tech.certifications.join(", ")}
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="flex-1 gap-2" data-testid={`button-call-${tech.id}`}>
                    <Phone className="h-4 w-4" />
                    Contact
                  </Button>
                  <Button className="flex-1" data-testid={`button-request-${tech.id}`}>
                    Request
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-12 rounded-lg bg-primary/5 p-6 text-center">
        <Award className="mx-auto h-10 w-10 text-primary" />
        <h3 className="mt-4 font-display text-xl font-semibold">
          Are you an EV Technician?
        </h3>
        <p className="mt-2 text-muted-foreground">
          Join our network of skilled technicians and grow your career
        </p>
        <Button variant="outline" className="mt-4" data-testid="button-technician-join">
          Join as Technician
        </Button>
      </div>
    </div>
  );
}
