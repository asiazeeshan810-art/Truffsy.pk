import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reasons = [
  { icon: "🫒", title: "Premium Ingredients", desc: "We source only the finest — from black truffle to artisan breads. Every ingredient is selected for uncompromised quality." },
  { icon: "🔥", title: "Fresh Preparation", desc: "Nothing sits. Every order is prepared fresh the moment it's placed — because great food cannot be rushed, only crafted." },
  { icon: "📜", title: "Signature Recipes", desc: "Our recipes are developed by culinary experts blending global techniques with local soul. You won't find these flavors anywhere else." },
  { icon: "💎", title: "Luxury Experience", desc: "From the moment you browse our menu to the final bite — every touchpoint is designed to feel premium." },
  { icon: "⚡", title: "Fast Delivery", desc: "Luxury shouldn't make you wait. We ensure swift, careful delivery straight to your door." },
  { icon: "⭐", title: "Exceptional Quality", desc: "Every dish is a standard. Our team holds every plate to the highest bar — consistently, every single time." },
];

export default function WhyChoose() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "#080808" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl opacity-5" style={{ background: "radial-gradient(circle, #E8500A, #FF7A38)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-16"
          >
            <p className="text-orange text-sm tracking-[0.3em] uppercase font-medium mb-4">Why TRUFFSY</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Beyond a Restaurant.<br />
              <span className="text-gradient-orange">A Standard.</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Everything we do is with purpose. Here's why our guests keep coming back.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.05 } } }}
              >
                <div className="luxury-card p-8 group h-full">
                  <div className="relative mb-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300" style={{ background: "rgba(232,80,10,0.1)", border: "1px solid rgba(232,80,10,0.15)" }}>
                      {reason.icon}
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 font-display">{reason.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.4 } } }}
            className="mt-16 glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 rounded-3xl opacity-20" style={{ background: "linear-gradient(135deg, rgba(232,80,10,0.3) 0%, transparent 50%, rgba(201,169,110,0.2) 100%)" }} />
            <div className="relative z-10">
              <p className="text-5xl mb-4">🏆</p>
              <h3 className="section-title text-3xl md:text-4xl text-white mb-4">
                The TRUFFSY Promise
              </h3>
              <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
                Every order you place is a promise we take seriously. If you're not completely satisfied, we'll make it right. Because your trust is the most valuable ingredient we work with.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
