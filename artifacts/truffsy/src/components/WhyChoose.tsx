import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reasons = [
  { icon: "🫒", title: "Premium Ingredients", desc: "We source only the finest — from black truffle to artisan breads. Every ingredient selected for uncompromised quality." },
  { icon: "🔥", title: "Fresh Preparation", desc: "Nothing sits. Every order is prepared fresh the moment it's placed — because great food cannot be rushed, only crafted." },
  { icon: "📜", title: "Signature Recipes", desc: "Our recipes blend global techniques with local soul. You won't find these flavors anywhere else in Islamabad." },
  { icon: "💎", title: "Luxury Experience", desc: "From browsing our menu to the final bite — every touchpoint is designed to feel premium and exceptional." },
  { icon: "⚡", title: "Fast Delivery", desc: "Luxury shouldn't make you wait. We ensure swift, careful delivery straight to your door." },
  { icon: "⭐", title: "Exceptional Quality", desc: "Every dish is held to the highest standard — consistently, every single time, without exception." },
];

export default function WhyChoose() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "var(--t-orange)" }}>
      <div className="blob w-[500px] h-[500px] bg-white top-[-100px] right-[-100px]" />
      <div className="blob w-[300px] h-[300px] bg-white bottom-[-60px] left-[-60px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-14"
          >
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-3">Why TRUFFSY</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Beyond a Restaurant.<br />A Standard.
            </h2>
            <p className="text-white/65 max-w-xl mx-auto">Everything we do is with purpose. Here's why our guests keep coming back.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.04 } } }}
              >
                <div className="t-card p-7 group h-full">
                  <div
                    className="w-13 h-13 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: "rgba(255,255,255,0.15)", width: 52, height: 52 }}
                  >
                    {reason.icon}
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">{reason.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 } } }}
            className="mt-14 t-card-light rounded-3xl p-8 md:p-12 text-center"
          >
            <p className="text-5xl mb-4">🏆</p>
            <h3 className="section-title text-3xl md:text-4xl text-white mb-4">The TRUFFSY Promise</h3>
            <p className="text-white/65 max-w-2xl mx-auto text-lg leading-relaxed">
              Every order you place is a promise we take seriously. If you're not completely satisfied, we'll make it right. Because your trust is the most valuable ingredient we work with.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
