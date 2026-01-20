import Transaction from "../models/transaction.js";

export const findByIdempotencyKey = (key) =>
  Transaction.findOne({ idempotencyKey: key });

export const createTransaction = (payload, session) =>
  Transaction.create([payload], { session });
