import { db } from "../config/db";

export const insertFailedJob = async (
  data: any
) => {

  const query = `
    INSERT INTO failed_jobs
    (
      service_name,
      endpoint,
      payload,
      error_message,
      retry_count,
      status
    )

    VALUES ($1, $2, $3, $4, $5, $6)
  `;

  const values = [
    data.service_name,
    data.endpoint,
    JSON.stringify(data.payload),
    data.error_message,
    0,
    "PENDING",
  ];

  await db.query(query, values);
};

export const getPendingJobs = async () => {

  const result = await db.query(`
    SELECT * FROM failed_jobs
    WHERE status = 'PENDING'
  `);

  return result.rows;
};

export const markJobSuccess = async (
  jobId: number
) => {

  await db.query(
    `
    UPDATE failed_jobs
    SET status = 'SUCCESS'
    WHERE job_id = $1
    `,
    [jobId]
  );
};