import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, ShoppingCart, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { foods } from "../data/foods";
import { useCart } from "../context/useCart";

const categories = [
  "All",
  "Nigerian Meals",
  "Fast Food",
  "Snacks",
  "Small Chops",
  "Drinks",
  "Desserts",
];

function Menu() {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(
    categories.includes(requestedCategory) ? requestedCategory : "All",
  );
  const [searchTerm, setSearchTerm] = useState("");

  const { addToCart } = useCart();

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      activeCategory === "All" ||
      food.category === activeCategory;

    const matchesSearch =
      food.name.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <section className="px-6 md:px-16 py-16 bg-[#f5f6f1]">

        <div className="max-w-3xl mx-auto text-center">

          <p className="text-orange-500 font-bold tracking-widest">
            DISCOVER OUR MENU
          </p>

          <h1 className="text-4xl md:text-6xl font-black mt-4">
            Deliciousness
            <span className="text-orange-500"> awaits.</span>
          </h1>

          <p className="text-gray-500 mt-5 leading-7">
            Explore meals, snacks, drinks and sweet treats
            carefully prepared to satisfy your cravings.
          </p>

        </div>

        <div className="max-w-xl mx-auto mt-10 bg-white flex items-center gap-3 px-5 py-4 rounded-2xl border border-orange-100 shadow-sm">

          <Search className="text-gray-400" />

          <input
            type="text"
            placeholder="Search for your favourite food..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full outline-none bg-transparent"
          />

        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-10">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-3 rounded-full font-semibold transition ${
                activeCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-600 border border-orange-100 hover:bg-orange-100"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 mt-14">

          {filteredFoods.map((food) => (
            <div
              key={food.id}
              className="bg-white rounded-[28px] overflow-hidden border border-orange-100 hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >

              <div className="relative">

                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-56 object-cover"
                />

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

                <p className="text-gray-500 text-sm mt-2 leading-6">
                  {food.description}
                </p>

                <div className="flex justify-between items-center mt-5">

                  <p className="font-black text-xl">
                    ₦{food.price.toLocaleString()}
                  </p>

                  <button
                    onClick={() => addToCart(food)}
                    className="bg-orange-500 text-white p-3 rounded-xl hover:bg-orange-600 transition"
                  >
                    <ShoppingCart size={20} />
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

        {filteredFoods.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold">No food found</h3>
            <p className="text-gray-500 mt-3">
              Try searching for something else.
            </p>
          </div>
        )}

      </section>

      <Footer />
    </>
  );
}

export default Menu;