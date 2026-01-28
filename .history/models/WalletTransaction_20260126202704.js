import mongoose from "mongoose";

const WalletTransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: Number,

    type: {
      type: String,
      enum: ["credit", "debit"],
    },

    reason: {
      type: String, // paid-ranking / referral / admin-credit
    },
  },
  { timestamps: true }
);

export default mongoose.models.WalletTransaction ||
  mongoose.model("WalletTransaction", WalletTransactionSchema);
