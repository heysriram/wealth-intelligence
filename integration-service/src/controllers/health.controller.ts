import axios from "axios";

import { Request, Response }
from "express";

export const getServicesHealth =
async (
  req: Request,
  res: Response
): Promise<void> => {

  let equity = "DOWN";

  let mf = "DOWN";

  try {

    await axios.get(
      `${process.env.EQUITY_SERVICE_URL}/health`
    );

    equity = "UP";

  } catch {}

  try {

    await axios.get(
      `${process.env.MF_SERVICE_URL}/health`
    );

    mf = "UP";

  } catch {}

  res.status(200).json({

    success: true,

    services: {

      equity_service: equity,

      mf_service: mf,
    },
  });
};