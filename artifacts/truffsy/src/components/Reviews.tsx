import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Hamza Malik", location: "Islamabad", rating: 5, text: "TRUFFSY has completely changed my idea of burgers in Pakistan. The Truffle Melt is unlike anything I've ever had — the truffle sauce is insane. Worth every rupee!", avatar: "👨‍💼", date: "2 weeks ago" },
  { name: "Sana Tariq", location: "B-17, Islamabad", rating: 5, text: "I came for the coffee and stayed for everything else. The Hazelnut Latte is absolutely divine — and the café ambiance makes you feel like you're in a premium international café.", avatar: "👩‍🦱", date: "1 week ago" },
  { name: "Ahmed Raza", location: "Islamabad", rating: 5, text: "Ordered the Truffle Alfredo and Truffle Chick combo. The pasta was rich, creamy and hit perfectly. Fast delivery and the food was still hot. Highly recommend!", avatar: "👨‍🍳", date: "3 days ago" },
  { name: "Fatima Khan", location: "Rawalpindi", rating: 5, text: "Everything about TRUFFSY is premium — the packaging, the food, the flavors. The Loaded Fries and Blueberry Mojito are my weekly ritual now. Keep it up!", avatar: "👩‍💻", date: "5 days ago" },
  { name: "Usman Sheikh", location: "Islamabad", rating: 5, text: "Best burger spot in B-17, period. Tried the Prime Melt and Smock Melt — both were fire. The quality consistency is what gets me every single time.", avatar: "👨‍🎓", date: "1 month ago" },
  { name: "Zara Hussain", location: "Islamabad", rating: 5, text: "The samosa box is a must for gatherings! 12 samosas with 3 sauces — insanely value for money and ridiculously good. TRUFFSY is premium but accessible!", avatar: "👩‍🎨", date: "2 weeks ago" },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="text-orange fill-orange" />
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="reviews" className="py-28 relative overflow-hidden" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-16"
          >
            <p className="text-orange text-sm tracking-[0.3em] uppercase font-medium mb-4">Guest Reviews</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Words from Our{" "}
              <span className="text-gradient-orange">Guests</span>
            </h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <Stars count={5} />
              <span className="text-white font-bold text-2xl">4.9</span>
              <span className="text-white/40 text-sm">/ 5.0 · 200+ reviews</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                key={review.name}
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.07 } } }}
              >
                <div className="luxury-card p-7 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center text-2xl" style={{ background: "rgba(232,80,10,0.1)", border: "1px solid rgba(232,80,10,0.2)" }}>
                        {review.avatar}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{review.name}</p>
                        <p className="text-white/35 text-xs">{review.location}</p>
                      </div>
                    </div>
                    <span className="text-white/25 text-xs">{review.date}</span>
                  </div>
                  <Stars count={review.rating} />
                  <p className="text-white/55 text-sm leading-relaxed mt-4 flex-1">"{review.text}"</p>
                  <div className="mt-5 pt-4 border-t border-white/6 flex items-center gap-1">
                    <span className="text-xs text-green-400">✓</span>
                    <span className="text-white/25 text-xs">Verified Guest</span>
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
