import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock3, PackageCheck, RefreshCw, ShoppingBag } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/useAuth";
import { listOrders, simulateTransfer } from "../lib/orderService";

function UserDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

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

  const confirmDemo = async (id) => {
    setError("");
    try {
      await simulateTransfer(id);
      await refreshOrders();
    } catch (paymentError) {
      setError(paymentError.message);
    }
  };

  const orderId = (order) => order.id || order._id;

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-[#f5f6f1] px-5 py-12 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">Your Destino</p>
              <h1 className="mt-2 text-4xl font-black text-[#1f2d25]">Hey, {user.name.split(" ")[0]} 👋</h1>
              <p className="mt-2 text-gray-500">Track your orders and get back to the good stuff.</p>
            </div>
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-600">Order something good <ArrowRight size={17} /></Link>
          </div>

          <section className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-5"><ShoppingBag className="text-orange-500" /><p className="mt-4 text-2xl font-black">{orders.length}</p><p className="text-sm text-gray-500">Orders placed</p></div>
            <div className="rounded-2xl bg-white p-5"><Clock3 className="text-orange-500" /><p className="mt-4 text-2xl font-black">{orders.filter((order) => order.paymentStatus === "pending").length}</p><p className="text-sm text-gray-500">Awaiting payment</p></div>
            <div className="rounded-2xl bg-white p-5"><PackageCheck className="text-orange-500" /><p className="mt-4 text-2xl font-black">{orders.filter((order) => order.status === "Completed").length}</p><p className="text-sm text-gray-500">Completed orders</p></div>
          </section>

          <div className="mt-10 flex items-center justify-between">
            <h2 className="text-2xl font-black">Recent orders</h2>
            <button onClick={refreshOrders} className="inline-flex items-center gap-2 text-sm font-bold text-orange-600"><RefreshCw size={15} /> Refresh</button>
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
          {loading ? <p className="mt-6 text-gray-500">Loading your orders...</p> : orders.length === 0 ? (
            <section className="mt-5 rounded-3xl bg-white px-6 py-14 text-center">
              <span className="text-5xl">🍲</span>
              <h3 className="mt-4 text-xl font-black">Your first delicious order awaits</h3>
              <p className="mt-2 text-gray-500">Explore the menu and we’ll keep your order updates right here.</p>
              <Link to="/menu" className="mt-6 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600">Explore menu</Link>
            </section>
          ) : (
            <div className="mt-5 space-y-4">
              {orders.map((order) => (
                <article key={orderId(order)} className="rounded-3xl bg-white p-5 shadow-sm md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-black">Order #{orderId(order).slice(-8).toUpperCase()}</p>
                      <p className="mt-1 text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black">₦{order.total.toLocaleString()}</p>
                      <span className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-bold ${order.paymentStatus === "paid" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-800"}`}>
                        {order.paymentStatus === "paid" ? "Paid" : "Awaiting payment"}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-orange-100 pt-4 text-sm text-gray-600">
                    {order.items.map((item, index) => <span key={`${item.foodId}-${index}`}>{item.quantity} × {item.name}</span>)}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm">Order status: <strong>{order.status}</strong></p>
                    {order.paymentStatus === "pending" && order.paymentMode === "demo" && (
                      <button onClick={() => confirmDemo(orderId(order))} className="rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600">Simulate demo transfer</button>
                    )}
                    {order.paymentStatus === "pending" && order.paymentMode === "paystack" && (
                      <p className="text-xs text-gray-500">Complete payment in the Paystack test checkout window.</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default UserDashboard;
