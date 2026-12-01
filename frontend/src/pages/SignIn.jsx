import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Utensils,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/useAuth";

function SignIn() {
  const { signIn, isDemoMode } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await signIn(form);
      const destination = location.state?.from?.pathname;
      navigate(destination || (user.role === "admin" ? "/admin" : "/dashboard"), {
        replace: true,
      });
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6f1] grid lg:grid-cols-2">

      <div className="hidden lg:block relative overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400"
          alt="Destino restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#10221a]/95 via-black/30 to-black/20" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-16 left-14 right-14 text-white"
        >
          <span className="bg-orange-500 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Taste something amazing
          </span>

          <h1 className="text-6xl font-black mt-6 leading-tight">
            Your next
            <br />
            favourite meal
            <br />
            awaits.
          </h1>

          <p className="text-white/80 mt-5 max-w-md text-lg">
            Sign in to explore your favourite meals and manage your orders.
          </p>
        </motion.div>

      </div>

      <div className="flex items-center justify-center px-6 py-16">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >

          <Link to="/" className="flex items-center gap-2 mb-12">

            <div className="bg-orange-500 p-3 rounded-xl text-white">
              <Utensils size={23} />
            </div>

            <span className="text-2xl font-black text-[#1f2d25]">
              DESTINO<span className="text-orange-500">.</span>
            </span>

          </Link>

          <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
            Welcome back
          </span>

          <h2 className="text-4xl font-black text-[#1f2d25] mt-3">
            Sign In
          </h2>

          <p className="text-gray-500 mt-3 mb-10">
            Welcome back! Enter your details to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block font-semibold text-sm mb-2">
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-4 text-gray-400" size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full bg-white border border-[#dce4dc] rounded-xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-4 text-gray-400" size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full bg-white border border-[#dce4dc] rounded-xl py-4 pl-12 pr-12 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-gray-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-700 bg-red-50 border border-red-100 p-3 rounded-lg text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition shadow-lg shadow-orange-200"
            >
              {loading ? "Signing you in..." : "Sign In"}
              <ArrowRight size={20} />
            </button>

          </form>

          {isDemoMode && (
            <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm text-[#274735]">
              <p className="flex items-center gap-2 font-bold">
                <ShieldCheck size={17} /> Browser demo access
              </p>
              <p className="mt-2">Admin: admin@destino.demo</p>
              <p>Password: DestinoDemo2026!</p>
              <p className="mt-2 text-xs leading-5">
                Demo only. Accounts and orders stay in this browser; this is not secure production authentication.
              </p>
            </div>
          )}

          <p className="text-center text-gray-500 mt-9">
            Don't have an account?

            <Link
              to="/signup"
              className="text-orange-500 font-bold ml-2"
            >
              Create Account
            </Link>
          </p>

          <Link
            to="/"
            className="block text-center text-gray-400 text-sm mt-6 hover:text-orange-500"
          >
            ← Back to homepage
          </Link>

        </motion.div>

      </div>
    </div>
  );
}

export default SignIn;