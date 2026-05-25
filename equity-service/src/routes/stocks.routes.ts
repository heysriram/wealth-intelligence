import { Router } from "express";

import { getStocks } from "../controllers/stocks.controller";

const router = Router();

router.get("/", getStocks);

export default router;