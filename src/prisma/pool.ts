
import "dotenv/config";
import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";

export const pool = new Pool({
  connectionString: process.env["DATABASE_URL"],
  max: 5,
  idleTimeoutMillis: 5000,
  connectionTimeoutMillis: 5000,
});

pool.on("error", (error) => {
  console.error("PostgreSQL pool error:", error.message);
});

attachDatabasePool(pool);
