const categories = [
  { name: "Nigerian Meals", emoji: "🍛" },
  { name: "Fast Food", emoji: "🍔" },
  { name: "Snacks", emoji: "🥐" },
  { name: "Small Chops", emoji: "🍗" },
  { name: "Drinks", emoji: "🥤" },
  { name: "Desserts", emoji: "🍰" },
];

function Categories() {
  return (
    <section className="px-6 md:px-16 py-16">

      <div className="flex justify-between items-end mb-10">

        <div>
          <p className="text-orange-500 font-bold mb-2">OUR MENU</p>
          <h2 className="text-3xl md:text-4xl font-black">
            Explore categories
          </h2>
        </div>

        <button className="text-orange-500 font-bold">
          View all →
        </button>

      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">

        {categories.map((category, index) => (
          <div
            key={index}
            className="bg-white border border-orange-100 rounded-3xl p-7 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
          >

            <div className="text-5xl mb-4">
              {category.emoji}
            </div>

            <h3 className="font-bold text-sm md:text-base">
              {category.name}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;