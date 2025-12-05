import { 
  type User, type InsertUser,
  type Workshop, type InsertWorkshop,
  type Technician, type InsertTechnician,
  type Booking, type InsertBooking,
  type EmergencyRequest, type InsertEmergencyRequest,
  type Part, type InsertPart,
  type Review, type InsertReview,
  type Slot, type InsertSlot,
  type ServicePricing, type InsertServicePricing
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getWorkshops(): Promise<Workshop[]>;
  getWorkshop(id: string): Promise<Workshop | undefined>;
  createWorkshop(workshop: InsertWorkshop): Promise<Workshop>;
  updateWorkshop(id: string, workshop: Partial<Workshop>): Promise<Workshop | undefined>;
  
  getTechnicians(): Promise<Technician[]>;
  getTechnician(id: string): Promise<Technician | undefined>;
  createTechnician(technician: InsertTechnician): Promise<Technician>;
  updateTechnician(id: string, technician: Partial<Technician>): Promise<Technician | undefined>;
  
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByWorkshop(workshopId: string): Promise<Booking[]>;
  getBookingsByCustomer(customerId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<Booking>): Promise<Booking | undefined>;
  
  getEmergencyRequests(): Promise<EmergencyRequest[]>;
  getEmergencyRequest(id: string): Promise<EmergencyRequest | undefined>;
  createEmergencyRequest(request: InsertEmergencyRequest): Promise<EmergencyRequest>;
  updateEmergencyRequest(id: string, request: Partial<EmergencyRequest>): Promise<EmergencyRequest | undefined>;
  
  getParts(): Promise<Part[]>;
  getPart(id: string): Promise<Part | undefined>;
  getPartsByWorkshop(workshopId: string): Promise<Part[]>;
  createPart(part: InsertPart): Promise<Part>;
  updatePart(id: string, part: Partial<Part>): Promise<Part | undefined>;
  
  getReviews(): Promise<Review[]>;
  getReviewsByWorkshop(workshopId: string): Promise<Review[]>;
  getReviewsByTechnician(technicianId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  getSlots(workshopId: string, date: string): Promise<Slot[]>;
  createSlot(slot: InsertSlot): Promise<Slot>;
  updateSlot(id: string, slot: Partial<Slot>): Promise<Slot | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private workshops: Map<string, Workshop>;
  private technicians: Map<string, Technician>;
  private bookings: Map<string, Booking>;
  private emergencyRequests: Map<string, EmergencyRequest>;
  private parts: Map<string, Part>;
  private reviews: Map<string, Review>;
  private slots: Map<string, Slot>;

  constructor() {
    this.users = new Map();
    this.workshops = new Map();
    this.technicians = new Map();
    this.bookings = new Map();
    this.emergencyRequests = new Map();
    this.parts = new Map();
    this.reviews = new Map();
    this.slots = new Map();
    
    this.seedData();
  }

  private seedData() {
    const workshopData: InsertWorkshop[] = [
      {
        name: "Green Wheels EV Service Center",
        address: "123, CG Road, Navrangpura",
        city: "Ahmedabad",
        phone: "+91 79 2656 1234",
        email: "contact@greenwheels.in",
        description: "Premier EV service center with certified technicians and genuine parts",
        rating: 4.8,
        totalReviews: 156,
        isVerified: true,
        capacity: 12,
        currentLoad: 5,
        servicesOffered: ["Regular Service", "Battery Service", "Emergency Repair", "Parts Installation"],
        evBrandsSupported: ["Ola Electric", "Ather Energy", "Tata Motors", "Mahindra Electric"],
        openingTime: "09:00",
        closingTime: "19:00"
      },
      {
        name: "EV Care Hub",
        address: "45, Ring Road, Satellite",
        city: "Ahmedabad",
        phone: "+91 79 2687 5678",
        email: "support@evcarehub.in",
        description: "Specialized in battery diagnostics and motor repairs for all EV brands",
        rating: 4.6,
        totalReviews: 98,
        isVerified: true,
        capacity: 8,
        currentLoad: 6,
        servicesOffered: ["Battery Diagnostics", "Motor Repair", "Charging Port Repair"],
        evBrandsSupported: ["Ola Electric", "Ather Energy", "Hero Electric", "TVS Motor"],
        openingTime: "08:30",
        closingTime: "18:30"
      },
      {
        name: "Electra Motors Workshop",
        address: "78, SG Highway, Bodakdev",
        city: "Ahmedabad",
        phone: "+91 79 2991 3456",
        email: "hello@electramotors.in",
        description: "Full-service EV workshop with quick turnaround and transparent pricing",
        rating: 4.9,
        totalReviews: 234,
        isVerified: true,
        capacity: 15,
        currentLoad: 8,
        servicesOffered: ["Regular Service", "Battery Service", "Full Inspection", "Tire Service"],
        evBrandsSupported: ["Tata Motors", "Mahindra Electric", "Bajaj Auto", "Revolt Motors"],
        openingTime: "09:00",
        closingTime: "20:00"
      },
      {
        name: "Volt Fix Pro",
        address: "234, Vijay Cross Roads",
        city: "Ahmedabad",
        phone: "+91 79 2657 8901",
        email: "service@voltfixpro.in",
        description: "Expert EV technicians providing quality service at affordable prices",
        rating: 4.5,
        totalReviews: 67,
        isVerified: true,
        capacity: 6,
        currentLoad: 2,
        servicesOffered: ["Emergency Repair", "General Repair", "Parts Request"],
        evBrandsSupported: ["Ola Electric", "Simple Energy", "Okinawa", "Ampere"],
        openingTime: "10:00",
        closingTime: "18:00"
      },
      {
        name: "Power Ride Service",
        address: "56, Ashram Road, Ellis Bridge",
        city: "Ahmedabad",
        phone: "+91 79 2658 2345",
        email: "info@powerrideservice.in",
        description: "Authorized service center for multiple EV brands with trained staff",
        rating: 4.7,
        totalReviews: 189,
        isVerified: true,
        capacity: 10,
        currentLoad: 7,
        servicesOffered: ["Regular Service", "Battery Service", "Software Updates", "Accessories"],
        evBrandsSupported: ["Ather Energy", "TVS Motor", "Hero Electric"],
        openingTime: "09:30",
        closingTime: "19:30"
      },
      {
        name: "Eco Mobility Center",
        address: "112, Science City Road",
        city: "Ahmedabad",
        phone: "+91 79 2771 6789",
        email: "care@ecomobility.in",
        description: "State-of-the-art facility with advanced diagnostic equipment",
        rating: 4.4,
        totalReviews: 45,
        isVerified: false,
        capacity: 8,
        currentLoad: 3,
        servicesOffered: ["Diagnostics", "Battery Health Check", "Controller Repair"],
        evBrandsSupported: ["Ola Electric", "Ather Energy", "Tata Motors"],
        openingTime: "09:00",
        closingTime: "18:00"
      }
    ];

    workshopData.forEach(workshop => {
      const id = randomUUID();
      this.workshops.set(id, { ...workshop, id });
    });

    const workshopIds = Array.from(this.workshops.keys());

    const technicianData: InsertTechnician[] = [
      {
        name: "Rajesh Kumar",
        phone: "+91 98765 43210",
        email: "rajesh.kumar@gmail.com",
        workshopId: workshopIds[0],
        specializations: ["Battery Expert", "Motor Specialist"],
        rating: 4.9,
        totalJobs: 234,
        isVerified: true,
        isAvailable: true,
        experience: 5,
        certifications: ["Ola EV Certified", "Ather Certified Technician"],
        badges: ["Top Rated", "Expert", "Fast"]
      },
      {
        name: "Amit Patel",
        phone: "+91 98765 43211",
        email: "amit.patel@gmail.com",
        workshopId: workshopIds[1],
        specializations: ["Electronics", "Diagnostics"],
        rating: 4.7,
        totalJobs: 189,
        isVerified: true,
        isAvailable: false,
        experience: 4,
        certifications: ["Tata EV Specialist"],
        badges: ["Expert", "Certified"]
      },
      {
        name: "Vikram Singh",
        phone: "+91 98765 43212",
        email: "vikram.singh@gmail.com",
        workshopId: workshopIds[2],
        specializations: ["General Repair", "Battery Expert"],
        rating: 4.8,
        totalJobs: 156,
        isVerified: true,
        isAvailable: true,
        experience: 6,
        certifications: ["Multi-Brand Certified", "EV Safety Expert"],
        badges: ["Top Rated", "Expert"]
      },
      {
        name: "Suresh Reddy",
        phone: "+91 98765 43213",
        email: "suresh.reddy@gmail.com",
        workshopId: workshopIds[0],
        specializations: ["Motor Specialist", "Controller Expert"],
        rating: 4.6,
        totalJobs: 128,
        isVerified: true,
        isAvailable: true,
        experience: 3,
        certifications: ["Hero Electric Certified"],
        badges: ["Certified", "Fast"]
      },
      {
        name: "Pradeep Sharma",
        phone: "+91 98765 43214",
        email: "pradeep.sharma@gmail.com",
        workshopId: workshopIds[3],
        specializations: ["Battery Expert", "Charging Systems"],
        rating: 4.5,
        totalJobs: 98,
        isVerified: false,
        isAvailable: true,
        experience: 2,
        certifications: ["Basic EV Training"],
        badges: ["Fast"]
      },
      {
        name: "Mohammed Khan",
        phone: "+91 98765 43215",
        email: "mohammed.khan@gmail.com",
        workshopId: workshopIds[4],
        specializations: ["Diagnostics", "Software Updates"],
        rating: 4.7,
        totalJobs: 167,
        isVerified: true,
        isAvailable: false,
        experience: 4,
        certifications: ["Ather Master Technician", "TVS Certified"],
        badges: ["Expert", "Top Rated"]
      }
    ];

    technicianData.forEach(technician => {
      const id = randomUUID();
      this.technicians.set(id, { ...technician, id });
    });

    const partsData: InsertPart[] = [
      {
        name: "Lithium-Ion Battery Pack 48V",
        category: "battery",
        description: "High-capacity lithium-ion battery pack for electric scooters",
        price: 18500,
        workshopId: workshopIds[0],
        quantity: 5,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Ola Electric", "Hero Electric", "Okinawa"]
      },
      {
        name: "BLDC Motor 2000W",
        category: "motor",
        description: "Brushless DC motor for high-performance EVs",
        price: 12000,
        workshopId: workshopIds[1],
        quantity: 3,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Ola Electric", "Ather Energy"]
      },
      {
        name: "Motor Controller 60A",
        category: "controller",
        description: "Advanced motor controller with regenerative braking support",
        price: 4500,
        workshopId: workshopIds[2],
        quantity: 8,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Tata Motors", "Mahindra Electric"]
      },
      {
        name: "Fast Charger 3kW",
        category: "charger",
        description: "Portable fast charger for home and office use",
        price: 8500,
        workshopId: workshopIds[0],
        quantity: 2,
        stockStatus: "low_stock",
        evBrandsCompatible: ["Ola Electric", "Ather Energy", "TVS Motor"]
      },
      {
        name: "EV Tire Set (Front + Rear)",
        category: "tires",
        description: "Premium quality tubeless tires for electric scooters",
        price: 3200,
        workshopId: workshopIds[3],
        quantity: 12,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Ola Electric", "Ather Energy", "Hero Electric"]
      },
      {
        name: "Disc Brake Pad Set",
        category: "brakes",
        description: "High-performance disc brake pads for EVs",
        price: 650,
        workshopId: workshopIds[4],
        quantity: 25,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Ola Electric", "Ather Energy", "Revolt Motors"]
      },
      {
        name: "LED Headlight Assembly",
        category: "lights",
        description: "Bright LED headlight with DRL for better visibility",
        price: 2200,
        workshopId: workshopIds[2],
        quantity: 0,
        stockStatus: "out_of_stock",
        evBrandsCompatible: ["Ola Electric", "Simple Energy"]
      },
      {
        name: "Digital Speedometer",
        category: "accessories",
        description: "Smart digital display with speed, battery, and trip info",
        price: 3500,
        workshopId: workshopIds[1],
        quantity: 4,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Hero Electric", "Okinawa", "Ampere"]
      },
      {
        name: "Battery Management System",
        category: "battery",
        description: "Advanced BMS for optimal battery performance and safety",
        price: 2800,
        workshopId: workshopIds[0],
        quantity: 6,
        stockStatus: "in_stock",
        evBrandsCompatible: ["Ola Electric", "Ather Energy", "Tata Motors"]
      },
      {
        name: "Charging Port Assembly",
        category: "charger",
        description: "Replacement charging port with weatherproof cover",
        price: 1200,
        workshopId: workshopIds[4],
        quantity: 1,
        stockStatus: "low_stock",
        evBrandsCompatible: ["Ola Electric", "TVS Motor"]
      }
    ];

    partsData.forEach(part => {
      const id = randomUUID();
      this.parts.set(id, { ...part, id });
    });

    const bookingData: InsertBooking[] = [
      {
        customerId: "cust-1",
        customerName: "Arjun Mehta",
        customerPhone: "+91 94567 89012",
        workshopId: workshopIds[0],
        serviceType: "regular",
        evBrand: "Ola Electric",
        evModel: "S1 Pro",
        vehicleNumber: "GJ01AB1234",
        problemDescription: "Regular maintenance and battery checkup",
        scheduledDate: "2025-12-06",
        scheduledTime: "10:00",
        status: "confirmed",
        estimatedCost: 1500
      },
      {
        customerId: "cust-2",
        customerName: "Priya Desai",
        customerPhone: "+91 94567 89013",
        workshopId: workshopIds[1],
        serviceType: "battery",
        evBrand: "Ather Energy",
        evModel: "450X",
        vehicleNumber: "GJ05CD5678",
        problemDescription: "Battery not holding charge properly",
        scheduledDate: "2025-12-06",
        scheduledTime: "14:30",
        status: "pending",
        estimatedCost: 2500
      },
      {
        customerId: "cust-3",
        customerName: "Rahul Joshi",
        customerPhone: "+91 94567 89014",
        workshopId: workshopIds[2],
        serviceType: "repair",
        evBrand: "Tata Motors",
        evModel: "Nexon EV",
        vehicleNumber: "GJ03EF9012",
        problemDescription: "Strange noise from motor",
        scheduledDate: "2025-12-07",
        scheduledTime: "11:00",
        status: "in_progress",
        estimatedCost: 3500
      },
      {
        customerId: "cust-4",
        customerName: "Neha Patel",
        customerPhone: "+91 94567 89015",
        workshopId: workshopIds[0],
        serviceType: "inspection",
        evBrand: "Hero Electric",
        evModel: "Optima CX",
        vehicleNumber: "GJ01GH3456",
        problemDescription: "Pre-purchase inspection",
        scheduledDate: "2025-12-05",
        scheduledTime: "16:00",
        status: "completed",
        estimatedCost: 800,
        actualCost: 800
      }
    ];

    bookingData.forEach(booking => {
      const id = randomUUID();
      this.bookings.set(id, { ...booking, id });
    });

    const reviewData: InsertReview[] = [
      {
        customerId: "cust-4",
        customerName: "Neha Patel",
        workshopId: workshopIds[0],
        rating: 5,
        comment: "Excellent service! The technician was very professional and explained everything clearly. Will definitely come back.",
        tags: ["Quick Service", "Expert Technician", "Fair Pricing"],
        createdAt: "2025-12-05"
      },
      {
        customerId: "cust-5",
        customerName: "Vijay Kumar",
        workshopId: workshopIds[2],
        rating: 4.5,
        comment: "Good experience overall. Waiting time was slightly longer than expected but service quality was great.",
        tags: ["Clean Facility", "Expert Technician"],
        createdAt: "2025-12-04"
      },
      {
        customerId: "cust-6",
        customerName: "Sneha Sharma",
        workshopId: workshopIds[0],
        rating: 5,
        comment: "Best EV workshop in Ahmedabad! They diagnosed my battery issue quickly and fixed it at a reasonable price.",
        tags: ["Quick Service", "Fair Pricing", "Expert Technician"],
        createdAt: "2025-12-03"
      }
    ];

    reviewData.forEach(review => {
      const id = randomUUID();
      this.reviews.set(id, { ...review, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getWorkshops(): Promise<Workshop[]> {
    return Array.from(this.workshops.values());
  }

  async getWorkshop(id: string): Promise<Workshop | undefined> {
    return this.workshops.get(id);
  }

  async createWorkshop(workshop: InsertWorkshop): Promise<Workshop> {
    const id = randomUUID();
    const newWorkshop: Workshop = { ...workshop, id };
    this.workshops.set(id, newWorkshop);
    return newWorkshop;
  }

  async updateWorkshop(id: string, workshop: Partial<Workshop>): Promise<Workshop | undefined> {
    const existing = this.workshops.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...workshop };
    this.workshops.set(id, updated);
    return updated;
  }

  async getTechnicians(): Promise<Technician[]> {
    return Array.from(this.technicians.values());
  }

  async getTechnician(id: string): Promise<Technician | undefined> {
    return this.technicians.get(id);
  }

  async createTechnician(technician: InsertTechnician): Promise<Technician> {
    const id = randomUUID();
    const newTechnician: Technician = { ...technician, id };
    this.technicians.set(id, newTechnician);
    return newTechnician;
  }

  async updateTechnician(id: string, technician: Partial<Technician>): Promise<Technician | undefined> {
    const existing = this.technicians.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...technician };
    this.technicians.set(id, updated);
    return updated;
  }

  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingsByWorkshop(workshopId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(
      (booking) => booking.workshopId === workshopId
    );
  }

  async getBookingsByCustomer(customerId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(
      (booking) => booking.customerId === customerId
    );
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const newBooking: Booking = { ...booking, id };
    this.bookings.set(id, newBooking);
    return newBooking;
  }

  async updateBooking(id: string, booking: Partial<Booking>): Promise<Booking | undefined> {
    const existing = this.bookings.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...booking };
    this.bookings.set(id, updated);
    return updated;
  }

  async getEmergencyRequests(): Promise<EmergencyRequest[]> {
    return Array.from(this.emergencyRequests.values());
  }

  async getEmergencyRequest(id: string): Promise<EmergencyRequest | undefined> {
    return this.emergencyRequests.get(id);
  }

  async createEmergencyRequest(request: InsertEmergencyRequest): Promise<EmergencyRequest> {
    const id = randomUUID();
    const newRequest: EmergencyRequest = { ...request, id };
    this.emergencyRequests.set(id, newRequest);
    return newRequest;
  }

  async updateEmergencyRequest(id: string, request: Partial<EmergencyRequest>): Promise<EmergencyRequest | undefined> {
    const existing = this.emergencyRequests.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...request };
    this.emergencyRequests.set(id, updated);
    return updated;
  }

  async getParts(): Promise<Part[]> {
    return Array.from(this.parts.values());
  }

  async getPart(id: string): Promise<Part | undefined> {
    return this.parts.get(id);
  }

  async getPartsByWorkshop(workshopId: string): Promise<Part[]> {
    return Array.from(this.parts.values()).filter(
      (part) => part.workshopId === workshopId
    );
  }

  async createPart(part: InsertPart): Promise<Part> {
    const id = randomUUID();
    const newPart: Part = { ...part, id };
    this.parts.set(id, newPart);
    return newPart;
  }

  async updatePart(id: string, part: Partial<Part>): Promise<Part | undefined> {
    const existing = this.parts.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...part };
    this.parts.set(id, updated);
    return updated;
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values());
  }

  async getReviewsByWorkshop(workshopId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(
      (review) => review.workshopId === workshopId
    );
  }

  async getReviewsByTechnician(technicianId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(
      (review) => review.technicianId === technicianId
    );
  }

  async createReview(review: InsertReview): Promise<Review> {
    const id = randomUUID();
    const newReview: Review = { ...review, id };
    this.reviews.set(id, newReview);
    return newReview;
  }

  async getSlots(workshopId: string, date: string): Promise<Slot[]> {
    return Array.from(this.slots.values()).filter(
      (slot) => slot.workshopId === workshopId && slot.date === date
    );
  }

  async createSlot(slot: InsertSlot): Promise<Slot> {
    const id = randomUUID();
    const newSlot: Slot = { ...slot, id };
    this.slots.set(id, newSlot);
    return newSlot;
  }

  async updateSlot(id: string, slot: Partial<Slot>): Promise<Slot | undefined> {
    const existing = this.slots.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...slot };
    this.slots.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
