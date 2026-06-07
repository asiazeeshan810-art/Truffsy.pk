import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Search, Check } from "lucide-react";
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
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-[1.75rem] overflow-hidden"
      style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 10px 30px rgba(0,0,0,0.18)" }}
    >
      {/* Visual */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: "radial-gradient(120% 120% at 50% 0%, rgba(255,140,40,0.28) 0%, rgba(0,0,0,0.28) 75%)" }}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-[1.08]"
          />
        ) : (
          <span className="text-6xl transition-transform duration-500 group-hover:scale-110" style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.35))" }}>
            {icon}
          </span>
        )}

        {/* Price badge */}
        <div
          className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-extrabold tracking-wide backdrop-blur-sm"
          style={{ background: "rgba(255,255,255,0.95)", color: "var(--t-orange)" }}
        >
          Rs. {item.price}{item.priceAlt && <span className="text-orange-400/70 font-bold"> / {item.priceAlt}</span>}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <h4 className="text-white font-bold text-base leading-snug">{item.name}</h4>
        {item.description && (
          <p className="text-white/55 text-xs leading-relaxed mt-1.5 line-clamp-2">{item.description}</p>
        )}

        <button
          onClick={handleAdd}
          className={`mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm cursor-pointer transition-all duration-300 ${
            added ? "bg-green-400 text-white" : "btn-white hover:opacity-90"
          }`}
        >
          {added ? (
            <>Added <Check size={16} /></>
          ) : (
            <>Add to Cart <Plus size={16} /></>
          )}
        </button>
      </div>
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
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
