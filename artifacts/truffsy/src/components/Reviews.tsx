import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Hamza Malik", location: "Islamabad", rating: 5, text: "TRUFFSY has completely changed my idea of burgers. The Truffle Melt is unlike anything I've had — the truffle sauce is insane. Worth every rupee!", avatar: "👨‍💼", date: "2 weeks ago" },
  { name: "Sana Tariq", location: "B-17, Islamabad", rating: 5, text: "I came for the coffee and stayed for everything else. The Hazelnut Latte is absolutely divine — feels like a premium international café.", avatar: "👩‍🦱", date: "1 week ago" },
  { name: "Ahmed Raza", location: "Islamabad", rating: 5, text: "Ordered the Truffle Alfredo and Truffle Chick combo. The pasta was rich, creamy and perfect. Fast delivery and still hot. Highly recommend!", avatar: "👨‍🍳", date: "3 days ago" },
  { name: "Fatima Khan", location: "Rawalpindi", rating: 5, text: "Everything about TRUFFSY is premium — packaging, food, flavors. Loaded Fries and Blueberry Mojito are my weekly ritual now!", avatar: "👩‍💻", date: "5 days ago" },
  { name: "Usman Sheikh", location: "Islamabad", rating: 5, text: "Best burger spot in B-17, period. Tried the Prime Melt and Smock Melt — both were fire. Quality consistency is what gets me every time.", avatar: "👨‍🎓", date: "1 month ago" },
  { name: "Zara Hussain", location: "Islamabad", rating: 5, text: "The samosa box is a must for gatherings! 12 samosas with 3 sauces — insanely good value and ridiculously delicious!", avatar: "👩‍🎨", date: "2 weeks ago" },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-white text-white" />
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="reviews" className="py-28 relative overflow-hidden" style={{ background: "var(--t-orange-dark)" }}>
      <div className="blob w-[500px] h-[500px] bg-white top-[-80px] left-[-100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-14"
          >
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-3">Guest Reviews</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">Words from Our Guests</h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <Stars count={5} />
              <span className="text-white font-bold text-2xl">4.9</span>
              <span className="text-white/55 text-sm">/ 5.0 · 200+ reviews</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review, i) => (
              <motion.div
                key={review.name}
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.06 } } }}
              >
                <div className="t-card p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                        style={{ background: "rgba(255,255,255,0.15)" }}
                      >
                        {review.avatar}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{review.name}</p>
                        <p className="text-white/45 text-xs">{review.location}</p>
                      </div>
                    </div>
                    <span className="text-white/30 text-xs">{review.date}</span>
                  </div>
                  <Stars count={review.rating} />
                  <p className="text-white/65 text-sm leading-relaxed mt-3 flex-1">"{review.text}"</p>
                  <div className="flex items-center gap-1.5 mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    <span className="text-xs text-green-300">✓</span>
                    <span className="text-white/35 text-xs">Verified Guest</span>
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
