import { integrationQueue } from "../queues/integrationQueue";
import { logger } from "../utils/logger";

export const processNextIntegrationJob = async () => {
  const job = await integrationQueue.dequeue();

  if (!job) {
    return null;
  }

  logger.info("Processing integration job", {
    provider: job.provider,
    action: job.action
  });

  return job;
};
