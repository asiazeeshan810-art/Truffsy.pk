import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLocation } from "wouter";
import { Plus, ArrowRight } from "lucide-react";
import { featuredItems } from "@/data/menu";
import { useCart } from "@/context/CartContext";

const stagger = { visible: { transition: { staggerChildren: 0.09 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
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
  const [, setLocation] = useLocation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { addItem, setIsOpen } = useCart();

  const handleAdd = (item: typeof featuredItems[0]) => {
    addItem(item);
    setIsOpen(true);
  };

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "var(--t-orange)" }}>
      <div className="blob w-[400px] h-[400px] bg-white top-10 right-[-80px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUp} className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-3">Chef's Selection</p>
              <h2 className="section-title text-4xl md:text-5xl text-white">
                Featured<br />Signatures
              </h2>
            </div>
            <button
              onClick={() => setLocation("/menu")}
              className="btn-white px-6 py-3 rounded-full text-sm flex items-center gap-2 cursor-pointer"
            >
              View Full Menu <ArrowRight size={14} />
            </button>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredItems.map((item, i) => (
              <motion.div key={item.id} variants={fadeUp}>
                <div className="t-card group h-full flex flex-col overflow-hidden">
                  <div
                    className="relative h-44 flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.15)" }}
                  >
                    <motion.div
                      className="flex items-center justify-center"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="max-h-40 w-auto max-w-full object-contain"
                          style={{ filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.4))" }}
                        />
                      ) : (
                        <span
                          className="text-8xl"
                          style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))" }}
                        >
                          {categoryIcons[item.category] || "✨"}
                        </span>
                      )}
                    </motion.div>
                    {item.name.toLowerCase().includes("truffle") && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-white text-orange-600 px-3 py-1 rounded-full text-xs font-bold">Signature</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/20 text-white px-2.5 py-1 rounded-full text-xs font-medium">{item.category}</span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-white font-bold text-lg mb-1.5">{item.name}</h3>
                    <p className="text-white/60 text-sm leading-relaxed flex-1 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                      <div>
                        <p className="text-white font-bold text-lg">Rs. {item.price}</p>
                        {item.priceAlt && <p className="text-white/45 text-xs">/ Rs. {item.priceAlt}</p>}
                      </div>
                      <button
                        onClick={() => handleAdd(item)}
                        className="btn-white w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
