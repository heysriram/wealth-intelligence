import { Request, Response } from "express";

import {
  addHolding,
  fetchInvestorHoldings,
} from "../services/holdings.service";

export const getHoldings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const investorId = req.params.investorId as string;

    const holdings = await fetchInvestorHoldings(investorId);

    res.status(200).json({
      success: true,
      data: holdings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch holdings",
    });
  }
};

export const createHoldingController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const holding = await addHolding(req.body);

    res.status(201).json({
      success: true,
      data: holding,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create holding",
    });
  }
};