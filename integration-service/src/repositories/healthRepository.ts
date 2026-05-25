import { executeQuery } from "../config/postgres";
import { redisClient } from "../config/redis";

type DependencyStatus = "ok" | "error";

export class HealthRepository {
  async checkPostgres(): Promise<DependencyStatus> {
    try {
      await executeQuery("SELECT 1");
      return "ok";
    } catch {
      return "error";
    }
  }

  async checkRedis(): Promise<DependencyStatus> {
    try {
      await redisClient.ping();
      return "ok";
    } catch {
      return "error";
    }
  }
}
