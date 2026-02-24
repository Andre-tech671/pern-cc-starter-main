import 'dotenv/config';
import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';

// Ensure the environment variable exists
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required');
}

// Use the connection string directly (no "!")
const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql);