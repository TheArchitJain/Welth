import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;

export const db =
    // console.log("DB URL:", process.env.DATABASE_URL);
globalForPrisma.prisma ||
    new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = db;
}