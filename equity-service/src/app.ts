import express from "express";

import holdingsRoutes from "./routes/holdings.routes";
import stocksRoutes from "./routes/stocks.routes";

const app = express();

app.use(express.json());

app.use("/equity/holdings", holdingsRoutes);

app.use("/equity/stocks", stocksRoutes);
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "equity-service",
    status: "running",
  });
});

export default app;