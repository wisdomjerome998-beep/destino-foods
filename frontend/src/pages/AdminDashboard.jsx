import { useCallback, useEffect, useState } from "react";
import {
  KeyRound,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  Wallet,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/useAuth";
import { isDemoMode } from "../lib/api";
import { changeOrderStatus, listOrders } from "../lib/orderService";

const statuses = ["Preparing", "Ready for pickup", "Out for delivery", "Completed", "Cancelled"];

function AdminDashboard() {
  const { user, updateProfile } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [profileError, setProfileError] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);

  const refreshOrders = useCallback(async () => {
    setError("");
    try {
      setOrders(await listOrders(user));
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    listOrders(user)
      .then((result) => active && setOrders(result))
      .catch((loadError) => active && setError(loadError.message))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [user]);

  const updateStatus = async (order, status) => {
    const id = order.id || order._id;
    setUpdating(id);
    setError("");
    try {
      await changeOrderStatus(id, status);
      await refreshOrders();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setUpdating("");
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setProfileError("");
    setProfileMessage("");
    if (profile.newPassword && profile.newPassword !== profile.confirmPassword) {
      setProfileError("The new passwords do not match.");
      return;
    }

    setProfileSaving(true);
    try {
      await updateProfile({
        name: profile.name,
        currentPassword: profile.currentPassword,
        newPassword: profile.newPassword,
      });
      setProfile({
        name: profile.name.trim(),
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setProfileMessage("Admin profile updated successfully.");
    } catch (saveError) {
      setProfileError(saveError.message);
    } finally {
      setProfileSaving(false);
    }
  };

  const paidOrders = orders.filter((order) => order.paymentStatus === "paid");
  const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-[#f5f6f1] px-5 py-12 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-500"><ShieldCheck size={17} /> Admin workspace</p>
              <h1 className="mt-2 text-4xl font-black text-[#1f2d25]">Good day, {user.name.split(" ")[0]}</h1>
              <p className="mt-2 text-gray-500">Manage incoming orders and keep the kitchen moving.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-controls="admin-profile-settings"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm font-bold text-orange-700 transition hover:border-orange-400"
              >
                <UserRound size={16} /> Account settings
              </button>
              <button onClick={refreshOrders} className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm font-bold text-orange-700"><RefreshCw size={16} /> Refresh orders</button>
            </div>
          </div>

          {profileOpen && (
            <section id="admin-profile-settings" className="mt-7 overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
              <div className="border-b border-orange-100 bg-gradient-to-r from-[#eef4ef] to-white px-6 py-5 md:px-8">
                <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-orange-700">
                  <ShieldCheck size={17} /> Administrator account
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#1f2d25]">Profile & security</h2>
                <p className="mt-1 text-sm text-gray-500">Update your admin display name or choose a new password.</p>
              </div>
              <form onSubmit={saveProfile} className="grid gap-5 p-6 md:grid-cols-2 md:p-8">
                <label className="block text-sm font-bold text-gray-700">
                  Display name
                  <span className="relative mt-2 block">
                    <UserRound size={17} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                      minLength={2}
                      maxLength={100}
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-orange-100 bg-[#fcfcf8] py-3.5 pl-11 pr-4 font-medium outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </span>
                </label>

                <div className="text-sm font-bold text-gray-700">
                  Admin email
                  <p className="mt-2 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5 font-medium text-gray-600">{user.email}</p>
                  <p className="mt-1 text-xs font-normal text-gray-400">Email changes are disabled for account safety.</p>
                </div>

                <label className="block text-sm font-bold text-gray-700">
                  Current password
                  <span className="relative mt-2 block">
                    <KeyRound size={17} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="password"
                      value={profile.currentPassword}
                      onChange={(event) => setProfile({ ...profile, currentPassword: event.target.value })}
                      autoComplete="current-password"
                      placeholder="Required when changing password"
                      className="w-full rounded-xl border border-orange-100 bg-[#fcfcf8] py-3.5 pl-11 pr-4 font-medium outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </span>
                </label>

                <label className="block text-sm font-bold text-gray-700">
                  New password
                  <span className="relative mt-2 block">
                    <KeyRound size={17} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="password"
                      value={profile.newPassword}
                      onChange={(event) => setProfile({ ...profile, newPassword: event.target.value })}
                      minLength={8}
                      maxLength={128}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      className="w-full rounded-xl border border-orange-100 bg-[#fcfcf8] py-3.5 pl-11 pr-4 font-medium outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </span>
                </label>

                <label className="block text-sm font-bold text-gray-700 md:col-start-2">
                  Confirm new password
                  <span className="relative mt-2 block">
                    <KeyRound size={17} className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="password"
                      value={profile.confirmPassword}
                      onChange={(event) => setProfile({ ...profile, confirmPassword: event.target.value })}
                      minLength={8}
                      maxLength={128}
                      autoComplete="new-password"
                      placeholder="Enter the new password again"
                      className="w-full rounded-xl border border-orange-100 bg-[#fcfcf8] py-3.5 pl-11 pr-4 font-medium outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </span>
                </label>

                <div className="flex flex-col justify-end gap-3 md:col-start-1 md:row-start-3">
                  {profileError && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{profileError}</p>}
                  {profileMessage && <p role="status" className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">{profileMessage}</p>}
                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-orange-900/10 transition hover:-translate-y-0.5 hover:bg-orange-700 disabled:cursor-wait disabled:opacity-60"
                  >
                    <ShieldCheck size={17} />
                    {profileSaving ? "Saving account..." : "Save account settings"}
                  </button>
                </div>
              </form>
            </section>
          )}

          <section className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-5"><ShoppingBag className="text-orange-500" /><p className="mt-4 text-2xl font-black">{orders.length}</p><p className="text-sm text-gray-500">All orders</p></div>
            <div className="rounded-2xl bg-white p-5"><Wallet className="text-orange-500" /><p className="mt-4 text-2xl font-black">₦{revenue.toLocaleString()}</p><p className="text-sm text-gray-500">Verified paid orders</p></div>
            <div className="rounded-2xl bg-white p-5"><ShieldCheck className="text-orange-500" /><p className="mt-4 text-2xl font-black">{orders.filter((order) => order.status !== "Completed" && order.status !== "Cancelled").length}</p><p className="text-sm text-gray-500">Active orders</p></div>
          </section>

          <div className="mt-10 flex items-center justify-between">
            <h2 className="text-2xl font-black">Order management</h2>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">{isDemoMode ? "Browser demo" : "Connected backend"}</p>
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
          {loading ? <p className="mt-6 text-gray-500">Loading orders...</p> : orders.length === 0 ? (
            <div className="mt-5 rounded-3xl bg-white p-12 text-center text-gray-500">No orders yet. New customer orders will show here.</div>
          ) : (
            <div className="mt-5 overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="divide-y divide-orange-100">
                {orders.map((order) => {
                  const id = order.id || order._id;
                  return (
                    <article key={id} className="p-5 md:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="font-black">Order #{id.slice(-8).toUpperCase()}</p>
                          <p className="mt-1 text-sm text-gray-500">{order.customerName} · {order.customerEmail}</p>
                          <p className="mt-1 text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-black">₦{order.total.toLocaleString()}</p>
                          <p className={`mt-1 text-xs font-bold ${order.paymentStatus === "paid" ? "text-green-700" : "text-amber-700"}`}>{order.paymentStatus === "paid" ? "PAID" : "PAYMENT PENDING"} · {order.paymentMode}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
                        {order.items.map((item, index) => <span key={`${item.foodId}-${index}`}>{item.quantity} × {item.name}</span>)}
                      </div>
                      <p className="mt-3 text-sm text-gray-500">Deliver to: {order.address}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="text-sm font-semibold">Order status</span>
                        <select value={order.status} disabled={updating === id} onChange={(event) => updateStatus(order, event.target.value)} className="rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-orange-100">
                          {order.status === "Awaiting payment" && <option value="Awaiting payment">Awaiting payment</option>}
                          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                        </select>
                        {updating === id && <span className="text-sm text-gray-400">Saving...</span>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
          {isDemoMode && <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">Browser demo only: this dashboard and order data are stored on this device. Configure the backend before using staff accounts in a real deployment.</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AdminDashboard;
