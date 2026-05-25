import express from "express";

import { errorHandler }
from "./middleware/errorHandler";

import { notFoundHandler }
from "./middleware/notFoundHandler";

import { requestLogger }
from "./middleware/requestLogger";

import { routes } from "./routes";

import { auditMiddleware }
from "./middleware/audit.middleware";

import { loggerMiddleware }
from "./middleware/logger.middleware";

import dashboardRoutes
from "./routes/dashboard.routes";

import healthRoutes
from "./routes/health.routes";

export const createApp = () => {

  const app = express();

  app.disable("x-powered-by");

  app.use(express.json({
    limit: "1mb",
  }));

  app.use(express.urlencoded({
    extended: true,
  }));

  app.use(requestLogger);

  app.use(loggerMiddleware);

  app.use(auditMiddleware);

  // HEALTH ROUTE
  app.get("/health", (req, res) => {

    res.status(200).json({

      success: true,

      service: "integration-service",

      status: "healthy",

      timestamp: new Date(),
    });
  });

  // ROUTES
  app.use("/api", routes);

  app.use("/dashboard", dashboardRoutes);

  app.use("/health", healthRoutes);

  // ERROR HANDLERS LAST
  app.use(notFoundHandler);

  app.use(errorHandler);

  return app;
};

export default createApp;