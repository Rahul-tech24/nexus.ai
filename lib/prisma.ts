import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: ['query', 'error', 'warn'],
  });

// FIREWALL: Prevents Next.js Turbopack from instantiating this in the browser
if (process.env.NODE_ENV !== "production" && typeof window === 'undefined') {
  globalForPrisma.prisma = prisma;
}

export default prisma;