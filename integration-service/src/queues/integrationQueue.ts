import { redisClient } from "../config/redis";
import { env } from "../config/env";

export type IntegrationJobPayload = {
  provider: string;
  action: string;
  payload: Record<string, unknown>;
};

const queueKey = `${env.redisKeyPrefix}:integration-jobs`;

export const integrationQueue = {
  enqueue: async (job: IntegrationJobPayload) => {
    await redisClient.lPush(queueKey, JSON.stringify(job));
  },

  dequeue: async () => {
    const rawJob = await redisClient.rPop(queueKey);
    return rawJob ? (JSON.parse(rawJob) as IntegrationJobPayload) : null;
  }
};
