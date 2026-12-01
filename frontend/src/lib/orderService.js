import { isDemoMode, requestApi } from "./api";
import {
  confirmDemoOrder,
  createDemoOrder,
  getDemoOrders,
  updateDemoOrderStatus,
} from "./demoStore";

export async function placeOrder({ user, items, address, total }) {
  if (isDemoMode) {
    return {
      order: createDemoOrder({ user, items, address, total }),
      transfer: {
        bankName: "Destino Demo Bank (not a real bank)",
        accountName: "DEMO ONLY - NO FUNDS WILL BE MOVED",
        accountNumber: "0000000000",
      },
    };
  }

  const data = await requestApi("/orders/checkout", {
    method: "POST",
    body: JSON.stringify({ items, address }),
  });
  return data;
}

export async function listOrders(user) {
  if (isDemoMode) return getDemoOrders(user.id, user.role);
  const path = user.role === "admin" ? "/orders/admin/orders" : "/orders";
  return requestApi(path);
}

export async function simulateTransfer(orderId) {
  if (isDemoMode) return confirmDemoOrder(orderId);
  return requestApi(`/orders/${orderId}/demo-confirm`, { method: "POST" });
}

export async function changeOrderStatus(orderId, status) {
  if (isDemoMode) return updateDemoOrderStatus(orderId, status);
  return requestApi(`/orders/admin/orders/${orderId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function verifyPayment(reference) {
  return requestApi(`/payments/verify/${encodeURIComponent(reference)}`);
}
