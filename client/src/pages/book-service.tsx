import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import {
  Wrench,
  Battery,
  AlertTriangle,
  Package,
  Search,
  Star,
  MapPin,
  Clock,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  CalendarIcon,
  Zap,
  Shield,
  User,
  Phone,
  Car
} from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Workshop, ServiceType, Booking } from "@shared/schema";

const serviceTypes = [
  {
    id: "regular" as ServiceType,
    title: "Regular Service",
    description: "Routine maintenance, checkups, and general servicing",
    icon: Wrench,
    price: "Starting from ₹499"
  },
  {
    id: "battery" as ServiceType,
    title: "Battery Service",
    description: "Battery health check, replacement, and optimization",
    icon: Battery,
    price: "Starting from ₹299"
  },
  {
    id: "emergency" as ServiceType,
    title: "Emergency Repair",
    description: "Urgent repairs for breakdowns and critical issues",
    icon: AlertTriangle,
    price: "Starting from ₹799"
  },
  {
    id: "parts" as ServiceType,
    title: "Parts Request",
    description: "Order and install specific parts for your EV",
    icon: Package,
    price: "Varies by part"
  },
  {
    id: "inspection" as ServiceType,
    title: "Full Inspection",
    description: "Complete vehicle inspection and diagnostics",
    icon: Search,
    price: "Starting from ₹399"
  },
  {
    id: "repair" as ServiceType,
    title: "General Repair",
    description: "Fix specific issues and component repairs",
    icon: Wrench,
    price: "Starting from ₹599"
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
  "Okinawa",
  "Ampere",
  "Simple Energy",
  "Other"
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
];

export default function BookService() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    evBrand: "",
    evModel: "",
    vehicleNumber: "",
    problemDescription: ""
  });

  const { data: workshops = [], isLoading: workshopsLoading } = useQuery<Workshop[]>({
    queryKey: ["/api/workshops"],
  });

  const bookingMutation = useMutation({
    mutationFn: async (bookingData: any) => {
      const response = await apiRequest("POST", "/api/bookings", bookingData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed!",
        description: "Your service has been scheduled. You'll receive a confirmation shortly.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = () => {
    if (!selectedService || !selectedWorkshop || !selectedDate || !selectedTime) {
      toast({
        title: "Incomplete Information",
        description: "Please complete all steps before booking.",
        variant: "destructive"
      });
      return;
    }

    bookingMutation.mutate({
      customerId: "guest-" + Date.now(),
      customerName: formData.customerName,
      customerPhone: formData.customerPhone,
      workshopId: selectedWorkshop.id,
      serviceType: selectedService,
      evBrand: formData.evBrand,
      evModel: formData.evModel,
      vehicleNumber: formData.vehicleNumber,
      problemDescription: formData.problemDescription,
      scheduledDate: format(selectedDate, "yyyy-MM-dd"),
      scheduledTime: selectedTime,
      status: "pending"
    });
  };

  const progressValue = (step / 4) * 100;

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold" data-testid="text-step-title">
                Select Service Type
              </h2>
              <p className="mt-1 text-muted-foreground">
                What kind of service does your EV need?
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {serviceTypes.map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all hover-elevate ${
                    selectedService === service.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedService(service.id)}
                  data-testid={`card-service-${service.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                        <service.icon className="h-5 w-5 text-primary" />
                      </div>
                      {selectedService === service.id && (
                        <CheckCircle className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                    <div className="pt-2">
                      <Badge variant="secondary" className="text-xs">
                        {service.price}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold" data-testid="text-step-title">
                Choose Workshop
              </h2>
              <p className="mt-1 text-muted-foreground">
                Find verified workshops near you with real-time availability
              </p>
            </div>
            {workshopsLoading ? (
              <div className="grid gap-4 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-6 w-3/4 rounded bg-muted" />
                      <div className="h-4 w-1/2 rounded bg-muted" />
                    </CardHeader>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {workshops.map((workshop) => (
                  <Card
                    key={workshop.id}
                    className={`cursor-pointer transition-all hover-elevate ${
                      selectedWorkshop?.id === workshop.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedWorkshop(workshop)}
                    data-testid={`card-workshop-${workshop.id}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">{workshop.name}</CardTitle>
                            {workshop.isVerified && (
                              <Badge variant="secondary" className="gap-1">
                                <Shield className="h-3 w-3" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {workshop.address}, {workshop.city}
                          </div>
                        </div>
                        {selectedWorkshop?.id === workshop.id && (
                          <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary" />
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span className="font-medium">{workshop.rating}</span>
                          <span className="text-muted-foreground">
                            ({workshop.totalReviews} reviews)
                          </span>
                        </div>
                        <Badge
                          variant={
                            (workshop.currentLoad || 0) < (workshop.capacity || 10) * 0.7
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          <Clock className="mr-1 h-3 w-3" />
                          {(workshop.currentLoad || 0) < (workshop.capacity || 10) * 0.7
                            ? "Available"
                            : "Busy"}
                        </Badge>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold" data-testid="text-step-title">
                Select Date & Time
              </h2>
              <p className="mt-1 text-muted-foreground">
                Choose a convenient slot for your service
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Select Date</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) =>
                      date < new Date() || date < new Date(Date.now() - 86400000)
                    }
                    className="rounded-md border"
                    data-testid="calendar-date"
                  />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Select Time Slot</CardTitle>
                  {selectedDate && (
                    <CardDescription>
                      Available slots for {format(selectedDate, "MMMM d, yyyy")}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTime(time)}
                        disabled={!selectedDate}
                        data-testid={`button-time-${time.replace(":", "")}`}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold" data-testid="text-step-title">
                Your Details
              </h2>
              <p className="mt-1 text-muted-foreground">
                Provide your contact and vehicle information
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <User className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Full Name</Label>
                    <Input
                      id="customerName"
                      placeholder="Enter your full name"
                      value={formData.customerName}
                      onChange={(e) =>
                        setFormData({ ...formData, customerName: e.target.value })
                      }
                      data-testid="input-customer-name"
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
                      data-testid="input-customer-phone"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Car className="h-5 w-5" />
                    Vehicle Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="evBrand">EV Brand</Label>
                    <Select
                      value={formData.evBrand}
                      onValueChange={(value) =>
                        setFormData({ ...formData, evBrand: value })
                      }
                    >
                      <SelectTrigger data-testid="select-ev-brand">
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
                    <Label htmlFor="evModel">Model Name</Label>
                    <Input
                      id="evModel"
                      placeholder="e.g., S1 Pro, 450X, Nexon EV"
                      value={formData.evModel}
                      onChange={(e) =>
                        setFormData({ ...formData, evModel: e.target.value })
                      }
                      data-testid="input-ev-model"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicleNumber">Vehicle Number (Optional)</Label>
                    <Input
                      id="vehicleNumber"
                      placeholder="GJ01XX1234"
                      value={formData.vehicleNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, vehicleNumber: e.target.value })
                      }
                      data-testid="input-vehicle-number"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Problem Description (Optional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Describe any specific issues or concerns..."
                    value={formData.problemDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, problemDescription: e.target.value })
                    }
                    rows={3}
                    data-testid="textarea-problem"
                  />
                </CardContent>
              </Card>
            </div>

            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Wrench className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium">
                        {serviceTypes.find((s) => s.id === selectedService)?.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Workshop:</span>
                      <span className="font-medium">{selectedWorkshop?.name}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">
                        {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Not selected"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium">{selectedTime || "Not selected"}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedService !== null;
      case 2:
        return selectedWorkshop !== null;
      case 3:
        return selectedDate !== undefined && selectedTime !== null;
      case 4:
        return formData.customerName && formData.customerPhone && formData.evBrand && formData.evModel;
      default:
        return false;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold" data-testid="text-page-title">
              Book a Service
            </h1>
            <p className="mt-1 text-muted-foreground">
              Step {step} of 4
            </p>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                  s === step
                    ? "bg-primary text-primary-foreground"
                    : s < step
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s < step ? <CheckCircle className="h-4 w-4" /> : s}
              </div>
            ))}
          </div>
        </div>
        <Progress value={progressValue} className="mt-4 h-2" data-testid="progress-booking" />
      </div>

      {renderStep()}

      <div className="mt-8 flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className="gap-2"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        {step < 4 ? (
          <Button
            onClick={() => setStep(Math.min(4, step + 1))}
            disabled={!canProceed()}
            className="gap-2"
            data-testid="button-next"
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!canProceed() || bookingMutation.isPending}
            className="gap-2"
            data-testid="button-confirm-booking"
          >
            {bookingMutation.isPending ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Booking...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4" />
                Confirm Booking
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
