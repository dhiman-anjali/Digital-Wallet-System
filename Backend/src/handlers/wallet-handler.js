import * as walletService from "../services/wallet-service.js";

export const addMoney = async (req, res, next) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const idempotencyKey = req.headers["x-idempotency-key"];

    const addMoney = await walletService.addMoney({
      userId,
      amount,
      idempotencyKey,
    });

    res.status(201).json(addMoney);
  } catch (err) {
    next(err);
  }
};

export const transferMoney = async (req, res, next) => {
  try {
    const { fromUser, toUser, amount } = req.body;

    if (!fromUser || !toUser) {
      return res.status(400).json({ message: "User IDs are required" });
    }

    if (fromUser === toUser) {
      return res.status(400).json({ message: "Cannot transfer to same user" });
    }

    if (typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({ message: "Invalid transfer amount" });
    }

    const idempotencyKey = req.headers["x-idempotency-key"];

    const transferMoney = await walletService.transferMoney({
      fromUser,
      toUser,
      amount,
      idempotencyKey,
    });

    res.status(201).json(transferMoney);
  } catch (err) {
    next(err);
  }
};
