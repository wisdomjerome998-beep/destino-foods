import { ArrowRight, Star } from "lucide-react";

function Hero() {
  return (
    <section className="px-6 md:px-16 pt-12 pb-20 overflow-hidden">

      <div className="grid md:grid-cols-2 items-center gap-12">

        <div>

          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Star size={16} fill="currentColor" />
            Freshness delivered to your door
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
            Delicious food.
            <br />
            <span className="text-orange-500">Beautiful</span> moments.
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-8 max-w-lg">
            From irresistible meals to your favourite snacks and
            refreshing drinks, discover flavours that make
            every moment special.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <button
  onClick={() => window.location.href = "/menu"}
  className="bg-orange-500 text-white px-7 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-orange-600 transition"
>
  Explore Menu
  <ArrowRight size={20} />
</button>

            <button className="border border-gray-300 px-7 py-4 rounded-full font-bold hover:bg-white transition">
              Our Story
            </button>

          </div>

          <div className="flex items-center gap-5 mt-10">

            <div className="flex -space-x-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                className="w-12 h-12 rounded-full border-4 border-[#fffaf2] object-cover"
                alt="Customer"
              />

              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                className="w-12 h-12 rounded-full border-4 border-[#fffaf2] object-cover"
                alt="Customer"
              />

              <img
                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100"
                className="w-12 h-12 rounded-full border-4 border-[#fffaf2] object-cover"
                alt="Customer"
              />
            </div>

            <div>
              <p className="font-bold">Loved by food lovers</p>
              <p className="text-sm text-gray-500">Deliciousness in every bite</p>
            </div>

          </div>

        </div>

        <div className="relative">

          <div className="absolute inset-0 bg-orange-200 rounded-full blur-3xl opacity-40"></div>

          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200"
            alt="Delicious pizza"
            className="relative w-full h-[450px] md:h-[600px] object-cover rounded-[40px] shadow-2xl"
          />

          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-lg p-5 rounded-2xl shadow-xl">
            <p className="font-bold text-lg">Chef's Special</p>
            <p className="text-gray-500 text-sm">Freshly prepared, just for you.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;