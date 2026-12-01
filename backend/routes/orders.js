const express = require("express");
const crypto = require("crypto");
const Order = require("../models/Order");
const menu = require("../data/menu");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
const paymentMode = process.env.PAYMENT_MODE || "demo";

function serializeOrder(order) {
  const result = order.toObject ? order.toObject() : order;
  return {
    ...result,
    id: result._id?.toString() || result.id,
    userId: result.user?.toString() || result.userId,
    createdAt: result.createdAt,
  };
}

function validateOrder(items, address) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
    return { error: "Your cart must contain between 1 and 30 items." };
  }
  if (typeof address !== "string" || address.trim().length < 8 || address.length > 500) {
    return { error: "Enter a delivery address between 8 and 500 characters." };
  }

  const verifiedItems = [];
  for (const item of items) {
    if (!item || typeof item !== "object") {
      return { error: "Your cart contains an invalid item or quantity." };
    }
    const product = menu[item.foodId];
    if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
      return { error: "Your cart contains an invalid item or quantity." };
    }
    verifiedItems.push({
      foodId: Number(item.foodId),
      name: product.name,
      quantity: item.quantity,
      unitPrice: product.price,
    });
  }
  return {
    items: verifiedItems,
    total: verifiedItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
  };
}

router.post("/checkout", requireAuth, async (req, res, next) => {
  let order;
  try {
    const body = req.body ?? {};
    const verified = validateOrder(body.items, body.address);
    if (verified.error) return res.status(400).json({ message: verified.error });

    order = await Order.create({
      user: req.user.id,
      customerName: req.user.name,
      customerEmail: req.user.email,
      items: verified.items,
      address: body.address.trim(),
      total: verified.total,
      paymentMode,
      status: "Awaiting payment",
    });

    if (paymentMode === "demo") {
      return res.status(201).json({
        order: serializeOrder(order),
        transfer: {
          bankName: "Destino Demo Bank (not a real bank)",
          accountName: "DEMO ONLY - NO FUNDS WILL BE MOVED",
          accountNumber: "0000000000",
        },
      });
    }

    const reference = `dst_${crypto.randomUUID().replace(/-/g, "")}`;
    order.paymentReference = reference;
    await order.save();
    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: req.user.email,
        amount: verified.total * 100,
        currency: "NGN",
        reference,
        channels: ["bank_transfer"],
        callback_url: `${process.env.FRONTEND_URL}/checkout/return`,
        metadata: { orderId: order.id },
      }),
    });
    const data = await response.json();
    if (!response.ok || !data.status || !data.data?.authorization_url) {
      order.paymentStatus = "failed";
      await order.save();
      return res.status(502).json({ message: data.message || "Paystack could not start this test transaction." });
    }

    res.status(201).json({
      order: serializeOrder(order),
      authorizationUrl: data.data.authorization_url,
      reference,
    });
  } catch (error) {
    if (order?.paymentMode === "paystack" && order.paymentReference && order.paymentStatus === "pending") {
      order.paymentStatus = "failed";
      try {
        await order.save();
      } catch (saveError) {
        return next(saveError);
      }
    }
    next(error);
  }
});

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders.map(serializeOrder));
  } catch (error) {
    next(error);
  }
});

router.post("/:id/demo-confirm", requireAuth, async (req, res, next) => {
  try {
    if (paymentMode !== "demo") {
      return res.status(409).json({ message: "Demo transfer confirmation is disabled." });
    }
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });
    if (!order) return res.status(404).json({ message: "Order not found." });
    if (order.paymentMode !== "demo" || order.paymentStatus !== "pending") {
      return res.status(409).json({ message: "This order cannot be confirmed as a demo transfer." });
    }
    order.paymentStatus = "paid";
    order.status = "Preparing";
    await order.save();
    res.json(serializeOrder(order));
  } catch (error) {
    next(error);
  }
});

router.get("/admin/orders", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders.map(serializeOrder));
  } catch (error) {
    next(error);
  }
});

router.patch("/admin/orders/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const allowed = ["Preparing", "Ready for pickup", "Out for delivery", "Completed", "Cancelled"];
    if (!allowed.includes(req.body?.status)) {
      return res.status(400).json({ message: "Choose a valid order status." });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true },
    );
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(serializeOrder(order));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
