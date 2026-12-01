import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Utensils,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../context/useAuth";

function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await signUp(form);
      navigate("/dashboard", { replace: true });
    } catch (signupError) {
      setError(signupError.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-white/80 border border-[#dce4dc] rounded-xl py-4 pl-12 pr-4 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition";

  return (
    <div className="min-h-screen bg-[#f5f6f1] grid lg:grid-cols-2">

      {/* LEFT IMAGE SECTION */}
      <div className="hidden lg:block relative min-h-screen overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=1400"
          alt="Delicious food"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#10221a]/95 via-[#10221a]/30 to-black/20" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-16 left-14 right-14 text-white"
        >
          <span className="bg-orange-500 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Welcome to Destino
          </span>

          <h1 className="text-5xl xl:text-6xl font-black mt-6 leading-tight">
            Good food.
            <br />
            Great moments.
          </h1>

          <p className="text-white/80 mt-5 max-w-md text-lg leading-8">
            Discover delicious meals, exciting flavours and unforgettable
            food experiences, delivered right to your doorstep.
          </p>
        </motion.div>

      </div>

      {/* FORM SECTION */}
      <div className="flex items-center justify-center px-6 py-12 lg:px-16">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >

          <Link to="/" className="flex items-center gap-2 mb-10">
            <div className="bg-orange-500 p-3 rounded-xl text-white">
              <Utensils size={23} />
            </div>

            <span className="text-2xl font-black text-[#1f2d25]">
              DESTINO<span className="text-orange-500">.</span>
            </span>
          </Link>

          <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
            Join our food family
          </span>

          <h2 className="text-4xl font-black text-[#1f2d25] mt-3">
            Create Account
          </h2>

          <p className="text-gray-500 mt-3 mb-8">
            Create your account and start enjoying delicious meals.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* FULL NAME */}
            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-400" size={19} />

              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-4 top-4 text-gray-400" size={19} />

              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={form.email}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            {/* PHONE */}
            <div className="relative">
              <Phone className="absolute left-4 top-4 text-gray-400" size={19} />

              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-400" size={19} />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create password"
                value={form.password}
                onChange={handleChange}
                className={inputStyle}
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

            {/* CONFIRM PASSWORD */}
            <div className="relative">
              <CheckCircle className="absolute left-4 top-4 text-gray-400" size={19} />

              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm password"
                value={form.confirmPassword}
                onChange={handleChange}
                className={inputStyle}
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-4 text-gray-400"
              >
                {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {error && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-100 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition shadow-lg shadow-orange-200"
            >
              {loading ? "Creating your account..." : "Create My Account"}
              <ArrowRight size={20} />
            </button>

          </form>

          <p className="text-center text-gray-500 mt-8">
            Already have an account?

            <Link
              to="/signin"
              className="text-orange-500 font-bold ml-2"
            >
              Sign In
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

export default SignUp;