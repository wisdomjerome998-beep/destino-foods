import { Link } from "react-router-dom";
import { LogOut, Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { cartCount } = useCart();
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const dashboardPath = user?.role === "admin" ? "/admin" : "/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#f5f6f1]/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-12">
        <Link to="/" className="text-2xl font-black tracking-tight text-[#1f2d25]">
          DESTINO<span className="text-orange-500">.</span>
          <span className="block text-[10px] font-semibold tracking-[0.34em] text-gray-500">FOODS</span>
        </Link>

        <div className="hidden items-center gap-8 font-semibold text-gray-700 md:flex">
          <Link to="/" className="transition hover:text-orange-500">Home</Link>
          <Link to="/menu" className="transition hover:text-orange-500">Menu</Link>
          <a href="/#about" className="transition hover:text-orange-500">Our story</a>
          <a href="/#contact" className="transition hover:text-orange-500">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/checkout" aria-label={`Checkout, ${cartCount} items in cart`} className="relative rounded-full border border-orange-100 bg-white p-3 text-[#1f2d25] transition hover:-translate-y-0.5 hover:text-orange-500">
            <ShoppingBag size={20} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">{cartCount}</span>
          </Link>
          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link to={dashboardPath} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 font-semibold text-[#1f2d25] transition hover:text-orange-500"><UserRound size={17} /> {user.role === "admin" ? "Admin" : "My account"}</Link>
              <button onClick={signOut} aria-label="Sign out" className="rounded-full border border-orange-100 bg-white p-3 text-gray-600 transition hover:text-red-500"><LogOut size={18} /></button>
            </div>
          ) : (
            <Link to="/signin" className="hidden rounded-full bg-orange-500 px-5 py-3 font-bold text-white shadow-md shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600 md:block">Sign in</Link>
          )}
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="rounded-full border border-orange-100 bg-white p-3 md:hidden">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="border-t border-orange-100 bg-white px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1 font-semibold">
            <Link onClick={() => setMenuOpen(false)} to="/" className="rounded-xl px-3 py-3 hover:bg-orange-50">Home</Link>
            <Link onClick={() => setMenuOpen(false)} to="/menu" className="rounded-xl px-3 py-3 hover:bg-orange-50">Menu</Link>
            <Link onClick={() => setMenuOpen(false)} to={user ? dashboardPath : "/signin"} className="rounded-xl px-3 py-3 hover:bg-orange-50">{user ? (user.role === "admin" ? "Admin dashboard" : "My account") : "Sign in / create account"}</Link>
            {user && <button onClick={() => { signOut(); setMenuOpen(false); }} className="rounded-xl px-3 py-3 text-left text-red-600 hover:bg-red-50">Sign out</button>}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;