import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Pause, Play } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const stagger = { visible: { transition: { staggerChildren: 0.14 } } };

/* Reveal-on-view image: clip-wipe entrance + continuous ken-burns drift */
function RevealImage({
  src,
  alt,
  className = "",
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={reduceMotion ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={inView ? { clipPath: "inset(0% 0 0 0)" } : {}}
        transition={{ duration: 1, ease, delay }}
        className="w-full h-full"
      >
        <motion.div
          initial={reduceMotion ? false : { scale: 1.25, y: 30 }}
          animate={inView ? { scale: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease, delay }}
          className="w-full h-full"
        >
          <img
            src={src}
            alt={alt}
            className={`w-full h-full object-cover ${reduceMotion ? "" : "story-kenburns"}`}
            style={{ animationDelay: `${delay + 1.2}s` }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* Reveal-on-view video with clip wipe; autoplays muted on loop while on screen */
function RevealVideo({
  src,
  label,
  caption,
  className = "",
  delay = 0,
}: {
  src: string;
  label: string;
  caption: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const onScreen = useInView(ref, { margin: "-15% 0px -15% 0px" });
  const [paused, setPaused] = useState(false);

  /* Play only while visible & not user-paused; respect reduced-motion */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (onScreen && !paused && !reduceMotion) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [onScreen, paused, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease, delay }}
      className={`relative overflow-hidden rounded-3xl group ${className}`}
    >
      <motion.div
        initial={reduceMotion ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={inView ? { clipPath: "inset(0% 0 0 0)" } : {}}
        transition={{ duration: 1, ease, delay: delay + 0.1 }}
        className="w-full h-full"
      >
        <motion.video
          ref={videoRef}
          src={src}
          initial={reduceMotion ? false : { scale: 1.2 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 1.4, ease, delay }}
          className="w-full h-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
        />
      </motion.div>
      {/* gradient + label overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(120,40,0,0.78) 0%, rgba(120,40,0,0.08) 38%, transparent 60%)" }}
      />
      {/* Play / pause control */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play video" : "Pause video"}
        className="absolute top-4 right-4 z-10 flex items-center justify-center rounded-full text-white transition-all duration-200 hover:scale-110 cursor-pointer"
        style={{ width: 40, height: 40, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.25)" }}
      >
        {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
      </button>
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 pointer-events-none">
        <p className="text-white/65 text-[0.65rem] md:text-xs tracking-[0.3em] uppercase font-bold mb-1.5">{label}</p>
        <p className="text-white font-bold leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 2.4vw, 1.6rem)" }}>
          {caption}
        </p>
      </div>
    </motion.div>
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
          />
          {/* Two stacked right */}
          <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-4 md:gap-5">
            <RevealImage src="/story-dining2.jpg" alt="Intimate booth seating" className="rounded-3xl" delay={0.1} />
            <RevealImage src="/story-dining1.jpg" alt="Moody evening ambience" className="rounded-3xl" delay={0.2} />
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
          <RevealImage src="/story-kitchen.jpg" alt="TRUFFSY professional kitchen" className="rounded-3xl aspect-[4/3]" />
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

        {/* ───── CRAFT IN MOTION (videos) ───── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-white/60 text-xs tracking-[0.4em] uppercase font-bold mb-5">Craft in Motion</p>
          <h3 className="section-title text-white mb-5" style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
            Watch the artistry<br />come to life
          </h3>
          <p className="text-white/75 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)" }}>
            From a sizzling sear to the slow pour of a perfect cup — this is the craft behind every TRUFFSY order, captured in our kitchen at Cloud Tower, B-17.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-20 md:mb-28 max-w-4xl mx-auto">
          <RevealVideo
            src="/story-beef.mp4"
            label="The Burger"
            caption="Turning beef into art"
            className="aspect-[9/16]"
          />
          <RevealVideo
            src="/story-coffee.mp4"
            label="The Coffee"
            caption="The craft behind your cup"
            className="aspect-[9/16]"
            delay={0.15}
          />
        </div>

        {/* ───── PHRASE BESIDE PICTURE (below videos) ───── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-20 md:mb-28"
        >
          <RevealImage
            src="/story-dining2.jpg"
            alt="Guests savouring the moment at TRUFFSY"
            className="rounded-3xl aspect-[4/3]"
          />
          <motion.div variants={fadeUp}>
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-bold mb-4">Beyond the Plate</p>
            <h3 className="section-title text-white mb-5" style={{ fontSize: "clamp(1.8rem, 4.5vw, 3rem)", lineHeight: 1.12 }}>
              Slow down.<br />Savour the affair.
            </h3>
            <p className="text-white/75 leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)" }}>
              Behind every video is a feeling we serve on a plate — warm light, the hum of conversation, and that first unforgettable bite. At TRUFFSY, you don't just eat. You linger, you indulge, and you leave with a story.
            </p>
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
          <RevealImage src="/story-brand.jpg" alt="TRUFFSY brand packaging" className="rounded-3xl aspect-[4/3] order-1 md:order-2" />
        </motion.div>

        {/* ───── WIDE CLOSING IMAGE ───── */}
        <RevealImage
          src="/story-dining4.jpg"
          alt="TRUFFSY full dining hall"
          className="rounded-3xl aspect-[21/9]"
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
