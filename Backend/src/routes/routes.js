import express from "express";
import { errorHandler, requireIdempotencyKey } from "../middlewares/error-middleware.js";
import walletRoute from "./api/wallet-routes.js";
import { connectMongo } from "../config/mongodb-connection.js";

export const app = express();

app.use(express.json());
app.use(requireIdempotencyKey);

export const startServer = async () => {

  await connectMongo();

  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
};

app.use("/wallet", walletRoute);
app.use(errorHandler)
