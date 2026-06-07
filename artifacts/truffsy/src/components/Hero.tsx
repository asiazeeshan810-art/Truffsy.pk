import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { setIsOpen } = useCart();

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #FF6B00 0%, #E85800 50%, #CC4A00 100%)" }}
    >
      {/* ── Blurred ambient blobs ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: "55vw", height: "55vw",
            top: "-15vw", left: "-10vw",
            background: "rgba(255,255,255,0.08)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "45vw", height: "45vw",
            bottom: "-10vw", right: "-5vw",
            background: "rgba(0,0,0,0.12)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* ════════════════════════════════════════
          PRODUCT IMAGES — fly in from corners
          ════════════════════════════════════════ */}

      {/* TOP-LEFT: Latte — flies in from left + top */}
      <motion.div
        initial={{ x: "-120%", y: "-80%", opacity: 0, rotate: -18, scale: 0.7 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: -12, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.1 }}
        className="absolute pointer-events-none"
        style={{
          top: "clamp(-30px, 2vw, 20px)",
          left: "clamp(-20px, -2vw, 10px)",
          width: "clamp(160px, 22vw, 320px)",
          zIndex: 2,
          filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.35))",
        }}
      >
        <img src="/product-latte.png" alt="Truffsy Latte" style={{ width: "100%", height: "auto" }} />
      </motion.div>

      {/* TOP-RIGHT: Iced Coffee — flies in from right + top */}
      <motion.div
        initial={{ x: "120%", y: "-80%", opacity: 0, rotate: 18, scale: 0.7 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: 12, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.2 }}
        className="absolute pointer-events-none"
        style={{
          top: "clamp(-20px, 3vw, 30px)",
          right: "clamp(-20px, -2vw, 10px)",
          width: "clamp(160px, 22vw, 320px)",
          zIndex: 2,
          filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.35))",
        }}
      >
        <img src="/product-iced.png" alt="Truffsy Iced Coffee" style={{ width: "100%", height: "auto" }} />
      </motion.div>

      {/* BOTTOM-LEFT: Beef Burger — flies in from left + bottom */}
      <motion.div
        initial={{ x: "-120%", y: "80%", opacity: 0, rotate: 14, scale: 0.7 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: 10, scale: 1 }}
        transition={{ duration: 1.15, ease, delay: 0.3 }}
        className="absolute pointer-events-none"
        style={{
          bottom: "clamp(-30px, 0vw, 0px)",
          left: "clamp(-30px, -3vw, 0px)",
          width: "clamp(180px, 26vw, 380px)",
          zIndex: 2,
          filter: "drop-shadow(0 20px 60px rgba(0,0,0,0.4))",
        }}
      >
        <img src="/product-beef.png" alt="Beef Burger" style={{ width: "100%", height: "auto" }} />
      </motion.div>

      {/* BOTTOM-RIGHT: Chicken Burger — flies in from right + bottom */}
      <motion.div
        initial={{ x: "120%", y: "80%", opacity: 0, rotate: -14, scale: 0.7 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: -10, scale: 1 }}
        transition={{ duration: 1.15, ease, delay: 0.4 }}
        className="absolute pointer-events-none"
        style={{
          bottom: "clamp(-30px, 0vw, 0px)",
          right: "clamp(-30px, -3vw, 0px)",
          width: "clamp(180px, 26vw, 380px)",
          zIndex: 2,
          filter: "drop-shadow(0 20px 60px rgba(0,0,0,0.4))",
        }}
      >
        <img src="/product-chicken.png" alt="Chicken Burger" style={{ width: "100%", height: "auto" }} />
      </motion.div>

      {/* ════════════════════════════════════════
          CENTRE CONTENT
          ════════════════════════════════════════ */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl mx-auto">

        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.55 }}
          className="flex items-center gap-2 mb-6"
          style={{
            background: "rgba(0,0,0,0.22)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 999,
            padding: "6px 18px",
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff", display: "inline-block" }} />
          <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">
            Cloud Tower · B-17 Islamabad
          </span>
        </motion.div>

        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.65 }}
          className="mb-5"
        >
          <img
            src="/logo-icon.jpg"
            alt="TRUFFSY"
            style={{
              width: "clamp(64px, 14vw, 96px)",
              height: "clamp(64px, 14vw, 96px)",
              borderRadius: "50%",
              border: "3px solid rgba(255,255,255,0.35)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              objectFit: "cover",
            }}
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease, delay: 0.75 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.8rem, 9vw, 6.5rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textShadow: "0 4px 30px rgba(0,0,0,0.25)",
            marginBottom: "0.4rem",
          }}
        >
          Taste the<br />Luxury.
        </motion.h1>

        {/* Sub-tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.9 }}
          style={{
            color: "rgba(255,255,255,0.82)",
            fontSize: "clamp(0.95rem, 2.5vw, 1.2rem)",
            fontWeight: 500,
            marginBottom: "2.2rem",
            lineHeight: 1.6,
          }}
        >
          Gourmet burgers · Truffle coffee · Pure indulgence
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.05 }}
          className="flex flex-wrap gap-3 justify-center"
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
          transition={{ duration: 1, ease, delay: 1.3 }}
          className="flex gap-8 mt-10 justify-center"
        >
          {[
            { val: "4.9★", label: "Rating" },
            { val: "80+", label: "Menu Items" },
            { val: "100%", label: "Fresh" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "clamp(1.1rem, 3vw, 1.5rem)" }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          style={{
            width: 24, height: 40,
            border: "2px solid rgba(255,255,255,0.5)",
            borderRadius: 12,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: 4,
          }}
        >
          <div style={{ width: 4, height: 8, background: "rgba(255,255,255,0.8)", borderRadius: 2 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
