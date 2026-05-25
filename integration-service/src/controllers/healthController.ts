import { Request, Response } from "express";
import { HealthService } from "../services/healthService";

const healthService = new HealthService();

export class HealthController {
  async getHealth(_request: Request, response: Response) {
    const health = await healthService.getHealth();
    response.status(health.status === "ok" ? 200 : 503).json(health);
  }
}
