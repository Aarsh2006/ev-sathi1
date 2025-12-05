import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Car,
  Wrench,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Star,
  Package,
  Users,
  IndianRupee,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
  Zap,
  MapPin
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Booking, Workshop } from "@shared/schema";

const statusColors = {
  pending: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  confirmed: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  in_progress: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  completed: "bg-green-500/10 text-green-600 dark:text-green-400",
  cancelled: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const statusIcons = {
  pending: AlertCircle,
  confirmed: CheckCircle,
  in_progress: Clock,
  completed: CheckCircle,
  cancelled: XCircle,
};

export default function Dashboard() {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: bookings = [], isLoading: bookingsLoading } = useQuery<Booking[]>({
    queryKey: ["/api/bookings"],
  });

  const { data: workshops = [] } = useQuery<Workshop[]>({
    queryKey: ["/api/workshops"],
  });

  const filteredBookings = bookings.filter((booking) => {
    if (statusFilter === "all") return true;
    return booking.status === statusFilter;
  });

  const stats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter((b) => b.status === "pending").length,
    completedBookings: bookings.filter((b) => b.status === "completed").length,
    revenue: bookings.reduce((sum, b) => sum + (b.actualCost || b.estimatedCost || 0), 0),
  };

  const capacityUsed = workshops.length > 0
    ? Math.round(
        (workshops.reduce((sum, w) => sum + (w.currentLoad || 0), 0) /
          workshops.reduce((sum, w) => sum + (w.capacity || 10), 0)) *
          100
      )
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold" data-testid="text-page-title">
            Workshop Dashboard
          </h1>
          <p className="mt-1 text-muted-foreground">
            Manage your bookings, technicians, and analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" data-testid="button-settings">
            <Settings className="h-4 w-4" />
          </Button>
          <Link href="/">
            <Button variant="ghost" className="gap-2" data-testid="button-logout">
              <LogOut className="h-4 w-4" />
              Exit Dashboard
            </Button>
          </Link>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="mb-6 grid w-full grid-cols-4 lg:w-auto lg:grid-cols-none" data-testid="tabs-dashboard">
          <TabsTrigger value="overview" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden lg:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="bookings" className="gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden lg:inline">Bookings</span>
          </TabsTrigger>
          <TabsTrigger value="technicians" className="gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden lg:inline">Technicians</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden lg:inline">Analytics</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card data-testid="stat-total-bookings">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Bookings
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalBookings}</div>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  +12% from last month
                </div>
              </CardContent>
            </Card>

            <Card data-testid="stat-pending">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pending
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.pendingBookings}</div>
                <div className="text-xs text-muted-foreground">
                  Awaiting confirmation
                </div>
              </CardContent>
            </Card>

            <Card data-testid="stat-completed">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Completed
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.completedBookings}</div>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  +8% from last month
                </div>
              </CardContent>
            </Card>

            <Card data-testid="stat-revenue">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Revenue
                </CardTitle>
                <IndianRupee className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{stats.revenue.toLocaleString()}
                </div>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  +15% from last month
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Capacity Overview</CardTitle>
                <CardDescription>Current workshop utilization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Current Load</span>
                  <span className="font-medium">{capacityUsed}%</span>
                </div>
                <Progress value={capacityUsed} className="h-3" data-testid="progress-capacity" />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>
                    {workshops.reduce((sum, w) => sum + (w.currentLoad || 0), 0)} active jobs
                  </span>
                  <span>
                    {workshops.reduce((sum, w) => sum + (w.capacity || 10), 0)} max capacity
                  </span>
                </div>
                {capacityUsed > 80 && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertCircle className="h-3 w-3" />
                    High utilization - consider increasing capacity
                  </Badge>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Bookings</CardTitle>
                <CardDescription>Latest service requests</CardDescription>
              </CardHeader>
              <CardContent>
                {bookingsLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-3 animate-pulse">
                        <div className="h-10 w-10 rounded-full bg-muted" />
                        <div className="space-y-2">
                          <div className="h-4 w-32 rounded bg-muted" />
                          <div className="h-3 w-24 rounded bg-muted" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : bookings.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground">
                    <Calendar className="mx-auto h-8 w-8 opacity-50" />
                    <p className="mt-2">No bookings yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bookings.slice(0, 4).map((booking) => {
                      const StatusIcon = statusIcons[booking.status];
                      return (
                        <div
                          key={booking.id}
                          className="flex items-center gap-3 rounded-md p-2 hover-elevate"
                          data-testid={`booking-item-${booking.id}`}
                        >
                          <Avatar>
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {booking.customerName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{booking.customerName}</span>
                              <Badge
                                variant="secondary"
                                className={`gap-1 ${statusColors[booking.status]}`}
                              >
                                <StatusIcon className="h-3 w-3" />
                                {booking.status.replace("_", " ")}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Car className="h-3 w-3" />
                              {booking.evBrand} {booking.evModel}
                              <span className="text-muted-foreground/50">|</span>
                              <Wrench className="h-3 w-3" />
                              {booking.serviceType}
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-xl font-semibold">All Bookings</h2>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {bookingsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="flex items-center gap-4 py-4">
                    <div className="h-12 w-12 rounded-full bg-muted" />
                    <div className="flex-1 space-y-2">
                      <div className="h-5 w-40 rounded bg-muted" />
                      <div className="h-4 w-32 rounded bg-muted" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredBookings.length === 0 ? (
            <Card className="py-12 text-center">
              <CardContent>
                <Calendar className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 font-display text-lg font-semibold">No bookings found</h3>
                <p className="mt-2 text-muted-foreground">
                  {statusFilter === "all"
                    ? "You don't have any bookings yet"
                    : `No ${statusFilter.replace("_", " ")} bookings`}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => {
                const StatusIcon = statusIcons[booking.status];
                return (
                  <Card key={booking.id} className="hover-elevate" data-testid={`card-booking-${booking.id}`}>
                    <CardContent className="flex flex-col gap-4 py-4 md:flex-row md:items-center">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary text-lg">
                          {booking.customerName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold">{booking.customerName}</span>
                          <Badge
                            variant="secondary"
                            className={`gap-1 ${statusColors[booking.status]}`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {booking.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Car className="h-3 w-3" />
                            {booking.evBrand} {booking.evModel}
                          </span>
                          <span className="flex items-center gap-1">
                            <Wrench className="h-3 w-3" />
                            {booking.serviceType}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {booking.scheduledDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {booking.scheduledTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          {booking.customerPhone}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 md:items-end">
                        {(booking.estimatedCost || booking.actualCost) && (
                          <span className="font-display text-lg font-bold text-primary">
                            ₹{(booking.actualCost || booking.estimatedCost || 0).toLocaleString()}
                          </span>
                        )}
                        <div className="flex gap-2">
                          {booking.status === "pending" && (
                            <>
                              <Button size="sm" data-testid={`button-confirm-${booking.id}`}>
                                Confirm
                              </Button>
                              <Button size="sm" variant="outline" data-testid={`button-reject-${booking.id}`}>
                                Decline
                              </Button>
                            </>
                          )}
                          {booking.status === "confirmed" && (
                            <Button size="sm" data-testid={`button-start-${booking.id}`}>
                              Start Service
                            </Button>
                          )}
                          {booking.status === "in_progress" && (
                            <Button size="sm" data-testid={`button-complete-${booking.id}`}>
                              Mark Complete
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="technicians" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Technician Management</h2>
            <Button className="gap-2" data-testid="button-add-technician">
              <Users className="h-4 w-4" />
              Add Technician
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Rajesh Kumar", status: "available", jobs: 156, rating: 4.8 },
              { name: "Amit Patel", status: "busy", jobs: 142, rating: 4.7 },
              { name: "Vikram Singh", status: "available", jobs: 128, rating: 4.9 },
              { name: "Suresh Reddy", status: "offline", jobs: 98, rating: 4.6 },
            ].map((tech, index) => (
              <Card key={index} data-testid={`card-tech-${index}`}>
                <CardContent className="flex items-center gap-4 py-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {tech.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{tech.name}</span>
                      <Badge
                        variant="secondary"
                        className={`gap-1 ${
                          tech.status === "available"
                            ? "bg-green-500/10 text-green-600"
                            : tech.status === "busy"
                            ? "bg-yellow-500/10 text-yellow-600"
                            : "bg-gray-500/10 text-gray-600"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            tech.status === "available"
                              ? "bg-green-500"
                              : tech.status === "busy"
                              ? "bg-yellow-500"
                              : "bg-gray-400"
                          }`}
                        />
                        {tech.status}
                      </Badge>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        {tech.rating}
                      </span>
                      <span>{tech.jobs} jobs</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" data-testid={`button-assign-${index}`}>
                    Assign
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Average Rating</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Star className="h-8 w-8 fill-primary text-primary" />
                  <span className="font-display text-4xl font-bold">4.8</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Based on {bookings.filter((b) => b.status === "completed").length} completed services
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Service Completion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="font-display text-4xl font-bold text-primary">94%</div>
                <Progress value={94} className="mt-2 h-2" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Above industry average of 88%
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Repeat Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="font-display text-4xl font-bold text-primary">67%</div>
                <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  +5% from last month
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Monthly Booking Trend</CardTitle>
              <CardDescription>Bookings over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-40 items-end gap-2">
                {[45, 62, 78, 95, 88, 112].map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-primary"
                      style={{ height: `${(value / 112) * 100}%` }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
