import mongoose from "mongoose";

const WorkerProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fullName: String,
    phone: String,
    city: String,
    service: String,
    price: Number,
    photo: String,

    status: {
      type: String,
      enum: ["pending", "active"],
      default: "pending",
    },

    paidRankingUntil: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.models.WorkerProfile ||
  mongoose.model("WorkerProfile", WorkerProfileSchema);
