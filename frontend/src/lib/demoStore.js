const USERS_KEY = "destino-demo-users";
const ORDERS_KEY = "destino-demo-orders";

async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password storage is unavailable in this browser.");
  }

  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    throw new Error("Demo data could not be read. Clear this site's local storage and try again.");
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function withoutPassword(user) {
  const safeUser = { ...user };
  delete safeUser.passwordHash;
  return safeUser;
}

export async function seedDemoAdmin() {
  const users = read(USERS_KEY);
  if (users.some((user) => user.email === "admin@destino.demo")) return;

  users.push({
    id: "demo-admin",
    name: "Destino Demo Admin",
    email: "admin@destino.demo",
    passwordHash: await hashPassword("DestinoDemo2026!"),
    role: "admin",
  });
  write(USERS_KEY, users);
}

export async function createDemoUser({ name, email, phone, password }) {
  const users = read(USERS_KEY);
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account with this email already exists.");
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    phone: phone?.trim() || "",
    passwordHash: await hashPassword(password),
    role: "customer",
  };
  write(USERS_KEY, [...users, user]);
  return withoutPassword(user);
}

export async function authenticateDemoUser({ email, password }) {
  const users = read(USERS_KEY);
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find((entry) => entry.email === normalizedEmail);
  if (!user || (await hashPassword(password)) !== user.passwordHash) {
    throw new Error("Email or password is incorrect.");
  }

  return withoutPassword(user);
}

export async function updateDemoProfile({ userId, name, currentPassword, newPassword }) {
  const users = read(USERS_KEY);
  const user = users.find((entry) => entry.id === userId);
  if (!user) throw new Error("Admin account could not be found.");
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    throw new Error("Display name must be between 2 and 100 characters.");
  }

  if (newPassword) {
    if (newPassword.length < 8 || newPassword.length > 128) {
      throw new Error("New password must be between 8 and 128 characters.");
    }
    if (!currentPassword || (await hashPassword(currentPassword)) !== user.passwordHash) {
      throw new Error("Your current password is incorrect.");
    }
    user.passwordHash = await hashPassword(newPassword);
  }

  user.name = name.trim();
  write(USERS_KEY, users);
  return withoutPassword(user);
}

export function getDemoOrders(userId, role) {
  const orders = read(ORDERS_KEY);
  return role === "admin"
    ? orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : orders
        .filter((order) => order.userId === userId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createDemoOrder({ user, items, address, total }) {
  const orders = read(ORDERS_KEY);
  const order = {
    id: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    userId: user.id,
    customerName: user.name,
    customerEmail: user.email,
    items,
    address,
    total,
    status: "Awaiting payment",
    paymentStatus: "pending",
    paymentMode: "demo",
    createdAt: new Date().toISOString(),
  };
  write(ORDERS_KEY, [order, ...orders]);
  return order;
}

export function confirmDemoOrder(orderId) {
  const orders = read(ORDERS_KEY);
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) throw new Error("Order not found.");
  if (order.paymentMode !== "demo") {
    throw new Error("Only demo transfers can be simulated.");
  }
  order.paymentStatus = "paid";
  order.status = "Preparing";
  write(ORDERS_KEY, orders);
  return order;
}

export function updateDemoOrderStatus(orderId, status) {
  const allowedStatuses = ["Preparing", "Ready for pickup", "Out for delivery", "Completed", "Cancelled"];
  if (!allowedStatuses.includes(status)) throw new Error("Invalid order status.");

  const orders = read(ORDERS_KEY);
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) throw new Error("Order not found.");
  order.status = status;
  write(ORDERS_KEY, orders);
  return order;
}
