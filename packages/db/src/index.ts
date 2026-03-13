import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import dotenv from "dotenv";

dotenv.config();


// Ensure the database URL is provided
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in the environment variables.");
}

// Create the Neon SQL client
const sql = neon(process.env.DATABASE_URL);

// Initialize Drizzle with the schema for relational queries
export const db = drizzle(sql, { schema });

// Export the schema so other packages (like your API) can use it for types/inserts
export * from './schema';