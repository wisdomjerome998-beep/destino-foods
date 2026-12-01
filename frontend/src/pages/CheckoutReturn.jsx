import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import { verifyPayment } from "../lib/orderService";

function CheckoutReturn() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference") || searchParams.get("trxref");
  const [state, setState] = useState(() => ({
    loading: Boolean(reference),
    error: reference ? "" : "No payment reference was returned.",
  }));

  useEffect(() => {
    let active = true;
    if (!reference) return () => { active = false; };
    verifyPayment(reference)
      .then(() => active && setState({ loading: false, error: "" }))
      .catch((error) => active && setState({ loading: false, error: error.message }));
    return () => { active = false; };
  }, [reference]);

  return (
    <>
      <Navbar />
      <main className="grid min-h-[65vh] place-items-center bg-[#f5f6f1] px-5 py-16">
        <section className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm">
          {state.loading ? (
            <>
              <LoaderCircle className="mx-auto animate-spin text-orange-500" size={42} />
              <h1 className="mt-5 text-2xl font-black">Verifying your Paystack payment</h1>
              <p className="mt-2 text-gray-500">We’ll only update your order after checking directly with Paystack.</p>
            </>
          ) : state.error ? (
            <>
              <CircleAlert className="mx-auto text-amber-600" size={42} />
              <h1 className="mt-5 text-2xl font-black">Payment not confirmed</h1>
              <p role="alert" className="mt-2 text-gray-500">{state.error}</p>
              <p className="mt-3 text-sm text-gray-400">Your order remains pending until Paystack confirms payment.</p>
            </>
          ) : (
            <>
              <CheckCircle2 className="mx-auto text-green-600" size={42} />
              <h1 className="mt-5 text-2xl font-black">Payment verified</h1>
              <p className="mt-2 text-gray-500">Your order is now being prepared.</p>
            </>
          )}
          {!state.loading && <Link to="/dashboard" className="mt-7 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600">View my orders</Link>}
        </section>
      </main>
    </>
  );
}

export default CheckoutReturn;
