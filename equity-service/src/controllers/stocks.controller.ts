import { Request, Response } from "express";

import { fetchStocks } from "../services/stocks.service";

export const getStocks = async (
  req: Request,
  res: Response
) => {
  try {
    const stocks = await fetchStocks();

    res.status(200).json({
      success: true,
      data: stocks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch stocks",
    });
  }
};