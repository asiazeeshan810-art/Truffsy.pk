import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const galleryItems = [
  { id: 1, emoji: "🍔", label: "Truffle Melt", category: "Burgers" },
  { id: 2, emoji: "☕", label: "Hazelnut Latte", category: "Coffee" },
  { id: 3, emoji: "🍝", label: "Truffle Alfredo", category: "Pasta" },
  { id: 4, emoji: "🍗", label: "Buffalo Wings", category: "Wings" },
  { id: 5, emoji: "🍟", label: "Prime Loaded Fries", category: "Fries" },
  { id: 6, emoji: "🌯", label: "Cajun Wrap", category: "Wraps" },
  { id: 7, emoji: "🧋", label: "Cold Coffee", category: "Coffee" },
  { id: 8, emoji: "🍹", label: "Passion Mojito", category: "Drinks" },
  { id: 9, emoji: "🥪", label: "Club Sandwich", category: "Starters" },
];

const colors = [
  "from-orange-950/60 to-orange-900/30",
  "from-amber-950/60 to-amber-900/30",
  "from-red-950/60 to-red-900/30",
  "from-yellow-950/60 to-yellow-900/30",
  "from-orange-900/60 to-orange-800/30",
  "from-amber-900/60 to-amber-800/30",
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section id="gallery" className="py-28 relative" style={{ background: "linear-gradient(180deg, #080808 0%, #0A0A0A 100%)" }}>
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-14"
          >
            <p className="text-orange text-sm tracking-[0.3em] uppercase font-medium mb-4">Visual Feast</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              The <span className="text-gradient-orange">TRUFFSY</span>{" "}
              <span className="text-gradient-orange">Gallery</span>
            </h2>
            <p className="text-white/50 max-w-lg mx-auto">A visual journey through our finest creations — every dish, a work of art.</p>
          </motion.div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.id}
                variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: i * 0.06 } } }}
                className="break-inside-avoid"
              >
                <motion.div
                  onClick={() => setSelected(item)}
                  whileHover={{ scale: 1.02 }}
                  className={`relative rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${colors[i % colors.length]} border border-white/6 hover:border-orange/30 transition-all duration-300`}
                  style={{ minHeight: i % 3 === 0 ? "220px" : i % 3 === 1 ? "160px" : "190px" }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <div
                      className="text-6xl mb-3"
                      style={{ filter: "drop-shadow(0 4px 12px rgba(232,80,10,0.3))" }}
                    >
                      {item.emoji}
                    </div>
                    <p className="text-white font-semibold text-sm text-center">{item.label}</p>
                    <span className="glass px-2 py-0.5 rounded-full text-xs text-orange mt-2">{item.category}</span>
                  </div>
                  <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center" style={{ background: "rgba(232,80,10,0.15)" }}>
                    <span className="text-white text-xs font-medium tracking-wider uppercase bg-black/40 px-3 py-1 rounded-full">View</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="luxury-card p-12 text-center max-w-sm w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-9xl mb-6" style={{ filter: "drop-shadow(0 8px 24px rgba(232,80,10,0.4))" }}>{selected.emoji}</div>
              <h3 className="text-white text-2xl font-bold font-display mb-2">{selected.label}</h3>
              <span className="glass px-3 py-1 rounded-full text-sm text-orange">{selected.category}</span>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
