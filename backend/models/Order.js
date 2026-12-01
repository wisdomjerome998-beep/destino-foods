const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    items: [
      {
        foodId: { type: Number, required: true },
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
      },
    ],
    address: { type: String, required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        "Awaiting payment",
        "Preparing",
        "Ready for pickup",
        "Out for delivery",
        "Completed",
        "Cancelled",
      ],
      default: "Awaiting payment",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    paymentMode: { type: String, enum: ["demo", "paystack"], required: true },
    paymentReference: { type: String, unique: true, sparse: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
