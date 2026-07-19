import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getDb, getClient } from "./db.js";

let auth;

export function initAuth() {
  const db = getDb();
  const client = getClient();
  
  auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:5000",
    secret: process.env.BETTER_AUTH_SECRET || "velora-secret-key-change-in-production",
    trustedOrigins: [process.env.FRONTEND_URL || "http://localhost:3000"],
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "user",
          input: false,
          returned: true,
        },
        photo: {
          type: "string",
          required: false,
          defaultValue: "",
          input: true,
          returned: true,
        },
        phone: {
          type: "string",
          required: false,
          defaultValue: "",
          input: false,
          returned: true,
        },
        address: {
          type: "string",
          required: false,
          defaultValue: "",
          input: false,
          returned: true,
        },
      },
    },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID || "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      },
    },
  });
  
  return auth;
}

export function getAuth() {
  if (!auth) throw new Error("Auth not initialized. Call initAuth() first.");
  return auth;
}
