import "dotenv/config";
import { auth } from "../lib/auth";
import { db } from "../db";
import { user } from "@/auth-schema";
import { eq } from "drizzle-orm";

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const adminName = "Admin User";

  console.log(`Checking for admin: ${adminEmail}...`);

  const existing = await db
    .select()
    .from(user)
    .where(eq(user.email, adminEmail))
    .limit(1);

  if (existing.length > 0) {
    console.log("Admin already exists. Updating role to admin...");
    await db
      .update(user)
      .set({ role: "admin" })
      .where(eq(user.email, adminEmail));
    console.log("Admin role updated.");
    return;
  }

  console.log("Creating admin user...");
  try {
    await auth.api.signUpEmail({
      body: {
        email: adminEmail,
        password: adminPassword,
        name: adminName,
        username: "admin",
      },
    });

    await db
      .update(user)
      .set({ role: "admin" })
      .where(eq(user.email, adminEmail));
    console.log("Admin created successfully!");
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
  } catch (error) {
    console.error("Failed to seed admin:", error);
  }
}

seedAdmin();
