import User from "@/models/User";
import WalletTransaction from "@/models/WalletTransaction";

export async function creditWallet({ userId, amount, reason }) {
  await User.findByIdAndUpdate(userId, {
    $inc: { walletBalance: amount },
  });

  await WalletTransaction.create({
    userId,
    amount,
    type: "credit",
    reason,
  });
}

export async function debitWallet({ userId, amount, reason }) {
  const user = await User.findById(userId);

  if (!user || user.walletBalance < amount) {
    throw new Error("Insufficient wallet balance");
  }

  await User.findByIdAndUpdate(userId, {
    $inc: { walletBalance: -amount },
  });

  await WalletTransaction.create({
    userId,
    amount,
    type: "debit",
    reason,
  });
}
