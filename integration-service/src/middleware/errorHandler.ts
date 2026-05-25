import { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError";
import { logger } from "../utils/logger";

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const message = error instanceof AppError ? error.message : "Internal server error";

  logger.error(message, { error });

  response.status(statusCode).json({
    error: {
      message,
      statusCode
    }
  });
};
