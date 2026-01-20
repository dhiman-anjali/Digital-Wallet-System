import express from "express";
import * as walletHandler from "../../handlers/wallet-handler.js";

const walletRoute = express.Router();

walletRoute.post("/add-money", (req, res) => {
  walletHandler.addMoney(req, res)
});

walletRoute.post("/transfer-money", (req, res) => {
  walletHandler.transferMoney(req, res);
});

export default walletRoute;