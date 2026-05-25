import { createServer } from "http";
import { createApp } from "./app";
import { env } from "./config/env";
import { connectPostgres, disconnectPostgres } from "./config/postgres";
import { connectRedis, disconnectRedis } from "./config/redis";
import { logger } from "./utils/logger";

const startServer = async () => {
  await Promise.all([connectPostgres(), connectRedis()]);

  const app = createApp();
  const server = createServer(app);

  server.listen(env.port, () => {
    logger.info(`integration-service listening on port ${env.port}`);
  });

  const shutdown = async (signal: NodeJS.Signals) => {
    logger.info(`${signal} received. Shutting down integration-service.`);

    server.close(async (error?: Error) => {
      if (error) {
        logger.error("HTTP server shutdown failed", { error });
        process.exit(1);
      }

      await Promise.allSettled([disconnectPostgres(), disconnectRedis()]);
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
};

startServer().catch((error) => {
  logger.error("Failed to start integration-service", { error });
  process.exit(1);
});
