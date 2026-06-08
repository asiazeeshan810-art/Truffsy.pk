import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const galleryItems = [
  { id: 1, image: "/menu-truffle-melt.png", label: "Truffle Melt", category: "Beef Burgers", price: "999", description: "Our signature beef burger crowned with premium truffle sauce and aged cheese." },
  { id: 2, image: "/menu-hazelnut-latte.png", label: "Hazelnut Latte", category: "Hot Coffee", price: "499", description: "Rich hazelnut aroma meets expertly pulled espresso in perfect harmony." },
  { id: 3, image: "/menu-truffle-alfredo.png", label: "Truffle Alfredo", category: "Pasta", price: "1199", description: "Silky Alfredo pasta elevated with premium black truffle." },
  { id: 4, image: "/menu-buffalo-wings.png", label: "Buffalo Wings", category: "Wings", price: "599", description: "Crispy wings tossed in bold, fiery buffalo sauce." },
  { id: 5, image: "/menu-prime-loaded-fries.png", label: "Prime Loaded Fries", category: "Fries", price: "799", description: "Crispy fries loaded with premium toppings, cheese drizzle, and signature sauces." },
  { id: 6, image: "/menu-cajun-wrap.png", label: "Cajun Wrap", category: "Wraps", price: "649", description: "Spiced Cajun chicken wrapped with fresh veggies and creamy sauce." },
  { id: 7, image: "/menu-caramel-latte-cold.png", label: "Caramel Latte (Cold)", category: "Cold Coffee", price: "499", description: "Iced caramel espresso delight — smooth, sweet, and refreshing." },
  { id: 8, image: "/menu-passion-fruit-mojito.png", label: "Passion Fruit Mojito", category: "Mojitos", price: "399", description: "Vibrant tropical passion fruit blended with fresh mint and lime." },
  { id: 9, image: "/menu-club-sandwich.png", label: "Club Sandwich", category: "Starters", price: "549", description: "Triple-stacked club sandwich packed with premium fillings." },
  { id: 10, image: "/menu-truffle-chick.png", label: "Truffle Chick", category: "Chicken Burgers", price: "779", description: "Crispy golden chicken patty finished with our signature truffle sauce." },
  { id: 11, image: "/menu-mango-chiller.png", label: "Mango Chiller", category: "Chillers", price: "399", description: "Chilled tropical mango blended into a refreshing summer cooler." },
  { id: 12, image: "/menu-blueberry-shake.png", label: "Blueberry Shake", category: "Shakes", price: "499", description: "Creamy blueberry shake whipped to thick, frosty perfection." },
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
                  className="relative rounded-2xl overflow-hidden cursor-pointer t-card group flex flex-col items-center justify-center p-5"
                >
                  <div className="relative flex items-center justify-center h-40 w-40 mx-auto">
                    <span
                      aria-hidden
                      className="absolute bottom-2 w-24 h-3.5 rounded-[50%] blur-md"
                      style={{ background: "rgba(0,0,0,0.32)" }}
                    />
                    <img
                      src={item.image}
                      alt={item.label}
                      loading="lazy"
                      className="relative h-full w-full object-contain transition-transform duration-300 group-hover:-translate-y-1.5"
                      style={{ filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.4))" }}
                    />
                  </div>
                  <p className="text-white font-bold text-sm text-center mt-3">{item.label}</p>
                  <p className="text-white/55 text-xs text-center mt-1 line-clamp-2 max-w-[14rem]">{item.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="bg-white/20 text-white text-[11px] px-2 py-0.5 rounded-full">{item.category}</span>
                    <span className="text-white font-extrabold text-sm">Rs. {item.price}</span>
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
              <div className="relative flex items-center justify-center h-56 w-full mb-5">
                <span
                  aria-hidden
                  className="absolute bottom-2 w-36 h-5 rounded-[50%] blur-lg"
                  style={{ background: "rgba(0,0,0,0.3)" }}
                />
                <img
                  src={selected.image}
                  alt={selected.label}
                  className="relative h-full w-auto max-w-full object-contain"
                  style={{ filter: "drop-shadow(0 16px 28px rgba(0,0,0,0.45))" }}
                />
              </div>
              <h3 className="text-white text-2xl font-bold mb-2">{selected.label}</h3>
              <p className="text-white/70 text-sm mb-4 max-w-xs mx-auto">{selected.description}</p>
              <div className="flex items-center justify-center gap-3">
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">{selected.category}</span>
                <span className="text-white font-extrabold text-lg">Rs. {selected.price}</span>
              </div>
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
