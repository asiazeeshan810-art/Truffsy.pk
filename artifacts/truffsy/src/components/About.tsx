import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLocation } from "wouter";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const stagger = { visible: { transition: { staggerChildren: 0.14 } } };

/* Reveal-on-scroll image with subtle parallax + clip wipe */
function RevealImage({
  src,
  alt,
  className = "",
  parallax = 40,
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  parallax?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={inView ? { clipPath: "inset(0% 0 0 0)" } : {}}
        transition={{ duration: 1, ease, delay }}
        className="w-full h-full"
      >
        <motion.img
          src={src}
          alt={alt}
          style={{ y }}
          initial={{ scale: 1.25 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 1.4, ease, delay }}
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}

export default function About() {
  const [, setLocation] = useLocation();
  const headRef = useRef(null);
  const headIn = useInView(headRef, { once: true, margin: "-80px" });

  const philRef = useRef(null);
  const philIn = useInView(philRef, { once: true, margin: "-80px" });

  const brandRef = useRef(null);
  const brandIn = useInView(brandRef, { once: true, margin: "-80px" });

  const stats = [
    { val: "2024", label: "Established" },
    { val: "80+", label: "Signature Items" },
    { val: "100%", label: "Fresh Daily" },
    { val: "4.9★", label: "Guest Rating" },
  ];

  return (
    <section id="about" className="relative overflow-hidden" style={{ background: "var(--t-orange-dark)" }}>
      <div className="blob w-[500px] h-[500px] bg-white top-[-80px] left-[-120px]" />
      <div className="blob w-[420px] h-[420px] bg-black bottom-[10%] right-[-140px]" style={{ opacity: 0.15 }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-24 md:py-32">

        {/* ───── HEADER ───── */}
        <motion.div
          ref={headRef}
          variants={stagger}
          initial="hidden"
          animate={headIn ? "visible" : "hidden"}
          className="text-center mb-16 md:mb-24"
        >
          <motion.p variants={fadeUp} className="text-white/60 text-xs tracking-[0.4em] uppercase font-bold mb-5">
            Our Story
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="section-title text-white mb-6"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)", lineHeight: 1.08 }}
          >
            A Space Built for<br />Indulgence
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/75 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)" }}>
            Tucked inside Cloud Tower, B-17 Islamabad, TRUFFSY is where warm light, raw textures, and the aroma of truffle come together. Every corner is designed to make you slow down, savour, and stay a little longer.
          </motion.p>
        </motion.div>

        {/* ───── BIG FEATURE GRID ───── */}
        <div className="grid grid-cols-12 gap-4 md:gap-5 mb-6 md:mb-5">
          {/* Tall hero image left */}
          <RevealImage
            src="/story-dining3.jpg"
            alt="TRUFFSY sunlit dining room"
            className="col-span-12 md:col-span-7 rounded-3xl"
            parallax={50}
          />
          {/* Two stacked right */}
          <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-4 md:gap-5">
            <RevealImage src="/story-dining2.jpg" alt="Intimate booth seating" className="rounded-3xl" parallax={30} delay={0.1} />
            <RevealImage src="/story-dining1.jpg" alt="Moody evening ambience" className="rounded-3xl" parallax={30} delay={0.2} />
          </div>
        </div>

        {/* Caption strip under grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease }}
          className="t-card rounded-2xl px-6 py-5 mb-20 md:mb-28 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center"
        >
          <span className="text-white font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 3vw, 1.6rem)" }}>
            Warm interiors.
          </span>
          <span className="text-white/55" style={{ fontSize: "clamp(1.1rem, 3vw, 1.6rem)" }}>
            Crafted lighting. A truffle-scented escape in the heart of B-17.
          </span>
        </motion.div>

        {/* ───── PHILOSOPHY (kitchen) ───── */}
        <motion.div
          ref={philRef}
          initial="hidden"
          animate={philIn ? "visible" : "hidden"}
          variants={stagger}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-20 md:mb-28"
        >
          <RevealImage src="/story-kitchen.jpg" alt="TRUFFSY professional kitchen" className="rounded-3xl aspect-[4/3]" parallax={45} />
          <motion.div variants={fadeUp}>
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-bold mb-4">Behind the Pass</p>
            <h3 className="section-title text-white mb-5" style={{ fontSize: "clamp(1.8rem, 4.5vw, 3rem)", lineHeight: 1.12 }}>
              Where the magic<br />actually happens
            </h3>
            <p className="text-white/75 leading-relaxed mb-6" style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)" }}>
              Our kitchen is a precision workshop. Stainless steel, open flame, and obsessive standards — every patty is seared to order, every coffee pulled with care. No shortcuts, no compromises, ever.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Seared to order", "Truffle-infused", "Made fresh daily"].map((t) => (
                <span key={t} className="t-card rounded-full px-4 py-2 text-white/85 text-sm font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ───── STATS BAR ───── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-20 md:mb-28"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="t-card rounded-2xl py-8 text-center">
              <div className="text-white font-extrabold mb-1" style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", fontFamily: "'Playfair Display', serif" }}>
                {s.val}
              </div>
              <div className="text-white/55 text-xs font-bold tracking-[0.15em] uppercase">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* ───── BRAND / PACKAGING FEATURE ───── */}
        <motion.div
          ref={brandRef}
          initial="hidden"
          animate={brandIn ? "visible" : "hidden"}
          variants={stagger}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-20 md:mb-24"
        >
          <motion.div variants={fadeUp} className="order-2 md:order-1">
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-bold mb-4">The Truffle Affair</p>
            <h3 className="section-title text-white mb-5" style={{ fontSize: "clamp(1.8rem, 4.5vw, 3rem)", lineHeight: 1.12 }}>
              A brand you can<br />taste &amp; feel
            </h3>
            <p className="text-white/75 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)" }}>
              From the signature coral mark to the warm orange that defines us — every cup, every bag, every detail of TRUFFSY is designed to feel as premium as it tastes. "Muffle Truffle Affair" isn't just a tagline, it's a promise.
            </p>
          </motion.div>
          <RevealImage src="/story-brand.jpg" alt="TRUFFSY brand packaging" className="rounded-3xl aspect-[4/3] order-1 md:order-2" parallax={45} />
        </motion.div>

        {/* ───── WIDE CLOSING IMAGE ───── */}
        <RevealImage
          src="/story-dining4.jpg"
          alt="TRUFFSY full dining hall"
          className="rounded-3xl aspect-[21/9]"
          parallax={60}
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="text-center mt-10"
        >
          <p className="text-white/70 italic" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.2rem, 3.5vw, 2rem)" }}>
            "Every bite tells a story. Every sip, a memory."
          </p>
          <button onClick={() => setLocation("/menu")} className="btn-white inline-block mt-7" style={{ padding: "14px 36px", cursor: "pointer" }}>
            Explore the Menu →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
