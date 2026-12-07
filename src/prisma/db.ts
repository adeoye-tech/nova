
import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

const createDb = () =>
  postgres({
    contract,
    url: process.env["DATABASE_URL"]!,
    poolOptions: {
      connectionTimeoutMillis: 30000,
      idleTimeoutMillis: 10000,
    },
  });

export const db = createDb();
