import app from "./app.js";
import { env } from "./app/config/env.js";
import { prisma } from "./app/config/prisma.js";

async function bootstrap(): Promise<void> {
  try {
    app.listen(env.port, () => {
      console.log(`Backend server running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

void bootstrap();
