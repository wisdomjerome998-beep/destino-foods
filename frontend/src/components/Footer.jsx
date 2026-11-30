function Footer() {
  return (
    <footer id="contact" className="bg-[#29251f] text-white px-6 md:px-16 py-16">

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

          <p className="text-gray-400">
            Deliciousness is just one order away.
          </p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-8 text-gray-400 text-sm">
        © 2026 Destino Foods. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;