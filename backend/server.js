require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");
const paymentRoutes = require("./routes/payments");

const app = express();
const port = Number(process.env.PORT) || 5000;
const paymentMode = process.env.PAYMENT_MODE || "demo";

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI must be configured.");
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be configured with at least 32 characters.");
}
if (!["demo", "paystack"].includes(paymentMode)) {
  throw new Error('PAYMENT_MODE must be either "demo" or "paystack".');
}
if (paymentMode === "paystack" && !process.env.PAYSTACK_SECRET_KEY?.startsWith("sk_test_")) {
  throw new Error("Paystack mode only accepts a Paystack test secret beginning with sk_test_.");
}
if (paymentMode === "paystack" && !process.env.FRONTEND_URL) {
  throw new Error("FRONTEND_URL must be set when Paystack test checkout is enabled.");
}

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "32kb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", paymentMode }));
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body must contain valid JSON." });
  }
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: "Some submitted information is invalid." });
  }
  if (error.name === "CastError") return res.status(400).json({ message: "Invalid resource identifier." });
  res.status(500).json({ message: "An unexpected server error occurred." });
});

async function createConfiguredAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email && !password) return;
  if (!email || !password || password.length < 12) {
    throw new Error("Set both ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters.");
  }

  const existing = await User.findOne({ email });
  if (existing) return;
  await User.create({
    name: process.env.ADMIN_NAME?.trim() || "Destino Administrator",
    email,
    passwordHash: await bcrypt.hash(password, 12),
    role: "admin",
  });
  console.log(`Created configured admin account for ${email}.`);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(createConfiguredAdmin)
  .then(() => app.listen(port, () => console.log(`Destino API listening on port ${port}.`)))
  .catch((error) => {
    console.error("API startup failed:", error);
    process.exitCode = 1;
  });
