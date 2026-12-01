import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { foods } from "../data/foods";

const categories = [
  { name: "Nigerian Meals", tagline: "A taste of home", emoji: "🍲" },
  { name: "Fast Food", tagline: "Made for the moment", emoji: "🍔" },
  { name: "Snacks", tagline: "Little bites, big joy", emoji: "🥐" },
  { name: "Small Chops", tagline: "Better when shared", emoji: "🍗" },
  { name: "Drinks", tagline: "Sip something lovely", emoji: "🥤" },
  { name: "Desserts", tagline: "Save room for sweet", emoji: "🍰" },
];

function CategoryCard({ category, image, index, reduceMotion }) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse" || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const tiltX = (0.5 - y) * 18;
    const tiltY = (x - 0.5) * 18;

    cardRef.current.style.setProperty("--card-tilt-x", `${tiltX}deg`);
    cardRef.current.style.setProperty("--card-tilt-y", `${tiltY}deg`);
    cardRef.current.style.setProperty("--spot-x", `${x * 100}%`);
    cardRef.current.style.setProperty("--spot-y", `${y * 100}%`);
  };

  const resetPointer = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--card-tilt-x", "0deg");
    cardRef.current.style.setProperty("--card-tilt-y", "0deg");
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 44, rotateX: -8, scale: 0.96 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="category-card-stage"
    >
      <Link
        ref={cardRef}
        to={`/menu?category=${encodeURIComponent(category.name)}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        onBlur={resetPointer}
        className="category-card group relative isolate flex min-h-[220px] overflow-hidden rounded-[26px] border border-white/70 bg-[#dfe8df] shadow-[0_20px_46px_-25px_rgba(16,34,26,0.68)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 md:min-h-[290px] md:rounded-[30px]"
      >
        {image && (
          <img
            src={image}
            alt=""
            loading="lazy"
            className="category-card-image absolute inset-0 -z-20 h-full w-full object-cover"
          />
        )}
        <div className="category-card-shade absolute inset-0 -z-10" />
        <div className="category-card-spotlight absolute inset-0 -z-[5]" />
        <div className="category-card-content flex w-full flex-col justify-between p-4 text-white md:p-6">
          <div className="flex items-start justify-between gap-2">
            <span className="category-card-icon grid h-10 w-10 place-items-center rounded-xl border border-white/25 bg-white/15 text-xl shadow-sm backdrop-blur-md md:h-12 md:w-12 md:text-2xl">
              {category.emoji}
            </span>
            <span className="category-card-arrow grid h-9 w-9 place-items-center rounded-full border border-white/45 bg-black/10 text-white md:h-10 md:w-10">
              <ArrowUpRight size={18} />
            </span>
          </div>
          <div className="category-card-copy">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 md:text-xs">
              {category.tagline}
            </p>
            <h3 className="text-lg font-black leading-tight drop-shadow-sm md:text-2xl">
              {category.name}
            </h3>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function Categories() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-6 py-20 md:px-16 md:py-28">
      <div aria-hidden="true" className="category-glow pointer-events-none absolute -left-40 top-28 -z-10 h-96 w-96 rounded-full" />
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 md:mb-12">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-orange-600">
              A menu for every mood
            </p>
            <h2 className="text-4xl font-black tracking-tight text-[#1f2d25] md:text-5xl">
              Find your flavour.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-gray-600 md:text-lg">
              From the comfort of home-style classics to the little treat you’ve been thinking about.
            </p>
          </div>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-5 py-3 font-bold text-orange-700 shadow-sm transition hover:border-orange-400 hover:bg-white"
          >
            View full menu
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:gap-6">
          {categories.map((category, index) => {
            const image = foods.find((food) => food.category === category.name)?.image;
            return (
              <CategoryCard
                key={category.name}
                category={category}
                image={image}
                index={index}
                reduceMotion={reduceMotion}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;
