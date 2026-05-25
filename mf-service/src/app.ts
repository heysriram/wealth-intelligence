import express from "express";

import holdingsRoutes from "./routes/holdings.routes";
import schemesRoutes from "./routes/schemes.routes";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {

  res.status(200).json({
    success: true,
    service: "mf-service",
    status: "running",
  });
});

app.use("/mf/holdings", holdingsRoutes);

app.use("/mf/schemes", schemesRoutes);

export default app;