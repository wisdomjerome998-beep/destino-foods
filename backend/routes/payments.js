const express = require("express");
const Order = require("../models/Order");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/verify/:reference", requireAuth, async (req, res, next) => {
  try {
    if (process.env.PAYMENT_MODE !== "paystack") {
      return res.status(409).json({ message: "Paystack verification is not enabled." });
    }

    const order = await Order.findOne({
      paymentReference: req.params.reference,
      user: req.user.id,
    });
    if (!order) return res.status(404).json({ message: "Payment reference not found." });

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(req.params.reference)}`,
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } },
    );
    const result = await response.json();
    const expectedAmount = order.total * 100;
    if (
      !response.ok ||
      !result.status ||
      result.data?.status !== "success" ||
      result.data?.amount !== expectedAmount ||
      result.data?.currency !== "NGN" ||
      result.data?.reference !== order.paymentReference
    ) {
      return res.status(402).json({ message: "Paystack has not verified this payment yet." });
    }

    order.paymentStatus = "paid";
    order.status = "Preparing";
    await order.save();
    res.json({ order: { ...order.toObject(), id: order.id } });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
