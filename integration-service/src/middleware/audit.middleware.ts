import { Request, Response, NextFunction }
from "express";

import { db } from "../config/db";

export const auditMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    const query = `
      INSERT INTO audit_logs
      (
        action,
        module_name,
        request_payload
      )

      VALUES ($1, $2, $3)
    `;

    const values = [
      req.method,

      req.originalUrl,

      JSON.stringify(req.body),
    ];

    await db.query(query, values);

  } catch (error) {

    console.log(
      "Audit log failed"
    );
  }

  next();
};