import { db } from "../config/db";

export const getAllStocks = async () => {

  const result = await db.query(`
    SELECT * FROM equity_stocks
  `);

  return result.rows;
};