import { Router } from "express";

import {
  createHoldingController,
  getHoldings,
} from "../controllers/holdings.controller";

const router = Router();

router.get("/:investorId", getHoldings);

router.post("/", createHoldingController);

export default router;