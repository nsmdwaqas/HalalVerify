import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { authenticateUser, generateToken } from "./auth";
import { authMiddleware, requireRole, type AuthRequest } from "./middleware";
import { insertUserSchema, insertRestaurantSchema, insertVerificationRequestSchema } from "@shared/schema";
import QRCode from "qrcode";
import multer from "multer";
import path from "path";
import fs from "fs";

const upload = multer({ dest: "uploads/" });

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }
      
      const user = await storage.createUser(userData);
      const token = generateToken(user);
      
      res.cookie("token", token, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });
      
      // Don't send password back
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const result = await authenticateUser(email, password);
      if (!result) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      res.cookie("token", result.token, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000 
      });
      
      const { password: _, ...userWithoutPassword } = result.user;
      res.json({ user: userWithoutPassword, token: result.token });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ success: true });
  });

  app.get("/api/auth/me", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mosque routes
  app.get("/api/mosques", async (req, res) => {
    try {
      const mosques = await storage.getAllMosques();
      res.json(mosques);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/mosques/:id", async (req, res) => {
    try {
      const mosque = await storage.getMosque(req.params.id);
      if (!mosque) {
        return res.status(404).json({ error: "Mosque not found" });
      }
      res.json(mosque);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Restaurant routes
  app.get("/api/restaurants", async (req, res) => {
    try {
      const filters = {
        status: req.query.status as string | undefined,
        mosqueId: req.query.mosqueId as string | undefined,
      };
      const restaurants = await storage.getAllRestaurants(filters);
      res.json(restaurants);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/restaurants/:id", async (req, res) => {
    try {
      const restaurant = await storage.getRestaurant(req.params.id);
      if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      res.json(restaurant);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/restaurants", authMiddleware, requireRole("restaurant_owner"), async (req: AuthRequest, res) => {
    try {
      const restaurantData = insertRestaurantSchema.parse({
        ...req.body,
        ownerUserId: req.user!.id,
      });
      
      const restaurant = await storage.createRestaurant(restaurantData);
      res.json(restaurant);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Verification request routes
  app.post("/api/verification-requests", authMiddleware, requireRole("restaurant_owner"), async (req: AuthRequest, res) => {
    try {
      const requestData = insertVerificationRequestSchema.parse(req.body);
      
      // Verify the restaurant belongs to the user
      const restaurant = await storage.getRestaurant(requestData.restaurantId);
      if (!restaurant || restaurant.ownerUserId !== req.user!.id) {
        return res.status(403).json({ error: "You don't own this restaurant" });
      }
      
      const verificationRequest = await storage.createVerificationRequest(requestData);
      res.json(verificationRequest);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/verification-requests/mosque/:mosqueId", authMiddleware, requireRole("mosque_admin"), async (req: AuthRequest, res) => {
    try {
      // Verify the mosque admin belongs to this mosque
      if (req.user!.mosqueId !== req.params.mosqueId) {
        return res.status(403).json({ error: "You don't manage this mosque" });
      }
      
      const requests = await storage.getVerificationRequestsByMosque(req.params.mosqueId);
      res.json(requests);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/verification-requests/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const request = await storage.getVerificationRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }
      
      // Verify access (either mosque admin or restaurant owner)
      if (req.user!.role === "mosque_admin" && req.user!.mosqueId !== request.mosqueId) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      if (req.user!.role === "restaurant_owner") {
        const restaurant = await storage.getRestaurant(request.restaurantId);
        if (!restaurant || restaurant.ownerUserId !== req.user!.id) {
          return res.status(403).json({ error: "Access denied" });
        }
      }
      
      res.json(request);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/verification-requests/:id/approve", authMiddleware, requireRole("mosque_admin"), async (req: AuthRequest, res) => {
    try {
      const request = await storage.getVerificationRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }
      
      if (req.user!.mosqueId !== request.mosqueId) {
        return res.status(403).json({ error: "You don't manage this mosque" });
      }
      
      const { checklistData, comments } = req.body;
      
      // Generate QR code
      const certificateUrl = `${req.protocol}://${req.get("host")}/certificate/${request.restaurantId}`;
      const qrCode = await QRCode.toDataURL(certificateUrl);
      
      // Update verification request
      await storage.updateVerificationRequest(req.params.id, {
        status: "approved",
        checklistData,
        comments,
        reviewedBy: req.user!.id,
        reviewedAt: new Date(),
      });
      
      // Update restaurant
      await storage.updateRestaurant(request.restaurantId, {
        status: "verified",
        verifiedByMosqueId: request.mosqueId,
        verifiedAt: new Date(),
        certificateQrUrl: qrCode,
      });
      
      res.json({ success: true, certificateUrl });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/verification-requests/:id/reject", authMiddleware, requireRole("mosque_admin"), async (req: AuthRequest, res) => {
    try {
      const request = await storage.getVerificationRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }
      
      if (req.user!.mosqueId !== request.mosqueId) {
        return res.status(403).json({ error: "You don't manage this mosque" });
      }
      
      const { comments } = req.body;
      
      await storage.updateVerificationRequest(req.params.id, {
        status: "rejected",
        comments,
        reviewedBy: req.user!.id,
        reviewedAt: new Date(),
      });
      
      await storage.updateRestaurant(request.restaurantId, {
        status: "rejected",
      });
      
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // File upload
  app.post("/api/upload", authMiddleware, upload.single("file"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
  });

  // Serve uploaded files
  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use("/uploads", express.static("uploads"));

  const httpServer = createServer(app);
  return httpServer;
}
