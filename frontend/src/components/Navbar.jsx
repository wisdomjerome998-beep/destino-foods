import { Search, ShoppingBag, Menu } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-[#fffaf2]">

      <div className="text-2xl font-black tracking-tight">
        DESTINO<span className="text-orange-500">.</span>

        <span className="text-xs block font-medium tracking-[4px] text-gray-500">
          FOODS
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
        <a href="/" className="text-orange-500">Home</a>
        <a href="#menu" className="hover:text-orange-500 transition">Menu</a>
        <a href="#about" className="hover:text-orange-500 transition">About</a>
        <a href="#contact" className="hover:text-orange-500 transition">Contact</a>
      </div>

      <div className="flex items-center gap-4">

        <button>
          <Search size={22} />
        </button>

        <button className="relative">
          <ShoppingBag size={23} />

          <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        </button>

        <button className="md:hidden">
          <Menu size={25} />
        </button>

        <button className="hidden md:block bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition">
          Sign In
        </button>

      </div>

    </nav>
  );
}

export default Navbar;