import { Request, Response }
from "express";

import { db } from "../config/db";

export const getMetrics = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const failedJobs =
      await db.query(`
        SELECT COUNT(*)
        FROM failed_jobs
      `);

    const auditLogs =
      await db.query(`
        SELECT COUNT(*)
        FROM audit_logs
      `);

    res.status(200).json({

      success: true,

      failed_jobs:
        failedJobs.rows[0].count,

      audit_logs:
        auditLogs.rows[0].count,

      timestamp:
        new Date(),
    });

  } catch (error) {

    res.status(500).json({
      success: false,
    });
  }
};