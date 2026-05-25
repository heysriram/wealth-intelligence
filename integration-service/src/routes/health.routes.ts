import { Router } from "express";

import { getServicesHealth }
from "../controllers/health.controller";

const router = Router();

router.get("/services", getServicesHealth);

export default router;