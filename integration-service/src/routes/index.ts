import { Router } from "express";
import { healthRouter } from "./healthRoutes";

export const routes = Router();

routes.use("/health", healthRouter);
