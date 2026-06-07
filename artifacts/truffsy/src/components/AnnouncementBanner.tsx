import { motion } from "framer-motion";

const messages = [
  "🚀 Free delivery on orders above Rs. 1,500",
  "🍔 New: Truffle Melt — our crown jewel burger is here",
  "☕ Try our Hazelnut Latte — crafted by expert baristas",
  "💎 Premium ingredients. No compromises. Ever.",
  "📦 Cash on Delivery · Order via WhatsApp · Fast & Easy",
  "🌿 Truffle Alfredo — silky pasta elevated with black truffle",
  "⭐ Rated 4.9/5 by 200+ happy guests in Islamabad",
  "🎉 Samosa Box deal — 12 Samosas + 3 Sauces for just Rs. 1,999",
];

const track = [...messages, ...messages];

export default function AnnouncementBanner() {
  return (
    <div
      className="relative overflow-hidden flex items-center z-50"
      style={{
        background: "rgba(0,0,0,0.22)",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        height: 36,
      }}
    >
      <motion.div
        className="flex items-center gap-0 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {track.map((msg, i) => (
          <span
            key={i}
            className="text-white/90 text-xs font-medium tracking-wide px-8 flex items-center gap-2"
          >
            {msg}
            <span className="text-white/30 text-base leading-none mx-2">·</span>
          </span>
        ))}
      </motion.div>

      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 pointer-events-none z-10"
        style={{ background: "linear-gradient(to right, rgba(232,88,0,0.6), transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 pointer-events-none z-10"
        style={{ background: "linear-gradient(to left, rgba(232,88,0,0.6), transparent)" }}
      />
    </div>
  );
}
