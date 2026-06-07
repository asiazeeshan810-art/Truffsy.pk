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

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden" style={{ background: "var(--t-orange-rich)" }}>
      <div className="blob w-[400px] h-[400px] bg-white top-0 right-[-60px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-12"
          >
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-3">Visual Feast</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-3">The TRUFFSY Gallery</h2>
            <p className="text-white/65 max-w-lg mx-auto">A visual journey through our finest creations — every dish, a work of art.</p>
          </motion.div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.id}
                variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.45, delay: i * 0.05 } } }}
                className="break-inside-avoid"
              >
                <motion.div
                  onClick={() => setSelected(item)}
                  whileHover={{ scale: 1.02 }}
                  className="relative rounded-2xl overflow-hidden cursor-pointer t-card group"
                  style={{ minHeight: i % 3 === 0 ? "200px" : i % 3 === 1 ? "155px" : "180px" }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-5">
                    <div className="text-6xl mb-2" style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }}>
                      {item.emoji}
                    </div>
                    <p className="text-white font-semibold text-sm text-center">{item.label}</p>
                    <span className="mt-1.5 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">{item.category}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-xs font-bold tracking-widest uppercase bg-black/40 px-3 py-1 rounded-full">View</span>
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
            style={{ background: "rgba(180,60,0,0.85)", backdropFilter: "blur(20px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="t-card-light p-12 text-center max-w-sm w-full relative rounded-3xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-9xl mb-5" style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.4))" }}>{selected.emoji}</div>
              <h3 className="text-white text-2xl font-bold mb-2">{selected.label}</h3>
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">{selected.category}</span>
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer">
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
