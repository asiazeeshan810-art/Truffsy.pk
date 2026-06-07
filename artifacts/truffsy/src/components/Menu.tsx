import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Search } from "lucide-react";
import { menuCategories } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/data/menu";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

function MenuItemCard({ item, icon }: { item: MenuItem; icon: string }) {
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
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28 }}
      className="t-card p-4 flex items-center gap-4 group"
    >
      <div
        className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.18)" }}
      >
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <span className="text-3xl">{icon}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-semibold text-sm truncate">{item.name}</h4>
        {item.description && (
          <p className="text-white/50 text-xs leading-relaxed mt-0.5 line-clamp-2">{item.description}</p>
        )}
        <div className="flex items-baseline gap-1 mt-1.5">
          <span className="text-white font-bold text-sm">Rs. {item.price}</span>
          {item.priceAlt && <span className="text-white/40 text-xs">/ Rs. {item.priceAlt}</span>}
        </div>
      </div>
      <button
        onClick={handleAdd}
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 font-bold text-xs ${
          added ? "bg-green-400 text-white scale-110" : "btn-white"
        }`}
      >
        {added ? "✓" : <Plus size={15} />}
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
    <section id="menu" className="py-24 relative overflow-hidden" style={{ background: "var(--t-orange-deeper)" }}>
      <div className="blob w-[350px] h-[350px] bg-white bottom-[-60px] left-[-60px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-3">Complete Menu</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Every Craving, Covered
            </h2>
            <p className="text-white/65 max-w-lg mx-auto">Explore our full menu and add your favorites directly to cart.</p>
          </motion.div>

          <motion.div variants={fadeUp} className="relative mb-7 max-w-md mx-auto">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search menu..."
              className="w-full rounded-full pl-10 pr-4 py-3 text-white text-sm outline-none transition-all"
              style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.2)" }}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 justify-center mb-9">
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-250 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-white text-orange-600 font-bold"
                    : "text-white/80 hover:text-white hover:bg-white/15"
                }`}
                style={activeCategory !== cat.id ? { background: "rgba(0,0,0,0.15)", border: "1px solid rgba(255,255,255,0.15)" } : {}}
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
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{current?.icon}</span>
                  <h3 className="text-white text-xl font-bold">{current?.name}</h3>
                  <span className="text-white/50 text-sm px-2.5 py-0.5 rounded-full" style={{ background: "rgba(0,0,0,0.2)" }}>{filtered.length} items</span>
                </div>

                {filtered.length === 0 ? (
                  <div className="text-center py-16 text-white/50">
                    <p className="text-5xl mb-4">🔍</p>
                    <p className="text-lg">No items found for "{search}"</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <AnimatePresence>
                      {filtered.map(item => <MenuItemCard key={item.id} item={item} icon={current?.icon ?? "🍽️"} />)}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
