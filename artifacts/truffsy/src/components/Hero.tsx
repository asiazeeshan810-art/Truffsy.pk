import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const slides = [
  { label: "Truffle Melt", sub: "Our crown jewel — premium beef & truffle sauce", emoji: "🍔", tag: "Signature" },
  { label: "Blueberry Shake", sub: "Thick, rich, and absolutely indulgent", emoji: "🥤", tag: "Fan Favourite" },
  { label: "Hazelnut Latte", sub: "Expertly pulled espresso with hazelnut warmth", emoji: "☕", tag: "Best Seller" },
  { label: "Truffle Alfredo", sub: "Silky pasta elevated with premium black truffle", emoji: "🍝", tag: "Chef's Pick" },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 20);
      mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 15);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  const scrollToMenu = () => {
    const el = document.querySelector("#menu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const slide = slides[0];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-pattern"
      style={{ background: "var(--t-orange)" }}
    >
      {/* Background blobs */}
      <div className="blob w-[600px] h-[600px] bg-white top-[-100px] right-[-100px]" />
      <div className="blob w-[400px] h-[400px] bg-white bottom-[-50px] left-[-100px]" />

      <div className="max-w-7xl mx-auto px-6 pt-36 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 hero-badge px-4 py-1.5 text-white text-xs font-semibold tracking-widest uppercase mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Cloud Tower · B-17 Islamabad
            </motion.div>

            <motion.h1
              className="hero-headline text-5xl md:text-6xl lg:text-7xl text-white mb-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Taste the<br />Luxury.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mb-2"
            >
              <p className="text-white font-bold text-2xl">{slide.label}</p>
              <p className="text-white/75 text-base mt-1 max-w-sm">{slide.sub}</p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <button
                onClick={scrollToMenu}
                className="btn-white px-7 py-3.5 rounded-full text-sm flex items-center gap-2"
              >
                Order Now
                <ArrowRight size={15} />
              </button>
              <button
                onClick={scrollToAbout}
                className="btn-outline-white px-7 py-3.5 rounded-full text-sm"
              >
                Explore
              </button>
            </motion.div>

            <motion.div
              className="flex items-center gap-6 mt-12 pt-8"
              style={{ borderTop: "1px solid rgba(255,255,255,0.2)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              {[["4.9★", "Rating"], ["80+", "Menu Items"], ["100%", "Fresh"]].map(([num, label]) => (
                <div key={label}>
                  <p className="text-white font-bold text-xl">{num}</p>
                  <p className="text-white/60 text-xs tracking-wider uppercase">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Product Visual */}
          <motion.div
            style={{ rotateX: springY, rotateY: springX }}
            className="flex items-center justify-center relative"
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Glow ring */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, white, transparent)" }} />

            {/* Product card */}
            <div className="relative z-10 t-card-light p-8 md:p-12 rounded-3xl text-center">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-orange-700 bg-white mb-4">
                {slide.tag}
              </span>
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="text-[120px] md:text-[160px] leading-none mb-4"
                style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }}
              >
                {slide.emoji}
              </motion.div>
              <p className="text-white font-bold text-xl">{slide.label}</p>
              <p className="text-white/65 text-sm mt-1">TRUFFSY Signature</p>
            </div>

            {/* Floating items */}
            <motion.div
              className="absolute top-4 right-0 t-card-light rounded-2xl px-4 py-2.5 text-center"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            >
              <p className="text-white text-2xl mb-0.5">☕</p>
              <p className="text-white font-semibold text-xs">Hazelnut Latte</p>
            </motion.div>

            <motion.div
              className="absolute bottom-8 left-0 t-card-light rounded-2xl px-4 py-2.5 text-center"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
            >
              <p className="text-white text-2xl mb-0.5">🍟</p>
              <p className="text-white font-semibold text-xs">Loaded Fries</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-white flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-white rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
