import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertWorkshopSchema, 
  insertTechnicianSchema, 
  insertBookingSchema,
  insertEmergencyRequestSchema,
  insertPartSchema,
  insertReviewSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Workshops
  app.get("/api/workshops", async (req, res) => {
    try {
      const workshops = await storage.getWorkshops();
      res.json(workshops);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch workshops" });
    }
  });

  app.get("/api/workshops/:id", async (req, res) => {
    try {
      const workshop = await storage.getWorkshop(req.params.id);
      if (!workshop) {
        return res.status(404).json({ error: "Workshop not found" });
      }
      res.json(workshop);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch workshop" });
    }
  });

  app.post("/api/workshops", async (req, res) => {
    try {
      const data = insertWorkshopSchema.parse(req.body);
      const workshop = await storage.createWorkshop(data);
      res.status(201).json(workshop);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create workshop" });
    }
  });

  app.patch("/api/workshops/:id", async (req, res) => {
    try {
      const workshop = await storage.updateWorkshop(req.params.id, req.body);
      if (!workshop) {
        return res.status(404).json({ error: "Workshop not found" });
      }
      res.json(workshop);
    } catch (error) {
      res.status(500).json({ error: "Failed to update workshop" });
    }
  });

  // Technicians
  app.get("/api/technicians", async (req, res) => {
    try {
      const technicians = await storage.getTechnicians();
      res.json(technicians);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch technicians" });
    }
  });

  app.get("/api/technicians/:id", async (req, res) => {
    try {
      const technician = await storage.getTechnician(req.params.id);
      if (!technician) {
        return res.status(404).json({ error: "Technician not found" });
      }
      res.json(technician);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch technician" });
    }
  });

  app.post("/api/technicians", async (req, res) => {
    try {
      const data = insertTechnicianSchema.parse(req.body);
      const technician = await storage.createTechnician(data);
      res.status(201).json(technician);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create technician" });
    }
  });

  app.patch("/api/technicians/:id", async (req, res) => {
    try {
      const technician = await storage.updateTechnician(req.params.id, req.body);
      if (!technician) {
        return res.status(404).json({ error: "Technician not found" });
      }
      res.json(technician);
    } catch (error) {
      res.status(500).json({ error: "Failed to update technician" });
    }
  });

  // Bookings
  app.get("/api/bookings", async (req, res) => {
    try {
      const { workshopId, customerId } = req.query;
      let bookings;
      
      if (workshopId) {
        bookings = await storage.getBookingsByWorkshop(workshopId as string);
      } else if (customerId) {
        bookings = await storage.getBookingsByCustomer(customerId as string);
      } else {
        bookings = await storage.getBookings();
      }
      
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booking" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const data = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(data);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  app.patch("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.updateBooking(req.params.id, req.body);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to update booking" });
    }
  });

  // Emergency Requests
  app.get("/api/emergency", async (req, res) => {
    try {
      const requests = await storage.getEmergencyRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch emergency requests" });
    }
  });

  app.get("/api/emergency/:id", async (req, res) => {
    try {
      const request = await storage.getEmergencyRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ error: "Emergency request not found" });
      }
      res.json(request);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch emergency request" });
    }
  });

  app.post("/api/emergency", async (req, res) => {
    try {
      const data = insertEmergencyRequestSchema.parse(req.body);
      const request = await storage.createEmergencyRequest(data);
      res.status(201).json(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create emergency request" });
    }
  });

  app.patch("/api/emergency/:id", async (req, res) => {
    try {
      const request = await storage.updateEmergencyRequest(req.params.id, req.body);
      if (!request) {
        return res.status(404).json({ error: "Emergency request not found" });
      }
      res.json(request);
    } catch (error) {
      res.status(500).json({ error: "Failed to update emergency request" });
    }
  });

  // Parts
  app.get("/api/parts", async (req, res) => {
    try {
      const { workshopId } = req.query;
      let parts;
      
      if (workshopId) {
        parts = await storage.getPartsByWorkshop(workshopId as string);
      } else {
        parts = await storage.getParts();
      }
      
      res.json(parts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch parts" });
    }
  });

  app.get("/api/parts/:id", async (req, res) => {
    try {
      const part = await storage.getPart(req.params.id);
      if (!part) {
        return res.status(404).json({ error: "Part not found" });
      }
      res.json(part);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch part" });
    }
  });

  app.post("/api/parts", async (req, res) => {
    try {
      const data = insertPartSchema.parse(req.body);
      const part = await storage.createPart(data);
      res.status(201).json(part);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create part" });
    }
  });

  app.patch("/api/parts/:id", async (req, res) => {
    try {
      const part = await storage.updatePart(req.params.id, req.body);
      if (!part) {
        return res.status(404).json({ error: "Part not found" });
      }
      res.json(part);
    } catch (error) {
      res.status(500).json({ error: "Failed to update part" });
    }
  });

  // Reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      const { workshopId, technicianId } = req.query;
      let reviews;
      
      if (workshopId) {
        reviews = await storage.getReviewsByWorkshop(workshopId as string);
      } else if (technicianId) {
        reviews = await storage.getReviewsByTechnician(technicianId as string);
      } else {
        reviews = await storage.getReviews();
      }
      
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const data = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(data);
      res.status(201).json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create review" });
    }
  });

  // Slots
  app.get("/api/slots", async (req, res) => {
    try {
      const { workshopId, date } = req.query;
      if (!workshopId || !date) {
        return res.status(400).json({ error: "workshopId and date are required" });
      }
      const slots = await storage.getSlots(workshopId as string, date as string);
      res.json(slots);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch slots" });
    }
  });

  return httpServer;
}
