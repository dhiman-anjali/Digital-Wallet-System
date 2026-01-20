import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  type: { type: String, enum: ["CREDIT", "TRANSFER"] },
  fromUser: String,
  toUser: String,
  amount: Number,
  idempotencyKey: { type: String, unique: true }
}, { timestamps: true });

export default mongoose.model("Transaction", transactionSchema);
