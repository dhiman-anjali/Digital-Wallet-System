import mongoose from "mongoose";
import * as wallet from "../schemas/wallet.js";
import * as transaction from "../schemas/transaction.js";

export const addMoney = async ({ userId, amount, idempotencyKey }) => {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero");
  }

  const existingTransaction =
    await transaction.findByIdempotencyKey(idempotencyKey);
  if (existingTransaction) return existingTransaction;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await wallet.credit(userId, amount, session);

    const [transactions] = await transaction.createTransaction(
      {
        type: "CREDIT",
        toUser: userId,
        amount,
        idempotencyKey,
      },
      session,
    );

    await session.commitTransaction();
    return transactions;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

export const transferMoney = async ({
  fromUser,
  toUser,
  amount,
  idempotencyKey,
}) => {
  const existingTransaction =
    await transaction.findByIdempotencyKey(idempotencyKey);
  if (existingTransaction) return existingTransaction;

  if (fromUser === toUser) {
    throw new Error("Self transfer not allowed");
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const debited = await wallet.debit(fromUser, amount, session);
    if (!debited) throw new Error("Insufficient balance");

    await wallet.credit(toUser, amount, session);

    const [transactions] = await transaction.createTransaction(
      {
        type: "TRANSFER",
        fromUser,
        toUser,
        amount,
        idempotencyKey,
      },
      session,
    );

    await session.commitTransaction();
    return transactions;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};
