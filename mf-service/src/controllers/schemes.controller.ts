import { Request, Response } from "express";

import { fetchSchemes } from "../services/schemes.service";

export const getSchemes = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const schemes = await fetchSchemes();

    res.status(200).json({
      success: true,
      data: schemes,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch schemes",
    });
  }
};