import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const pillars = [
    { icon: "🫒", title: "Truffle Heritage", desc: "Every dish is touched by the earth's most precious ingredient — premium truffle that transforms ordinary into extraordinary." },
    { icon: "🔥", title: "Crafted Fresh", desc: "From the first grind of coffee to the last layer of a burger — everything is prepared fresh, with intent and precision." },
    { icon: "☕", title: "Specialty Coffee", desc: "Our baristas are artists. From a perfect Espresso to a silky Hazelnut Latte, every cup is brewed to perfection." },
    { icon: "✦", title: "Luxury Experience", desc: "TRUFFSY is not just a restaurant — it is a destination. A world-class dining experience in the heart of Islamabad." },
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden" style={{ background: "var(--t-orange-dark)" }}>
      <div className="blob w-[500px] h-[500px] bg-white top-[-80px] left-[-120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-4">Our Story</p>
            <h2 className="section-title text-4xl md:text-5xl lg:text-6xl text-white mb-5">
              Born from a Passion<br />for Premium Dining
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Nestled in Cloud Tower, B-17 Islamabad, TRUFFSY redefines the dining experience. We blend the art of gourmet burger craft with specialty coffee culture and the luxury of truffle — creating a signature identity unlike anything else in Pakistan.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {pillars.map((p) => (
              <motion.div key={p.title} variants={fadeUp}>
                <div className="t-card p-7 h-full text-center group cursor-default">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{p.icon}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="t-card-light rounded-3xl p-8 md:p-14 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-white/60 text-xs tracking-[0.3em] uppercase font-semibold mb-4">Our Philosophy</p>
                <h3 className="section-title text-3xl md:text-4xl text-white mb-5">
                  Every bite tells a story.<br />Every sip, a memory.
                </h3>
                <p className="text-white/70 leading-relaxed">
                  We believe that food is more than sustenance — it is an experience. At TRUFFSY, we source the finest ingredients and pair them with techniques inspired by the world's best kitchens. The result is a menu that feels both familiar and extraordinary.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["🏆", "Award-Worthy", "Recipes crafted to impress"],
                  ["🌍", "Global Inspiration", "Local heart, world-class taste"],
                  ["🧑‍🍳", "Master Crafted", "Every item made with expertise"],
                  ["💎", "Premium Only", "No compromises, ever"],
                ].map(([icon, title, desc]) => (
                  <div key={title} className="t-card rounded-2xl p-5 text-center">
                    <div className="text-3xl mb-2">{icon}</div>
                    <p className="text-white font-semibold text-sm mb-1">{title}</p>
                    <p className="text-white/50 text-xs">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
