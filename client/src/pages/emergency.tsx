import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  Battery,
  Zap,
  Truck,
  Car,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Loader2,
  Shield,
  User
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { EmergencyType } from "@shared/schema";

const emergencyTypes: { id: EmergencyType; title: string; description: string; icon: React.ComponentType<any> }[] = [
  {
    id: "breakdown",
    title: "Vehicle Breakdown",
    description: "EV stopped working on the road",
    icon: Car
  },
  {
    id: "battery",
    title: "Battery Issue",
    description: "Battery not charging or draining fast",
    icon: Battery
  },
  {
    id: "jumpstart",
    title: "Jumpstart Required",
    description: "Vehicle won't start, needs power boost",
    icon: Zap
  },
  {
    id: "towing",
    title: "Towing Service",
    description: "Need vehicle transported to workshop",
    icon: Truck
  },
  {
    id: "accident",
    title: "Accident Support",
    description: "Vehicle involved in an accident",
    icon: AlertTriangle
  }
];

const evBrands = [
  "Ola Electric",
  "Ather Energy",
  "Tata Motors",
  "Mahindra Electric",
  "Hero Electric",
  "Bajaj Auto",
  "TVS Motor",
  "Revolt Motors",
  "Other"
];

export default function Emergency() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedType, setSelectedType] = useState<EmergencyType | null>(null);
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    location: "",
    evBrand: "",
    evModel: "",
    description: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const emergencyMutation = useMutation({
    mutationFn: async (emergencyData: any) => {
      const response = await apiRequest("POST", "/api/emergency", emergencyData);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Help is on the way!",
        description: "A technician has been dispatched to your location.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/emergency"] });
    },
    onError: () => {
      toast({
        title: "Request Failed",
        description: "Something went wrong. Please call our helpline.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = () => {
    if (!selectedType || !formData.customerName || !formData.customerPhone || !formData.location) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    emergencyMutation.mutate({
      customerId: "emergency-" + Date.now(),
      customerName: formData.customerName,
      customerPhone: formData.customerPhone,
      emergencyType: selectedType,
      location: formData.location,
      evBrand: formData.evBrand,
      evModel: formData.evModel,
      description: formData.description,
      status: "requested"
    });
  };

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle className="h-10 w-10 text-primary" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold" data-testid="text-success-title">
            Help is on the way!
          </h1>
          <p className="mt-4 text-muted-foreground">
            A technician has been dispatched to your location. You'll receive a call shortly with ETA details.
          </p>
          
          <Card className="mt-8">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Estimated Arrival</span>
                  <Badge variant="secondary" className="gap-1">
                    <Clock className="h-3 w-3" />
                    15-30 minutes
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Request Status</span>
                  <Badge className="gap-1 bg-primary">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Dispatched
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a href="tel:+911800123456">
              <Button size="lg" variant="outline" className="w-full gap-2 sm:w-auto" data-testid="button-call-support">
                <Phone className="h-5 w-5" />
                Call Support
              </Button>
            </a>
            <Button 
              size="lg" 
              onClick={() => setLocation("/")} 
              className="gap-2"
              data-testid="button-go-home"
            >
              Go to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold" data-testid="text-page-title">
            Emergency Support
          </h1>
          <p className="mt-2 text-muted-foreground">
            Get immediate help for your EV emergency
          </p>
        </div>

        <Card className="mb-6 border-destructive/20 bg-destructive/5">
          <CardContent className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-destructive" />
              <div>
                <div className="font-semibold">24/7 Emergency Helpline</div>
                <div className="text-sm text-muted-foreground">Call for immediate assistance</div>
              </div>
            </div>
            <a href="tel:+911800123456">
              <Button variant="destructive" size="lg" className="gap-2" data-testid="button-emergency-call">
                <Phone className="h-5 w-5" />
                1800-123-4567
              </Button>
            </a>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl font-semibold">What's the emergency?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select the type of emergency you're facing
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {emergencyTypes.map((type) => (
                <Card
                  key={type.id}
                  className={`cursor-pointer transition-all hover-elevate ${
                    selectedType === type.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedType(type.id)}
                  data-testid={`card-emergency-${type.id}`}
                >
                  <CardContent className="flex items-center gap-4 py-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-md ${
                      selectedType === type.id ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}>
                      <type.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{type.title}</div>
                      <div className="text-sm text-muted-foreground">{type.description}</div>
                    </div>
                    {selectedType === type.id && (
                      <CheckCircle className="h-5 w-5 text-primary" />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="h-5 w-5" />
                Your Location
              </CardTitle>
              <CardDescription>
                Share your current location for faster assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Current Location / Address</Label>
                  <Textarea
                    id="location"
                    placeholder="Enter your current location, landmarks, or address..."
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    rows={2}
                    data-testid="textarea-location"
                  />
                </div>
                <Button 
                  variant="outline" 
                  className="gap-2"
                  onClick={() => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition(
                        (position) => {
                          setFormData({
                            ...formData,
                            location: `Lat: ${position.coords.latitude}, Long: ${position.coords.longitude}`
                          });
                          toast({
                            title: "Location detected",
                            description: "Your GPS coordinates have been captured."
                          });
                        },
                        () => {
                          toast({
                            title: "Location access denied",
                            description: "Please enter your location manually.",
                            variant: "destructive"
                          });
                        }
                      );
                    }
                  }}
                  data-testid="button-get-location"
                >
                  <MapPin className="h-4 w-4" />
                  Use Current Location
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-5 w-5" />
                Contact Details
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="customerName">Your Name</Label>
                <Input
                  id="customerName"
                  placeholder="Enter your name"
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({ ...formData, customerName: e.target.value })
                  }
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerPhone">Phone Number</Label>
                <Input
                  id="customerPhone"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.customerPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, customerPhone: e.target.value })
                  }
                  data-testid="input-phone"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Car className="h-5 w-5" />
                Vehicle Details (Optional)
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="evBrand">EV Brand</Label>
                <Select
                  value={formData.evBrand}
                  onValueChange={(value) =>
                    setFormData({ ...formData, evBrand: value })
                  }
                >
                  <SelectTrigger data-testid="select-brand">
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {evBrands.map((brand) => (
                      <SelectItem key={brand} value={brand}>
                        {brand}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="evModel">Model</Label>
                <Input
                  id="evModel"
                  placeholder="e.g., S1 Pro, 450X"
                  value={formData.evModel}
                  onChange={(e) =>
                    setFormData({ ...formData, evModel: e.target.value })
                  }
                  data-testid="input-model"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Additional Details</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the issue briefly..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={2}
                  data-testid="textarea-description"
                />
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            variant="destructive"
            className="w-full gap-2"
            onClick={handleSubmit}
            disabled={emergencyMutation.isPending || !selectedType || !formData.customerName || !formData.customerPhone || !formData.location}
            data-testid="button-request-help"
          >
            {emergencyMutation.isPending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Sending Request...
              </>
            ) : (
              <>
                <AlertTriangle className="h-5 w-5" />
                Request Emergency Help
              </>
            )}
          </Button>

          <div className="rounded-lg bg-muted/50 p-4 text-center text-sm text-muted-foreground">
            <Shield className="mx-auto mb-2 h-5 w-5" />
            Your safety is our priority. Help typically arrives within 15-30 minutes.
          </div>
        </div>
      </div>
    </div>
  );
}
