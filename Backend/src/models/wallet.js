import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  userId: { type: String, unique: true },
  balance: { type: Number, min: 0, default: 0 }
});

export default mongoose.model("Wallet", walletSchema);
