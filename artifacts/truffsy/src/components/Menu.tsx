import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Search } from "lucide-react";
import { menuCategories } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/data/menu";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

function MenuItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="luxury-card p-5 flex items-center gap-4 group"
    >
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-semibold text-sm mb-1 truncate">{item.name}</h4>
        {item.description && (
          <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{item.description}</p>
        )}
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-orange font-bold">Rs. {item.price}</span>
          {item.priceAlt && <span className="text-white/30 text-xs">/ Rs. {item.priceAlt}</span>}
        </div>
      </div>
      <button
        onClick={handleAdd}
        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 font-bold ${
          added ? "bg-green-500 scale-110" : "btn-orange"
        }`}
      >
        {added ? "✓" : <Plus size={16} />}
      </button>
    </motion.div>
  );
}

export default function Menu() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [activeCategory, setActiveCategory] = useState("starters");
  const [search, setSearch] = useState("");

  const current = menuCategories.find(c => c.id === activeCategory);
  const filtered = current?.items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  return (
    <section id="menu" className="py-28 relative" style={{ background: "linear-gradient(180deg, #0A0A0A 0%, #0D0D0D 100%)" }}>
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <p className="text-gold text-sm tracking-[0.3em] uppercase font-medium mb-4">Complete Menu</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Every <span className="text-gradient-orange">Craving</span>,{" "}
              <span className="text-gradient-gold">Covered</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Explore our full menu and add your favorites directly to your cart.</p>
          </motion.div>

          <motion.div variants={fadeUp} className="relative mb-8 max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search menu items..."
              className="w-full glass rounded-full pl-10 pr-4 py-3 text-white placeholder-white/30 text-sm outline-none focus:ring-1 focus:ring-orange/50 transition-all"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center mb-10">
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? "btn-orange"
                    : "glass text-white/60 hover:text-white hover:border-white/20"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + search}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{current?.icon}</span>
                  <h3 className="text-white text-2xl font-bold font-display">{current?.name}</h3>
                  <span className="glass px-3 py-1 rounded-full text-xs text-white/50">{filtered.length} items</span>
                </div>

                {filtered.length === 0 ? (
                  <div className="text-center py-16 text-white/30">
                    <p className="text-5xl mb-4">🔍</p>
                    <p className="text-lg">No items found for "{search}"</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <AnimatePresence>
                      {filtered.map(item => (
                        <MenuItemCard key={item.id} item={item} />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
