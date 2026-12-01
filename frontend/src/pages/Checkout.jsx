import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Banknote, CheckCircle2, LockKeyhole, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/useAuth";
import { useCart } from "../context/useCart";
import { placeOrder, simulateTransfer } from "../lib/orderService";

function Checkout() {
  const { user, isDemoMode } = useAuth();
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [address, setAddress] = useState("");
  const [order, setOrder] = useState(null);
  const [transfer, setTransfer] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submitOrder = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await placeOrder({
        user,
        address,
        items: cart.map((item) => ({
          foodId: item.id,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
        })),
        total: cartTotal,
      });
      clearCart();
      if (result.authorizationUrl) {
        window.location.assign(result.authorizationUrl);
        return;
      }
      setOrder(result.order);
      setTransfer(result.transfer);
    } catch (checkoutError) {
      setError(checkoutError.message);
    } finally {
      setLoading(false);
    }
  };

  const confirmTransfer = async () => {
    setError("");
    setLoading(true);
    try {
      const updated = await simulateTransfer(order.id || order._id);
      setOrder(updated);
    } catch (paymentError) {
      setError(paymentError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-[#f5f6f1] px-5 py-12 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700">
            <ArrowLeft size={17} /> Back to menu
          </Link>
          <div className="mt-7">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">Fresh food, on the way</p>
            <h1 className="mt-2 text-4xl font-black text-[#1f2d25] md:text-5xl">Place your order</h1>
          </div>

          {order ? (
            <section className="mt-9 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-green-100 p-3 text-green-700"><CheckCircle2 /></div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-green-700">Order received</p>
                    <h2 className="mt-1 text-2xl font-black">Order #{(order.id || order._id).slice(-8).toUpperCase()}</h2>
                    <p className="mt-2 text-gray-500">We’ve saved your order. Complete the transfer step below to send it to the kitchen.</p>
                  </div>
                </div>
                <div className="mt-7 divide-y divide-orange-100">
                  {order.items.map((item, index) => (
                    <div key={`${item.foodId}-${index}`} className="flex justify-between gap-4 py-4">
                      <span className="text-gray-700">{item.quantity} × {item.name}</span>
                      <strong>₦{(item.unitPrice * item.quantity).toLocaleString()}</strong>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between border-t border-orange-100 pt-4 text-lg">
                  <strong>Total</strong><strong>₦{order.total.toLocaleString()}</strong>
                </div>
              </div>

              {transfer ? (
                <div className="rounded-3xl border border-orange-200 bg-orange-50 p-7">
                  <div className="flex items-center gap-3 text-orange-700">
                    <Banknote size={22} />
                    <h2 className="text-xl font-black">Demo bank transfer</h2>
                  </div>
                  <div className="mt-5 rounded-2xl bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Bank</p>
                    <p className="mt-1 font-bold">{transfer.bankName}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400">Account name</p>
                    <p className="mt-1 font-bold">{transfer.accountName}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400">Account number</p>
                    <p className="mt-1 font-mono text-2xl font-black tracking-widest">{transfer.accountNumber}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400">Amount</p>
                    <p className="mt-1 text-xl font-black">₦{order.total.toLocaleString()}</p>
                  </div>
                  <div className="mt-4 rounded-xl bg-amber-100 px-4 py-3 text-sm leading-6 text-amber-900">
                    Demo only: these are not real bank details. No money is transferred or collected.
                  </div>
                  {order.paymentStatus === "pending" ? (
                    <button onClick={confirmTransfer} disabled={loading} className="mt-5 w-full rounded-xl bg-orange-500 px-5 py-4 font-bold text-white transition hover:bg-orange-600 disabled:opacity-60">
                      {loading ? "Confirming demo..." : "Simulate transfer confirmation"}
                    </button>
                  ) : (
                    <p className="mt-5 rounded-xl bg-green-100 px-4 py-3 font-bold text-green-800">Demo payment confirmed. The kitchen is preparing your order.</p>
                  )}
                  <p className="mt-3 text-center text-xs text-gray-500">For real Paystack test checkout, configure the backend as described in backend/.env.example.</p>
                </div>
              ) : (
                <div className="rounded-3xl bg-white p-7 shadow-sm">
                  <CheckCircle2 className="text-green-600" size={32} />
                  <h2 className="mt-4 text-2xl font-black">Payment confirmed</h2>
                  <p className="mt-2 text-gray-500">Paystack verified your test bank transfer. Your order is being prepared.</p>
                </div>
              )}
              {error && <p role="alert" className="lg:col-span-2 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
              <Link to="/dashboard" className="inline-flex items-center justify-center rounded-xl bg-[#203c2d] px-6 py-4 font-bold text-white transition hover:bg-[#182f24]">Go to my orders</Link>
            </section>
          ) : cart.length === 0 ? (
            <section className="mt-9 rounded-3xl bg-white p-10 text-center">
              <p className="text-lg font-bold">Your cart is hungry.</p>
              <p className="mt-2 text-gray-500">Choose something delicious from the menu to get started.</p>
              <Link to="/menu" className="mt-6 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600">Explore the menu</Link>
            </section>
          ) : (
            <form onSubmit={submitOrder} className="mt-9 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6">
                <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                  <h2 className="flex items-center gap-3 text-xl font-black"><MapPin className="text-orange-500" /> Delivery address</h2>
                  <label htmlFor="address" className="mt-5 block text-sm font-semibold text-gray-700">Where should we bring your order?</label>
                  <textarea id="address" value={address} onChange={(event) => setAddress(event.target.value)} required minLength={8} maxLength={500} rows={3} placeholder="House number, street, area and any delivery directions" className="mt-2 w-full resize-y rounded-xl border border-orange-100 bg-[#fcfcf8] p-4 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                </section>
                <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                  <h2 className="flex items-center gap-3 text-xl font-black"><LockKeyhole className="text-orange-500" /> Payment</h2>
                  <p className="mt-3 text-gray-500">Bank transfer · NGN · Your order will be prepared after payment confirmation.</p>
                  <span className="mt-4 inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">{isDemoMode ? "BROWSER DEMO — NO REAL PAYMENT" : "PAYMENT MODE SET BY SERVER"}</span>
                </section>
              </div>

              <section className="h-fit rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <h2 className="text-xl font-black">Your order</h2>
                <div className="mt-4 divide-y divide-orange-100">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 py-4">
                      <img src={item.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold">{item.name}</p>
                        <p className="mt-1 text-sm text-gray-500">₦{item.price.toLocaleString()} each</p>
                        <div className="mt-2 flex items-center gap-3 text-sm">
                          <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)} className="h-7 w-7 rounded-full border border-orange-200 font-bold">−</button>
                          <span>{item.quantity}</span>
                          <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)} className="h-7 w-7 rounded-full border border-orange-200 font-bold">+</button>
                          <button type="button" onClick={() => removeFromCart(item.id)} className="ml-auto text-xs font-bold text-red-500">Remove</button>
                        </div>
                      </div>
                      <strong className="whitespace-nowrap">₦{(item.price * item.quantity).toLocaleString()}</strong>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between border-t border-orange-100 pt-4 text-lg font-black">
                  <span>Total</span><span>₦{cartTotal.toLocaleString()}</span>
                </div>
                {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <button type="submit" disabled={loading || cart.length === 0} className="mt-6 w-full rounded-xl bg-orange-500 px-5 py-4 font-bold text-white shadow-lg shadow-orange-100 transition hover:bg-orange-600 disabled:opacity-60">
                  {loading ? "Creating your order..." : "Place order"}
                </button>
                <p className="mt-3 text-center text-xs leading-5 text-gray-400">Prices are verified again by the server when backend mode is enabled.</p>
              </section>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Checkout;
