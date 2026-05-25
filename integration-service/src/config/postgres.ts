import { Pool, QueryResult, QueryResultRow } from "pg";
import { env } from "./env";
import { logger } from "../utils/logger";

export const postgresPool = new Pool({
  connectionString: env.databaseUrl,
  max: env.postgresPoolMax
});

postgresPool.on("error", (error) => {
  logger.error("Unexpected PostgreSQL pool error", { error });
});

export const connectPostgres = async () => {
  const client = await postgresPool.connect();
  try {
    await client.query("SELECT 1");
    logger.info("PostgreSQL connection established");
  } finally {
    client.release();
  }
};

export const query = <T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> => postgresPool.query<T>(text, params);

export const disconnectPostgres = async () => {
  await postgresPool.end();
  logger.info("PostgreSQL connection closed");
};
