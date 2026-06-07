import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

const ease = [0.22, 1, 0.36, 1];

const ALL_IMAGES = [
  { src: "/product-latte.png",     alt: "Truffsy Latte" },
  { src: "/product-iced.png",      alt: "Iced Coffee" },
  { src: "/product-beef.png",      alt: "Beef Burger" },
  { src: "/product-chicken.png",   alt: "Chicken Burger" },
  { src: "/product-caramel.png",   alt: "Caramel Shake" },
  { src: "/product-blueberry.png", alt: "Blueberry Shake" },
  { src: "/product-loaded.png",    alt: "Loaded Fries" },
];

/* Each corner gets its own cycling pool, offset so they show different items */
const CORNER_POOLS = [
  [0, 4, 2, 6],   // top-left
  [1, 5, 3, 0],   // top-right
  [2, 6, 4, 1],   // bottom-left
  [3, 0, 5, 2],   // bottom-right
];

const CORNER_STYLES: React.CSSProperties[] = [
  { top: "clamp(-20px,1vw,10px)",    left:  "clamp(-30px,-2vw,-5px)"  },
  { top: "clamp(-20px,1vw,10px)",    right: "clamp(-30px,-2vw,-5px)"  },
  { bottom: "clamp(-30px,-1vw,0px)", left:  "clamp(-40px,-3vw,-10px)" },
  { bottom: "clamp(-30px,-1vw,0px)", right: "clamp(-40px,-3vw,-10px)" },
];

const CORNER_ROTATIONS = [-12, 12, 10, -10];

/* Fly-in origin for each corner (initial enter position) */
const ENTER_FROM = [
  { x: "-130%", y: "-80%" },
  { x:  "130%", y: "-80%" },
  { x: "-130%", y:  "80%" },
  { x:  "130%", y:  "80%" },
];

/* Exit toward same corner it came from */
const EXIT_TO = ENTER_FROM;

function CornerImage({
  cornerIndex,
  cycleStep,
  ready,
}: {
  cornerIndex: number;
  cycleStep: number;
  ready: boolean;
}) {
  const pool = CORNER_POOLS[cornerIndex];
  const imgIndex = pool[cycleStep % pool.length];
  const img = ALL_IMAGES[imgIndex];
  const rot = CORNER_ROTATIONS[cornerIndex];
  const enter = ENTER_FROM[cornerIndex];
  const exit = EXIT_TO[cornerIndex];

  if (!ready) return null;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        ...CORNER_STYLES[cornerIndex],
        width: "clamp(150px, 20vw, 300px)",
        zIndex: 2,
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${cornerIndex}-${cycleStep}`}
          initial={{ x: enter.x, y: enter.y, opacity: 0, rotate: rot * 1.4, scale: 0.7 }}
          animate={{ x: 0, y: 0, opacity: 1, rotate: rot, scale: 1 }}
          exit={{ x: exit.x, y: exit.y, opacity: 0, rotate: rot * 1.6, scale: 0.6 }}
          transition={{ duration: 0.9, ease }}
          style={{ filter: "drop-shadow(0 18px 48px rgba(0,0,0,0.38))" }}
        >
          <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const { setIsOpen } = useCart();

  /* stagger each corner's cycle by 0.8s so they don't all swap at once */
  const [steps, setSteps] = useState([0, 0, 0, 0]);
  const [ready, setReady] = useState(false);

  /* Initial fly-in: show on mount */
  useEffect(() => {
    setReady(true);
  }, []);

  /* Cycle each corner independently every 3s, staggered */
  useEffect(() => {
    const timers = CORNER_POOLS.map((_, i) =>
      setInterval(() => {
        setSteps((prev) => {
          const next = [...prev];
          next[i] = next[i] + 1;
          return next;
        });
      }, 3000 + i * 800)
    );
    return () => timers.forEach(clearInterval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #FF6B00 0%, #E85800 50%, #CC4A00 100%)" }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute rounded-full" style={{ width: "55vw", height: "55vw", top: "-15vw", left: "-10vw", background: "rgba(255,255,255,0.08)", filter: "blur(80px)" }} />
        <div className="absolute rounded-full" style={{ width: "45vw", height: "45vw", bottom: "-10vw", right: "-5vw", background: "rgba(0,0,0,0.12)", filter: "blur(80px)" }} />
      </div>

      {/* 4 cycling corner images */}
      {[0, 1, 2, 3].map((i) => (
        <CornerImage key={i} cornerIndex={i} cycleStep={steps[i]} ready={ready} />
      ))}

      {/* Centre content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-xl mx-auto">

        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.5 }}
          style={{
            background: "rgba(0,0,0,0.22)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 999,
            padding: "6px 18px",
            marginBottom: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff", display: "inline-block", flexShrink: 0 }} />
          <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">
            Cloud Tower · B-17 Islamabad
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease, delay: 0.65 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 10vw, 7rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textShadow: "0 4px 30px rgba(0,0,0,0.2)",
            marginBottom: "0.5rem",
          }}
        >
          Taste the<br />Luxury.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.82 }}
          style={{
            color: "rgba(255,255,255,0.82)",
            fontSize: "clamp(0.95rem, 2.5vw, 1.15rem)",
            fontWeight: 500,
            marginBottom: "2.2rem",
            lineHeight: 1.6,
          }}
        >
          Gourmet burgers · Truffle coffee · Pure indulgence
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.98 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}
        >
          <button
            onClick={() => setIsOpen(true)}
            className="btn-white"
            style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)", padding: "14px 32px" }}
          >
            Order Now →
          </button>
          <a
            href="#menu"
            className="btn-outline-white"
            style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)", padding: "14px 32px" }}
          >
            Explore Menu
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease, delay: 1.25 }}
          style={{ display: "flex", gap: "clamp(24px, 6vw, 48px)", marginTop: 36, justifyContent: "center" }}
        >
          {[
            { val: "4.9★", label: "Rating" },
            { val: "80+",  label: "Menu Items" },
            { val: "100%", label: "Fresh" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "clamp(1.1rem, 3vw, 1.5rem)" }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 4, zIndex: 10,
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          style={{
            width: 24, height: 40,
            border: "2px solid rgba(255,255,255,0.45)",
            borderRadius: 12,
            display: "flex", alignItems: "flex-start", justifyContent: "center", padding: 4,
          }}
        >
          <div style={{ width: 4, height: 8, background: "rgba(255,255,255,0.8)", borderRadius: 2 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
