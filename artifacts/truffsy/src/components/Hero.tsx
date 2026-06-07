import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown } from "lucide-react";

function ParticleField() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 8,
    duration: Math.random() * 6 + 6,
    opacity: Math.random() * 0.5 + 0.2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? "#E8500A" : p.id % 3 === 1 ? "#C9A96E" : "#ffffff",
            opacity: p.opacity,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function FloatingBurger() {
  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center"
      animate={{ y: [0, -16, 0], rotate: [0, 1.5, -1.5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full blur-3xl opacity-40" style={{ background: "radial-gradient(circle, #E8500A, transparent)" }} />
        <div className="relative text-[160px] md:text-[220px] lg:text-[260px] select-none drop-shadow-2xl" style={{ filter: "drop-shadow(0 0 40px rgba(232,80,10,0.4))" }}>
          🍔
        </div>
        <motion.div
          className="absolute -top-8 -right-4 text-5xl"
          animate={{ y: [0, -8, 0], x: [0, 4, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute -bottom-4 -left-8 text-4xl"
          animate={{ y: [0, 8, 0], x: [0, -4, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        >
          🫒
        </motion.div>
        <motion.div
          className="absolute top-4 -left-12 text-3xl"
          animate={{ y: [0, -10, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1.5, ease: "easeInOut" }}
        >
          🧀
        </motion.div>
        <motion.div
          className="absolute bottom-8 -right-10 text-3xl"
          animate={{ y: [0, 12, 0], x: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 0.8, ease: "easeInOut" }}
        >
          🌿
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 40);
      mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 30);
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

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "radial-gradient(ellipse at 60% 40%, rgba(232,80,10,0.12) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(201,169,110,0.08) 0%, transparent 50%), #080808" }}>
      <ParticleField />

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: "#E8500A" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-8" style={{ background: "#C9A96E" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
              <span className="text-sm text-white/70 tracking-widest uppercase font-medium">Cloud Tower · B-17 Islamabad</span>
            </motion.div>

            <motion.h1
              className="hero-headline text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Where{" "}
              <span className="text-gradient-orange">Truffle</span>
              <br />
              Meets{" "}
              <span className="text-gradient-gold">Luxury</span>
            </motion.h1>

            <motion.p
              className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              Premium gourmet burgers, specialty coffee, and truffle-inspired creations crafted for those who demand the extraordinary.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
            >
              <button
                onClick={scrollToMenu}
                className="btn-orange px-8 py-4 rounded-full text-base font-bold tracking-wide cursor-pointer"
              >
                Order Now
              </button>
              <button
                onClick={scrollToMenu}
                className="btn-outline-orange px-8 py-4 rounded-full text-base font-bold tracking-wide cursor-pointer"
              >
                View Menu
              </button>
            </motion.div>

            <motion.div
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
            >
              {[["4.9★", "Customer Rating"], ["50+", "Menu Items"], ["100%", "Fresh Daily"]].map(([num, label]) => (
                <div key={label}>
                  <p className="text-2xl font-bold text-orange font-display">{num}</p>
                  <p className="text-white/50 text-xs tracking-wider uppercase">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            style={{ rotateX: springY, rotateY: springX }}
            className="hidden lg:block relative h-[500px]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <FloatingBurger />
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-orange transition-colors duration-300 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={28} />
      </motion.button>
    </section>
  );
}
