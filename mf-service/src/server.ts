import dotenv from "dotenv";
dotenv.config();

import app from "./app";

const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {

  console.log(`MF Service Running on ${PORT}`);
});