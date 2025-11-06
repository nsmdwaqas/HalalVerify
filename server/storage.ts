import { db } from "./db";
import { users, mosques, restaurants, verificationRequests } from "@shared/schema";
import type { 
  User, 
  InsertUser, 
  Mosque, 
  InsertMosque, 
  Restaurant, 
  InsertRestaurant,
  VerificationRequest,
  InsertVerificationRequest
} from "@shared/schema";
import { eq, and } from "drizzle-orm";
import { hashPassword } from "./auth";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Mosques
  getMosque(id: string): Promise<Mosque | undefined>;
  getAllMosques(): Promise<Mosque[]>;
  createMosque(mosque: InsertMosque): Promise<Mosque>;
  
  // Restaurants
  getRestaurant(id: string): Promise<Restaurant | undefined>;
  getAllRestaurants(filters?: { status?: string; mosqueId?: string }): Promise<Restaurant[]>;
  getRestaurantsByOwner(ownerUserId: string): Promise<Restaurant[]>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  updateRestaurant(id: string, data: Partial<Restaurant>): Promise<Restaurant | undefined>;
  
  // Verification Requests
  getVerificationRequest(id: string): Promise<VerificationRequest | undefined>;
  getVerificationRequestsByMosque(mosqueId: string): Promise<VerificationRequest[]>;
  getVerificationRequestsByRestaurant(restaurantId: string): Promise<VerificationRequest[]>;
  createVerificationRequest(request: InsertVerificationRequest): Promise<VerificationRequest>;
  updateVerificationRequest(id: string, data: Partial<VerificationRequest>): Promise<VerificationRequest | undefined>;
}

export class DbStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const hashedPassword = await hashPassword(insertUser.password);
    const result = await db.insert(users).values({
      ...insertUser,
      password: hashedPassword,
    }).returning();
    return result[0];
  }

  // Mosques
  async getMosque(id: string): Promise<Mosque | undefined> {
    const result = await db.select().from(mosques).where(eq(mosques.id, id));
    return result[0];
  }

  async getAllMosques(): Promise<Mosque[]> {
    return await db.select().from(mosques);
  }

  async createMosque(mosque: InsertMosque): Promise<Mosque> {
    const result = await db.insert(mosques).values(mosque).returning();
    return result[0];
  }

  // Restaurants
  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    const result = await db.select().from(restaurants).where(eq(restaurants.id, id));
    return result[0];
  }

  async getAllRestaurants(filters?: { status?: string; mosqueId?: string }): Promise<Restaurant[]> {
    if (filters?.status && filters?.mosqueId) {
      return await db.select().from(restaurants).where(
        and(
          eq(restaurants.status, filters.status as any),
          eq(restaurants.verifiedByMosqueId, filters.mosqueId)
        )
      );
    } else if (filters?.status) {
      return await db.select().from(restaurants).where(eq(restaurants.status, filters.status as any));
    } else if (filters?.mosqueId) {
      return await db.select().from(restaurants).where(eq(restaurants.verifiedByMosqueId, filters.mosqueId));
    }
    
    return await db.select().from(restaurants);
  }

  async getRestaurantsByOwner(ownerUserId: string): Promise<Restaurant[]> {
    return await db.select().from(restaurants).where(eq(restaurants.ownerUserId, ownerUserId));
  }

  async createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant> {
    const result = await db.insert(restaurants).values(restaurant).returning();
    return result[0];
  }

  async updateRestaurant(id: string, data: Partial<Restaurant>): Promise<Restaurant | undefined> {
    const result = await db.update(restaurants)
      .set(data)
      .where(eq(restaurants.id, id))
      .returning();
    return result[0];
  }

  // Verification Requests
  async getVerificationRequest(id: string): Promise<VerificationRequest | undefined> {
    const result = await db.select().from(verificationRequests).where(eq(verificationRequests.id, id));
    return result[0];
  }

  async getVerificationRequestsByMosque(mosqueId: string): Promise<VerificationRequest[]> {
    return await db.select().from(verificationRequests).where(eq(verificationRequests.mosqueId, mosqueId));
  }

  async getVerificationRequestsByRestaurant(restaurantId: string): Promise<VerificationRequest[]> {
    return await db.select().from(verificationRequests).where(eq(verificationRequests.restaurantId, restaurantId));
  }

  async createVerificationRequest(request: InsertVerificationRequest): Promise<VerificationRequest> {
    const result = await db.insert(verificationRequests).values(request).returning();
    return result[0];
  }

  async updateVerificationRequest(id: string, data: Partial<VerificationRequest>): Promise<VerificationRequest | undefined> {
    const result = await db.update(verificationRequests)
      .set(data)
      .where(eq(verificationRequests.id, id))
      .returning();
    return result[0];
  }
}

export const storage = new DbStorage();
