import { db } from "../config/db";

export const getCustomerHoldings = async (
  customerRef: string
) => {

  const query = `
    SELECT
        mh.holding_id,
        mh.units,
        mh.invested_amount,

        ms.scheme_name,
        ms.risk_level

    FROM mf_holdings mh

    JOIN mf_schemes ms
    ON mh.scheme_id = ms.scheme_id

    WHERE mh.customer_ref = $1
  `;

  const result = await db.query(query, [customerRef]);

  return result.rows;
};

export const createHolding = async (
  data: any
) => {

  const query = `
    INSERT INTO mf_holdings
    (
      customer_ref,
      scheme_id,
      units,
      invested_amount,
      investment_date
    )

    VALUES ($1, $2, $3, $4, CURRENT_DATE)

    RETURNING *
  `;

  const values = [
    data.customer_ref,
    data.scheme_id,
    data.units,
    data.invested_amount,
  ];

  const result = await db.query(query, values);

  return result.rows[0];
};