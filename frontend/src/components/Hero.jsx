import { useRef } from "react";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Link } from "react-router-dom";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 120,
    damping: 20,
  });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageParallax = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -48]),
    { stiffness: 70, damping: 24 },
  );
  const glowParallax = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const handlePointerMove = (event) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden px-6 pb-20 pt-12 md:px-16 md:pb-28 md:pt-16"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-20 -z-10 h-[520px] w-[520px] rounded-full bg-orange-200/50 blur-3xl"
        style={{ y: reduceMotion ? 0 : glowParallax }}
      />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10 opacity-30" />

      <div className="mx-auto grid max-w-[1440px] items-center gap-14 md:grid-cols-[0.94fr_1.06fr] md:gap-10">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: 0.08 } },
          }}
          className="relative z-10"
        >
          <motion.div
            variants={reveal}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/70 px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm backdrop-blur"
          >
            <Star size={15} fill="currentColor" />
            Made fresh. Delivered with love.
          </motion.div>

          <motion.h1
            variants={reveal}
            className="max-w-2xl text-5xl font-black leading-[1.04] tracking-tight text-[#1f2d25] md:text-7xl xl:text-[5.5rem]"
          >
            Good food.
            <br />
            <span className="hero-title-accent">Great moments.</span>
          </motion.h1>

          <motion.p
            variants={reveal}
            className="mt-6 max-w-lg text-lg leading-8 text-gray-600 md:text-xl"
          >
            Nigerian favourites, feel-good bites and little treats for the moments worth savouring.
          </motion.p>

          <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold text-white shadow-xl shadow-orange-200/60 transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Explore the menu
              <ArrowRight size={19} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="#about"
              className="rounded-full border border-[#d6ddd6] bg-white/70 px-7 py-4 font-bold text-[#1f2d25] backdrop-blur transition hover:border-orange-300 hover:bg-white"
            >
              Our story
            </a>
          </motion.div>

          <motion.div variants={reveal} className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" className="h-11 w-11 rounded-full border-4 border-[#f5f6f1] object-cover" alt="Destino customer" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" className="h-11 w-11 rounded-full border-4 border-[#f5f6f1] object-cover" alt="Destino customer" />
              <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100" className="h-11 w-11 rounded-full border-4 border-[#f5f6f1] object-cover" alt="Destino customer" />
            </div>
            <div>
              <p className="font-bold text-[#1f2d25]">A little joy in every order</p>
              <p className="mt-0.5 text-sm text-gray-500">Freshly prepared, just for you</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-3d-stage relative mx-auto w-full max-w-[650px]"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={{
            perspective: 1100,
            rotateX: reduceMotion ? 0 : rotateX,
            rotateY: reduceMotion ? 0 : rotateY,
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >
          <motion.div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[42%] bg-orange-200/60 blur-3xl"
            style={{ y: reduceMotion ? 0 : glowParallax }}
          />
          <div className="hero-image-frame relative overflow-hidden rounded-[34px] border border-white/70 bg-[#e7ece5] p-2 shadow-[0_36px_90px_-38px_rgba(27,58,40,0.55)] md:rounded-[42px] md:p-3">
            <motion.img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400"
              alt="A freshly prepared pizza topped with colourful ingredients"
              className="h-[400px] w-full rounded-[28px] object-cover md:h-[570px] md:rounded-[34px]"
              style={{ y: reduceMotion ? 0 : imageParallax, scale: 1.08 }}
              whileHover={reduceMotion ? undefined : { scale: 1.12 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <div className="pointer-events-none absolute inset-2 rounded-[28px] bg-gradient-to-t from-[#10221a]/55 via-transparent to-white/10 md:inset-3 md:rounded-[34px]" />

            <motion.div
              className="hero-special-card absolute bottom-7 left-7 right-7 rounded-2xl border border-white/50 bg-white/85 p-4 shadow-xl backdrop-blur-xl md:bottom-9 md:left-9 md:right-auto md:min-w-[250px] md:p-5"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.8, duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-100 text-orange-700">
                  <Sparkles size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-700">Chef’s favourite</p>
                  <p className="mt-1 font-black text-[#1f2d25]">Made for your moment</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            aria-hidden="true"
            className="hero-orbit hero-orbit-one"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            aria-hidden="true"
            className="hero-orbit hero-orbit-two"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -right-1 top-12 hidden rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-lg backdrop-blur-md md:block"
            animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-sm font-bold text-[#1f2d25]">A taste of home</span>
            <span className="mt-1 block text-xs text-gray-500">With a little extra magic</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
