import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Plus } from "lucide-react";
import { featuredItems } from "@/data/menu";
import { useCart } from "@/context/CartContext";

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const categoryIcons: Record<string, string> = {
  "Beef Burgers": "🍔",
  "Chicken Burgers": "🍔",
  "Pasta": "🍝",
  "Hot Coffee": "☕",
  "Fries": "🍟",
  "Mojitos": "🍹",
};

export default function FeaturedProducts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { addItem, setIsOpen } = useCart();

  const handleAdd = (item: typeof featuredItems[0]) => {
    addItem(item);
    setIsOpen(true);
  };

  return (
    <section className="py-28 relative" style={{ background: "#0A0A0A" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-orange text-sm tracking-[0.3em] uppercase font-medium mb-4">Chef's Selection</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Featured <span className="text-gradient-orange">Signatures</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Our most celebrated creations — the dishes and drinks that define TRUFFSY.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.map((item, i) => (
              <motion.div key={item.id} variants={fadeUp}>
                <div className="luxury-card group h-full flex flex-col">
                  <div className="relative h-44 flex items-center justify-center overflow-hidden rounded-t-[1.25rem]" style={{ background: "linear-gradient(135deg, rgba(232,80,10,0.08) 0%, rgba(201,169,110,0.05) 100%)" }}>
                    <motion.div
                      className="text-8xl"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                      style={{ filter: "drop-shadow(0 4px 16px rgba(232,80,10,0.2))" }}
                    >
                      {categoryIcons[item.category] || "✨"}
                    </motion.div>
                    <div className="absolute top-4 right-4">
                      <span className="glass px-3 py-1 rounded-full text-xs text-orange font-medium tracking-wider">{item.category}</span>
                    </div>
                    {item.name.toLowerCase().includes("truffle") && (
                      <div className="absolute top-4 left-4">
                        <span className="gradient-orange px-3 py-1 rounded-full text-xs text-white font-bold tracking-wider">Signature</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-white font-bold text-xl mb-2 font-display">{item.name}</h3>
                    <p className="text-white/45 text-sm leading-relaxed flex-1">{item.description}</p>
                    <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/8">
                      <div>
                        <p className="text-orange font-bold text-xl">Rs. {item.price}</p>
                        {item.priceAlt && <p className="text-white/30 text-xs">/ Rs. {item.priceAlt}</p>}
                      </div>
                      <button
                        onClick={() => handleAdd(item)}
                        className="btn-orange w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="text-center mt-12">
            <button
              onClick={() => {
                const el = document.querySelector("#menu");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-outline-orange px-10 py-4 rounded-full font-bold tracking-wide cursor-pointer"
            >
              View Full Menu
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
