import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { HealthController } from "../controllers/healthController";

const healthController = new HealthController();

export const healthRouter = Router();

healthRouter.get("/", asyncHandler(healthController.getHealth));
