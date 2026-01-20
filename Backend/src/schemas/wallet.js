import Wallet from "../models/wallet.js";

export const credit = (userId, amount, session) =>
  Wallet.updateOne(
    { userId },
    { $inc: { balance: amount } },
    { upsert: true, session }
  );

export const debit = (userId, amount, session) =>
  Wallet.findOneAndUpdate(
    { userId, balance: { $gte: amount } },
    { $inc: { balance: -amount } },
    { session }
  );
