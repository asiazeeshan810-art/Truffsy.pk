import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

const spring = { type: "spring" as const, stiffness: 80, damping: 18, mass: 1.1 };

const ALL_IMAGES = [
  { src: "/menu-truffle-melt.png",        alt: "Truffle Melt Burger" },
  { src: "/menu-blueberry-shake.png",     alt: "Blueberry Shake" },
  { src: "/menu-mango-chiller.png",       alt: "Mango Chiller" },
  { src: "/menu-caramel-latte.png",       alt: "Caramel Latte" },
  { src: "/menu-truffle-chick.png",       alt: "Truffle Chick Burger" },
  { src: "/menu-strawberry-shake.png",    alt: "Strawberry Shake" },
  { src: "/menu-peach-chiller.png",       alt: "Peach Chiller" },
  { src: "/menu-white-mocha.png",         alt: "White Mocha" },
  { src: "/menu-prime-loaded-fries.png",  alt: "Loaded Fries" },
  { src: "/menu-passion-fruit-mojito.png", alt: "Passion Fruit Mojito" },
  { src: "/menu-club-sandwich.png",       alt: "Club Sandwich" },
  { src: "/menu-vanilla-latte.png",       alt: "Vanilla Latte" },
  { src: "/menu-honey-garlic-wings.png",  alt: "Honey Garlic Wings" },
  { src: "/menu-blueberry-mojito.png",    alt: "Blueberry Mojito" },
  { src: "/menu-quesadilla.png",          alt: "Quesadilla" },
  { src: "/menu-hazelnut-latte-cold.png", alt: "Iced Hazelnut Latte" },
];

const CORNER_POOLS = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14, 15],
];

const CORNER_STYLES: React.CSSProperties[] = [
  { top:    "clamp(-10px, 2vw, 20px)",  left:  "clamp(-30px, -1vw, 0px)"  },
  { top:    "clamp(-10px, 2vw, 20px)",  right: "clamp(-30px, -1vw, 0px)"  },
  { bottom: "clamp(-20px, 0vw, 0px)",   left:  "clamp(-30px, -2vw, 0px)"  },
  { bottom: "clamp(-20px, 0vw, 0px)",   right: "clamp(-30px, -2vw, 0px)"  },
];

const CORNER_ROTATIONS = [-11, 11, 9, -9];

const ENTER = [
  { x: "-160%", y: "-100%", rotate: -25, scale: 0.5 },
  { x:  "160%", y: "-100%", rotate:  25, scale: 0.5 },
  { x: "-160%", y:  "100%", rotate:  20, scale: 0.5 },
  { x:  "160%", y:  "100%", rotate: -20, scale: 0.5 },
];

const EXIT = ENTER.map(e => ({ ...e, scale: 0.4 }));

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
  const img = ALL_IMAGES[pool[cycleStep % pool.length]];
  const rot = CORNER_ROTATIONS[cornerIndex];
  const enter = ENTER[cornerIndex];
  const exit = EXIT[cornerIndex];

  if (!ready) return null;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        ...CORNER_STYLES[cornerIndex],
        width: "clamp(175px, 23vw, 360px)",
        zIndex: 2,
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${cornerIndex}-${cycleStep}`}
          initial={enter}
          animate={{ x: 0, y: 0, rotate: rot, scale: 1, opacity: 1 }}
          exit={{ ...exit, opacity: 0 }}
          transition={spring}
          style={{
            filter: "drop-shadow(0 20px 55px rgba(0,0,0,0.42))",
            /* float bob via CSS once settled */
            ["--rot" as string]: `${rot}deg`,
          }}
        >
          {/* inner div carries the float animation so it doesn't fight framer */}
          <div className="product-float" style={{ ["--rot" as string]: `${rot}deg` }}>
            <img
              src={img.src}
              alt={img.alt}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const { setIsOpen } = useCart();
  const [, setLocation] = useLocation();
  const [steps, setSteps] = useState([0, 0, 0, 0]);
  const [ready, setReady] = useState(false);

  useEffect(() => { setReady(true); }, []);

  useEffect(() => {
    const timers = CORNER_POOLS.map((_, i) =>
      setInterval(() => {
        setSteps(prev => { const n = [...prev]; n[i]++; return n; });
      }, 3200 + i * 750)
    );
    return () => timers.forEach(clearInterval);
  }, []);

  const textEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(160deg, #FF7A00 0%, #E85800 45%, #C84000 100%)", paddingTop: 150, paddingBottom: 90 }}
    >

      {/* ══════════════════════════════════════
          3-D PERSPECTIVE GRID (scrolling floor)
          ══════════════════════════════════════ */}
      <div className="hero-grid-3d" style={{ zIndex: 0 }}>
        <div className="hero-grid-3d-inner" />
      </div>

      {/* Pulsing ambient orbs */}
      <div
        className="hero-orb"
        style={{
          width: "50vw", height: "50vw",
          top: "-12vw", left: "-8vw",
          background: "rgba(255,255,255,0.11)",
          animationDelay: "0s",
        }}
      />
      <div
        className="hero-orb"
        style={{
          width: "38vw", height: "38vw",
          bottom: "-8vw", right: "-4vw",
          background: "rgba(0,0,0,0.14)",
          animationDelay: "3s",
        }}
      />
      <div
        className="hero-orb"
        style={{
          width: "25vw", height: "25vw",
          top: "30%", left: "37%",
          background: "rgba(255,200,100,0.07)",
          animationDelay: "1.5s",
        }}
      />

      {/* ═══════════════
          4 CORNER IMAGES
          ═══════════════ */}
      {[0, 1, 2, 3].map(i => (
        <CornerImage key={i} cornerIndex={i} cycleStep={steps[i]} ready={ready} />
      ))}

      {/* ══════════════
          CENTRE CONTENT
          ══════════════ */}
      <div
        className="relative flex flex-col items-center text-center px-4"
        style={{ zIndex: 10, maxWidth: 580 }}
      >
        {/* Headline — each word cascades in */}
        <div style={{ overflow: "hidden", marginBottom: "0.3rem" }}>
          <motion.h1
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: textEase, delay: 0.55 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(3rem, 10.5vw, 7.5rem)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              textShadow: "0 6px 40px rgba(0,0,0,0.22)",
              paddingBottom: "0.14em",
            }}
          >
Muffled Truffle<br />Affair
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: textEase, delay: 0.85 }}
          style={{
            color: "rgba(255,255,255,0.78)",
            fontSize: "clamp(0.9rem, 2.4vw, 1.12rem)",
            fontWeight: 500,
            marginBottom: "2.4rem",
            letterSpacing: "0.01em",
          }}
        >
          Gourmet burgers · Truffle coffee · Pure indulgence
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: textEase, delay: 1.0 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 8px 32px rgba(0,0,0,0.25)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => setIsOpen(true)}
            className="btn-white"
            style={{ fontSize: "clamp(0.9rem, 2.3vw, 1.05rem)", padding: "14px 34px" }}
          >
            Order Now →
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => setLocation("/menu")}
            className="btn-outline-white"
            style={{ fontSize: "clamp(0.9rem, 2.3vw, 1.05rem)", padding: "14px 34px", cursor: "pointer" }}
          >
            Explore Menu
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: textEase, delay: 1.25 }}
          style={{ display: "flex", gap: "clamp(20px, 6vw, 52px)", marginTop: 38, justifyContent: "center" }}
        >
          {[
            { val: "4.9★", label: "Rating" },
            { val: "80+",  label: "Menu Items" },
            { val: "100%", label: "Fresh" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + i * 0.12, duration: 0.55, ease: textEase }}
              style={{ textAlign: "center" }}
            >
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "clamp(1.1rem, 3vw, 1.55rem)", textShadow: "0 2px 12px rgba(0,0,0,0.18)" }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 2 }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Location pill */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: textEase, delay: 1.7 }}
          style={{
            background: "rgba(0,0,0,0.24)",
            border: "1px solid rgba(255,255,255,0.28)",
            borderRadius: 999,
            padding: "6px 20px",
            marginTop: 32,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backdropFilter: "blur(8px)",
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff", display: "inline-block", flexShrink: 0 }}
          />
          <span style={{ color: "rgba(255,255,255,0.92)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Cloud Tower · B-17 Islamabad
          </span>
        </motion.div>
      </div>

      {/* Scroll mouse indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 10 }}
      >
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ repeat: Infinity, duration: 1.7, ease: "easeInOut" }}
          style={{
            width: 24, height: 40,
            border: "2px solid rgba(255,255,255,0.4)",
            borderRadius: 12,
            display: "flex", alignItems: "flex-start", justifyContent: "center", padding: 5,
          }}
        >
          <div style={{ width: 4, height: 8, background: "rgba(255,255,255,0.85)", borderRadius: 2 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
