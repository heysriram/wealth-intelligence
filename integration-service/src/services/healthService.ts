import { HealthRepository } from "../repositories/healthRepository";

export type HealthStatus = {
  service: string;
  status: "ok" | "degraded";
  dependencies: {
    postgres: "ok" | "error";
    redis: "ok" | "error";
  };
  uptimeSeconds: number;
  timestamp: string;
};

export class HealthService {
  constructor(private readonly healthRepository = new HealthRepository()) {}

  async getHealth(): Promise<HealthStatus> {
    const [postgres, redis] = await Promise.all([
      this.healthRepository.checkPostgres(),
      this.healthRepository.checkRedis()
    ]);

    return {
      service: "integration-service",
      status: postgres === "ok" && redis === "ok" ? "ok" : "degraded",
      dependencies: { postgres, redis },
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString()
    };
  }
}
