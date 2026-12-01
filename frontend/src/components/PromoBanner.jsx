import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function PromoBanner() {
  return (
    <section id="about" className="px-6 md:px-16 py-16">

      <div className="bg-[#1d3329] text-white rounded-[40px] overflow-hidden grid md:grid-cols-2 items-center">

        <div className="p-10 md:p-16">

          <p className="text-orange-400 font-bold mb-4">
            YOUR NEXT FAVOURITE
          </p>

          <h2 className="text-4xl md:text-5xl font-black leading-tight">
            Good food is
            <br />
            always worth it.
          </h2>

          <p className="text-gray-300 mt-6 leading-7">
            Great meals, irresistible snacks and refreshing
            drinks are only a few clicks away.
          </p>

          <Link to="/menu" className="mt-8 bg-orange-500 px-7 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-orange-600 transition">
            Order now
            <ArrowRight size={20} />
          </Link>

        </div>

        <img
          src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200"
          alt="Fresh food"
          className="w-full h-full min-h-[350px] object-cover"
        />

      </div>

    </section>
  );
}

export default PromoBanner;