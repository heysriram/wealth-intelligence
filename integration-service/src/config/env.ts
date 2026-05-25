import dotenv from "dotenv";

dotenv.config();

const parseNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: parseNumber(process.env.PORT, 4000),
  databaseUrl:
    process.env.DATABASE_URL ??
    "postgres://postgres:postgres@localhost:5432/integration_service",
  postgresPoolMax: parseNumber(process.env.POSTGRES_POOL_MAX, 10),
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  redisKeyPrefix: process.env.REDIS_KEY_PREFIX ?? "integration-service",
  requestTimeoutMs: parseNumber(process.env.REQUEST_TIMEOUT_MS, 30000),
  logLevel: process.env.LOG_LEVEL ?? "info"
} as const;

export type Env = typeof env;
