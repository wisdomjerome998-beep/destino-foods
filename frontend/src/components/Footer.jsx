import { Mail, Phone } from "lucide-react";

function Footer() {
  return (
    <footer id="contact" className="bg-[#1d3329] text-white px-6 md:px-16 py-16">

      <div className="grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-black">
            DESTINO<span className="text-orange-500">.</span>
          </h2>

          <p className="text-gray-400 mt-3">
            FOODS
          </p>

          <p className="text-gray-400 mt-5 max-w-sm leading-7">
            Bringing delicious meals, snacks and unforgettable
            food moments closer to you.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-5">Explore</h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <a href="#">Home</a>
            <a href="#menu">Our Menu</a>
            <a href="#about">About Us</a>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-5">Contact</h3>

          <p className="text-gray-300">We’d love to hear from you.</p>
          <div className="mt-5 flex flex-col gap-4">
            <a href="tel:+2348039611162" className="inline-flex items-center gap-3 text-gray-300 transition hover:text-white">
              <Phone size={18} className="text-orange-300" />
              08039611162
            </a>
            <a href="mailto:destinyjerome977@gmail.com" className="inline-flex items-center gap-3 break-all text-gray-300 transition hover:text-white">
              <Mail size={18} className="text-orange-300" />
              destinyjerome977@gmail.com
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-white/15 mt-12 pt-8 text-gray-400 text-sm">
        © 2026 Destino Foods. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;