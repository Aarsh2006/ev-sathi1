import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User types
export type UserRole = "customer" | "workshop" | "technician" | "admin";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").$type<UserRole>().notNull().default("customer"),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Workshop model
export const workshops = pgTable("workshops", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  description: text("description"),
  rating: real("rating").default(4.5),
  totalReviews: integer("total_reviews").default(0),
  isVerified: boolean("is_verified").default(false),
  capacity: integer("capacity").notNull().default(10),
  currentLoad: integer("current_load").default(0),
  servicesOffered: text("services_offered").array(),
  evBrandsSupported: text("ev_brands_supported").array(),
  openingTime: text("opening_time").default("09:00"),
  closingTime: text("closing_time").default("18:00"),
  imageUrl: text("image_url"),
  latitude: real("latitude"),
  longitude: real("longitude"),
});

export const insertWorkshopSchema = createInsertSchema(workshops).omit({ id: true });
export type InsertWorkshop = z.infer<typeof insertWorkshopSchema>;
export type Workshop = typeof workshops.$inferSelect;

// Technician model
export const technicians = pgTable("technicians", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  workshopId: varchar("workshop_id"),
  specializations: text("specializations").array(),
  rating: real("rating").default(4.5),
  totalJobs: integer("total_jobs").default(0),
  isVerified: boolean("is_verified").default(false),
  isAvailable: boolean("is_available").default(true),
  experience: integer("experience").default(1),
  certifications: text("certifications").array(),
  imageUrl: text("image_url"),
  badges: text("badges").array(),
});

export const insertTechnicianSchema = createInsertSchema(technicians).omit({ id: true });
export type InsertTechnician = z.infer<typeof insertTechnicianSchema>;
export type Technician = typeof technicians.$inferSelect;

// Service types
export type ServiceType = "regular" | "battery" | "emergency" | "parts" | "inspection" | "repair";
export type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";

// Booking model
export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  workshopId: varchar("workshop_id").notNull(),
  technicianId: varchar("technician_id"),
  serviceType: text("service_type").$type<ServiceType>().notNull(),
  evBrand: text("ev_brand").notNull(),
  evModel: text("ev_model").notNull(),
  vehicleNumber: text("vehicle_number"),
  problemDescription: text("problem_description"),
  scheduledDate: text("scheduled_date").notNull(),
  scheduledTime: text("scheduled_time").notNull(),
  status: text("status").$type<BookingStatus>().notNull().default("pending"),
  estimatedCost: real("estimated_cost"),
  actualCost: real("actual_cost"),
  notes: text("notes"),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

// Emergency request model
export type EmergencyType = "breakdown" | "battery" | "jumpstart" | "towing" | "accident";
export type EmergencyStatus = "requested" | "dispatched" | "arrived" | "resolved" | "cancelled";

export const emergencyRequests = pgTable("emergency_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  emergencyType: text("emergency_type").$type<EmergencyType>().notNull(),
  description: text("description"),
  location: text("location").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  evBrand: text("ev_brand"),
  evModel: text("ev_model"),
  status: text("status").$type<EmergencyStatus>().notNull().default("requested"),
  assignedTechnicianId: varchar("assigned_technician_id"),
  estimatedArrival: text("estimated_arrival"),
  resolvedAt: text("resolved_at"),
});

export const insertEmergencyRequestSchema = createInsertSchema(emergencyRequests).omit({ id: true });
export type InsertEmergencyRequest = z.infer<typeof insertEmergencyRequestSchema>;
export type EmergencyRequest = typeof emergencyRequests.$inferSelect;

// Parts inventory model
export type PartCategory = "battery" | "motor" | "controller" | "charger" | "tires" | "brakes" | "lights" | "accessories";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export const parts = pgTable("parts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").$type<PartCategory>().notNull(),
  description: text("description"),
  price: real("price").notNull(),
  workshopId: varchar("workshop_id").notNull(),
  quantity: integer("quantity").notNull().default(0),
  stockStatus: text("stock_status").$type<StockStatus>().notNull().default("in_stock"),
  evBrandsCompatible: text("ev_brands_compatible").array(),
  imageUrl: text("image_url"),
});

export const insertPartSchema = createInsertSchema(parts).omit({ id: true });
export type InsertPart = z.infer<typeof insertPartSchema>;
export type Part = typeof parts.$inferSelect;

// Review model
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id").notNull(),
  customerName: text("customer_name").notNull(),
  workshopId: varchar("workshop_id"),
  technicianId: varchar("technician_id"),
  bookingId: varchar("booking_id"),
  rating: real("rating").notNull(),
  comment: text("comment"),
  tags: text("tags").array(),
  response: text("response"),
  createdAt: text("created_at").notNull(),
});

export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true });
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;

// Slot model for workshop scheduling
export const slots = pgTable("slots", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  workshopId: varchar("workshop_id").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  isAvailable: boolean("is_available").default(true),
  bookingId: varchar("booking_id"),
});

export const insertSlotSchema = createInsertSchema(slots).omit({ id: true });
export type InsertSlot = z.infer<typeof insertSlotSchema>;
export type Slot = typeof slots.$inferSelect;

// Service pricing model
export const servicePricing = pgTable("service_pricing", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  workshopId: varchar("workshop_id").notNull(),
  serviceType: text("service_type").$type<ServiceType>().notNull(),
  serviceName: text("service_name").notNull(),
  description: text("description"),
  basePrice: real("base_price").notNull(),
  estimatedDuration: text("estimated_duration"),
});

export const insertServicePricingSchema = createInsertSchema(servicePricing).omit({ id: true });
export type InsertServicePricing = z.infer<typeof insertServicePricingSchema>;
export type ServicePricing = typeof servicePricing.$inferSelect;
