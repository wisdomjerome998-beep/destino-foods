import { Heart, ShoppingCart, Star } from "lucide-react";

const foods = [
  {
    name: "Classic Cheeseburger",
    category: "Fast Food",
    price: 6500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
  },
  {
    name: "Jollof Rice & Chicken",
    category: "Nigerian Meals",
    price: 8500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
  },
  {
    name: "Chocolate Doughnuts",
    category: "Snacks",
    price: 3500,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
  },
  {
    name: "Chicken Shawarma",
    category: "Fast Food",
    price: 7000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800",
  },
];

function PopularFoods() {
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

        {foods.map((food, index) => (
          <div
            key={index}
            className="bg-white rounded-[28px] overflow-hidden border border-orange-100 hover:shadow-2xl transition duration-300"
          >

            <div className="relative">

              <img
                src={food.image}
                alt={food.name}
                className="w-full h-56 object-cover"
              />

              <button className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md">
                <Heart size={20} />
              </button>

              <div className="absolute bottom-4 left-4 bg-white px-3 py-2 rounded-full flex items-center gap-2 text-sm font-bold">
                <Star size={16} fill="#f59e0b" color="#f59e0b" />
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

                <button className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition">
                  <ShoppingCart size={20} />
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default PopularFoods;