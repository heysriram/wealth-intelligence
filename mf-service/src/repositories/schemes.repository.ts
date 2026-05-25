import { db } from "../config/db";

export const getAllSchemes = async () => {

  const result = await db.query(`
    SELECT * FROM mf_schemes
  `);

  return result.rows;
};