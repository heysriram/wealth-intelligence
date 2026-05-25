import { Router } from "express";

import {
  createHoldingController,
  getHoldings,
} from "../controllers/holdings.controller";

const router = Router();

router.get("/:customerRef", getHoldings);

router.post("/", createHoldingController);

export default router;