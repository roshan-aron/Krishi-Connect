// Prisma Client singleton — Prisma v5 style (no adapter required)
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ log: ["error"] });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

// ── Cached DB availability check (2s timeout, re-checked every 10s) ──────────
let _dbOk: boolean | null = null;
let _lastCheck = 0;

export async function isDatabaseAvailable(): Promise<boolean> {
  const now = Date.now();
  if (_dbOk !== null && now - _lastCheck < 10_000) return _dbOk;
  try {
    await Promise.race([
      prisma.$queryRaw`SELECT 1`,
      new Promise<never>((_, rej) => setTimeout(() => rej(new Error("timeout")), 2000)),
    ]);
    _dbOk = true;
  } catch {
    _dbOk = false;
  }
  _lastCheck = now;
  return _dbOk;
}
