import { db } from "../config/db";

export const getInvestorHoldings = async (
  investorId: string
) => {

  const query = `
    SELECT
        eh.holding_id,
        eh.quantity,
        eh.avg_buy_price,

        es.stock_symbol,
        es.company_name

    FROM equity_holdings eh

    JOIN equity_stocks es
    ON eh.stock_id = es.stock_id

    WHERE eh.investor_id = $1
  `;

  const result = await db.query(query, [investorId]);

  return result.rows;
};
export const createHolding = async (
  data: any
) => {

  const query = `
    INSERT INTO equity_holdings
    (
      investor_id,
      stock_id,
      quantity,
      avg_buy_price
    )

    VALUES ($1, $2, $3, $4)

    RETURNING *
  `;

  const values = [
    data.investor_id,
    data.stock_id,
    data.quantity,
    data.avg_buy_price,
  ];

  const result = await db.query(query, values);

  return result.rows[0];
};