
import prisma from "./config/prisma.js";

async function testDatabase() {
  try {
    await prisma.$connect();

    const result = await prisma.$queryRaw`SELECT 1`;

    console.log("Database connected successfully!");
    console.log("Test query result:", result);
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();
