import {
  Pool,
  QueryResult,
  QueryResultRow,
} from "pg";

export const postgresPool = new Pool({
  connectionString:
    process.env.DATABASE_URL,
});

postgresPool.on(
  "error",
  (error: Error) => {

    console.log(
      "PostgreSQL Error:",
      error.message
    );
  }
);

export const connectPostgres = async () => {

  try {

    const client =
      await postgresPool.connect();

    console.log(
      "PostgreSQL Connected"
    );

    client.release();

  } catch (error) {

    console.log(
      "PostgreSQL Connection Failed"
    );
  }
};

export const disconnectPostgres =
async () => {

  try {

    await postgresPool.end();

    console.log(
      "PostgreSQL Disconnected"
    );

  } catch (error) {

    console.log(
      "PostgreSQL Disconnect Failed"
    );
  }
};

export const executeQuery = async <
  T extends QueryResultRow
>(
  queryText: string,
  params?: any[]
): Promise<QueryResult<T>> => {

  return postgresPool.query<T>(
    queryText,
    params
  );
};