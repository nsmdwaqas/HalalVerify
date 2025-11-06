import { db } from "./db";
import { users, mosques, restaurants, verificationRequests } from "@shared/schema";
import { hashPassword } from "./auth";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Create mosques
    const [centralMosque] = await db.insert(mosques).values({
      name: "Central Mosque",
      address: "789 Mosque Street, Downtown, NY 10001",
      lat: "40.7150",
      lng: "-74.0070",
      contactEmail: "admin@centralmosque.org",
      contactPhone: "(555) 100-0001",
    }).returning();

    const [downtownMosque] = await db.insert(mosques).values({
      name: "Downtown Islamic Center",
      address: "456 Center Ave, Midtown, NY 10002",
      lat: "40.7200",
      lng: "-74.0100",
      contactEmail: "contact@downtownislamic.org",
      contactPhone: "(555) 100-0002",
    }).returning();

    const [communityMosque] = await db.insert(mosques).values({
      name: "Community Mosque",
      address: "321 Park Road, Uptown, NY 10003",
      lat: "40.7300",
      lng: "-74.0050",
      contactEmail: "info@communitymosque.org",
      contactPhone: "(555) 100-0003",
    }).returning();

    console.log("✅ Created mosques");

    // Create users
    const hashedPassword = await hashPassword("password123");

    const [mosqueAdmin] = await db.insert(users).values({
      email: "admin@centralmosque.org",
      password: hashedPassword,
      name: "Imam Ahmed",
      role: "mosque_admin",
      mosqueId: centralMosque.id,
    }).returning();

    const [restaurantOwner1] = await db.insert(users).values({
      email: "owner@meditgrill.com",
      password: hashedPassword,
      name: "Maria Garcia",
      role: "restaurant_owner",
    }).returning();

    const [restaurantOwner2] = await db.insert(users).values({
      email: "owner@spicepalace.com",
      password: hashedPassword,
      name: "Raj Patel",
      role: "restaurant_owner",
    }).returning();

    const [regularUser] = await db.insert(users).values({
      email: "user@example.com",
      password: hashedPassword,
      name: "John Smith",
      role: "user",
    }).returning();

    console.log("✅ Created users");

    // Create verified restaurants
    const [restaurant1] = await db.insert(restaurants).values({
      name: "Mediterranean Grill",
      cuisineType: "Middle Eastern, Mediterranean",
      description: "Authentic Mediterranean cuisine prepared with halal ingredients. Our kitchen follows strict halal guidelines and all meat is sourced from certified halal suppliers.",
      address: "123 Main Street, Downtown, NY 10001",
      lat: "40.7128",
      lng: "-74.0060",
      phone: "(555) 123-4567",
      ownerUserId: restaurantOwner1.id,
      status: "verified",
      verifiedByMosqueId: centralMosque.id,
      verifiedAt: new Date("2024-01-15"),
      imageUrls: ["/uploads/restaurant1.jpg"],
    }).returning();

    const [restaurant2] = await db.insert(restaurants).values({
      name: "Spice Palace",
      cuisineType: "Indian, Pakistani",
      description: "Traditional Indian and Pakistani cuisine with authentic halal preparation methods.",
      address: "456 Park Avenue, Midtown, NY 10002",
      lat: "40.7200",
      lng: "-74.0100",
      phone: "(555) 234-5678",
      ownerUserId: restaurantOwner2.id,
      status: "verified",
      verifiedByMosqueId: downtownMosque.id,
      verifiedAt: new Date("2024-01-10"),
      imageUrls: ["/uploads/restaurant2.jpg"],
    }).returning();

    const [restaurant3] = await db.insert(restaurants).values({
      name: "Halal Corner",
      cuisineType: "Turkish, Mediterranean",
      description: "Family-owned Turkish restaurant serving authentic halal dishes.",
      address: "789 Broadway, Upper West, NY 10003",
      lat: "40.7080",
      lng: "-74.0020",
      phone: "(555) 345-6789",
      ownerUserId: restaurantOwner1.id,
      status: "verified",
      verifiedByMosqueId: communityMosque.id,
      verifiedAt: new Date("2024-01-05"),
      imageUrls: ["/uploads/restaurant3.jpg"],
    }).returning();

    console.log("✅ Created verified restaurants");

    // Create pending restaurant and verification request
    const [pendingRestaurant] = await db.insert(restaurants).values({
      name: "New Halal Bistro",
      cuisineType: "Mediterranean, French",
      description: "Modern fusion of Mediterranean and French cuisine with halal ingredients.",
      address: "123 Oak Street, Downtown, NY 10004",
      lat: "40.7250",
      lng: "-74.0090",
      phone: "(555) 456-7890",
      ownerUserId: restaurantOwner2.id,
      status: "pending",
    }).returning();

    await db.insert(verificationRequests).values({
      restaurantId: pendingRestaurant.id,
      mosqueId: centralMosque.id,
      status: "pending",
      docs: ["/uploads/doc1.jpg", "/uploads/doc2.jpg"],
    });

    console.log("✅ Created pending verification request");

    console.log("\n📋 Test Credentials:");
    console.log("Mosque Admin: admin@centralmosque.org / password123");
    console.log("Restaurant Owner 1: owner@meditgrill.com / password123");
    console.log("Restaurant Owner 2: owner@spicepalace.com / password123");
    console.log("Regular User: user@example.com / password123");
    console.log("\n✅ Database seeded successfully!");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  } finally {
    process.exit(0);
  }
}

seed();
