import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { foods } from "../data/foods";
import { useCart } from "../context/useCart";

function PopularFoods() {
  const { addToCart } = useCart();
  return (
    <section id="menu" className="px-6 md:px-16 py-16">

      <div className="mb-10">
        <p className="text-orange-500 font-bold mb-2">
          CUSTOMER FAVOURITES
        </p>

        <h2 className="text-3xl md:text-4xl font-black">
          Popular right now
        </h2>

        <p className="text-gray-500 mt-3">
          Discover what everyone is craving.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

        {foods.slice(0, 4).map((food) => (
          <div
            key={food.id}
            className="group bg-white rounded-[28px] overflow-hidden border border-orange-100 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >

            <div className="relative">

              <img
                src={food.image}
                alt={food.name}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <button className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md">
                <Heart size={20} />
              </button>

              <div className="absolute bottom-4 left-4 bg-white px-3 py-2 rounded-full flex items-center gap-2 text-sm font-bold">
                <Star size={16} fill="#c59a56" color="#c59a56" />
                {food.rating}
              </div>

            </div>

            <div className="p-5">

              <p className="text-orange-500 text-sm font-semibold">
                {food.category}
              </p>

              <h3 className="text-lg font-bold mt-2">
                {food.name}
              </h3>

              <div className="flex justify-between items-center mt-5">

                <p className="font-black text-xl">
                  ₦{food.price.toLocaleString()}
                </p>

                <button onClick={() => addToCart(food)} aria-label={`Add ${food.name} to cart`} className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition">
                  <ShoppingCart size={20} />
                </button>

              </div>
            </div>

          </div>
        ))}

      </div>
      <div className="mt-10 text-center">
        <Link to="/menu" className="inline-flex items-center gap-2 rounded-full border border-orange-200 px-6 py-3 font-bold text-orange-600 transition hover:bg-orange-50">See the full menu <span aria-hidden="true">→</span></Link>
      </div>

    </section>
  );
}

export default PopularFoods;